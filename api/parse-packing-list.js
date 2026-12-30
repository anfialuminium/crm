// Vercel Serverless Function: AI-powered Packing List Parser (PDF, Image, Excel/CSV text)
// Uses Gemini Multimodal Structured Outputs to parse Chinese/English supplier Packing Lists,
// split mixed cartons, consolidate duplicate carton rows, detect colors from photos/text,
// and suggest matches against the CRM product catalog.

export const config = {
  maxDuration: 60
};

const ALLOWED_BINARY_MIMES = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp'
]);

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    metadata: {
      type: 'OBJECT',
      properties: {
        shipper_name: { type: 'STRING' },
        invoice_no: { type: 'STRING' },
        po_no: { type: 'STRING' },
        document_date: { type: 'STRING' },
        total_packages_declared: { type: 'NUMBER' },
        total_quantity_declared: { type: 'NUMBER' },
        total_net_weight: { type: 'NUMBER' },
        total_gross_weight: { type: 'NUMBER' },
        total_cbm: { type: 'NUMBER' },
        total_amount_declared: { type: 'NUMBER' },
        currency_hint: { type: 'STRING' }
      }
    },
    items: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          source_description: { type: 'STRING' },
          source_sku: { type: 'STRING' },
          total_units: { type: 'NUMBER' },
          cartons: { type: 'NUMBER' },
          qty_per_carton: { type: 'NUMBER' },
          unit_price: { type: 'NUMBER' },
          line_total: { type: 'NUMBER' },
          case_breakdown: { type: 'STRING' },
          detected_color: { type: 'STRING' },
          color_source: { type: 'STRING' },
          detected_size: { type: 'STRING' },
          likely_sample: { type: 'BOOLEAN' },
          matched_product_id: { type: 'STRING' },
          match_confidence: { type: 'STRING' },
          notes: { type: 'STRING' }
        },
        required: ['source_description', 'total_units']
      }
    },
    warnings: {
      type: 'ARRAY',
      items: { type: 'STRING' }
    }
  },
  required: ['metadata', 'items']
};

function buildPrompt({ fileName, catalog, colors, savedMappings }) {
  const compactCatalog = (Array.isArray(catalog) ? catalog : [])
    .slice(0, 450)
    .map(p => ({
      id: String(p.id || ''),
      name: String(p.name || ''),
      sku: String(p.sku || ''),
      cat: String(p.category || '')
    }));

  const compactColors = (Array.isArray(colors) ? colors : [])
    .slice(0, 60)
    .map(c => String(c || '').trim())
    .filter(Boolean);

  const compactMappings = (Array.isArray(savedMappings) ? savedMappings : [])
    .slice(0, 200)
    .map(m => ({
      source: String(m.source_description || m.source_key || ''),
      product_id: String(m.product_id || ''),
      color: String(m.color || ''),
      size: String(m.size || '')
    }));

  return `You are an expert logistics & inventory parser for an Israeli aluminum, doors, windows, brushes, mesh, and hardware importer ("Anfi Import and Marketing LTD").

Your task: Extract EVERY product and quantity from the attached supplier Packing List (filename: "${fileName || 'packing-list'}"), accurately split mixed cartons, consolidate identical items across cartons, detect colors (including from product images when present), and suggest CRM catalog matches.

STRICT EXTRACTION RULES:
1. METADATA:
   - Extract shipper_name (Chinese/English factory or supplier name), invoice_no, po_no, document_date (convert to YYYY-MM-DD if possible, otherwise empty string), total_packages_declared (CTNS), total_quantity_declared (total PCS/units stated in the footer), total_net_weight (kg), total_gross_weight (kg), total_cbm (m3), total_amount_declared (grand total monetary amount stated in the footer if prices are present, e.g. 12006.50, else 0), and currency_hint (USD/EUR/CNY/ILS if visible, else "USD" for Chinese exporters or "").
   - Use 0 for numeric metadata fields that are not present.

2. PRICES (PROFORMA INVOICE / COMMERCIAL INVOICE / COMBINED PI+PL):
   - Many supplier documents include UNIT PRICE and AMOUNT/TOTAL columns alongside packing details.
   - If unit prices or line totals appear in the document, extract unit_price (exact numeric price per single unit, e.g. 12.50, WITHOUT currency symbols) and line_total (exact line total amount) for every item!
   - If two identical rows with the SAME unit_price are merged, sum line_total and keep unit_price. If two rows have DIFFERENT unit_price, keep them separate OR compute weighted unit_price = sum(line_total) / sum(total_units).
   - If the document is a pure Packing List with NO prices at all, set unit_price = 0, line_total = 0, total_amount_declared = 0.
   - Double-check that SUM(items[].line_total) matches total_amount_declared when prices exist.

3. MIXED CARTONS — CRITICAL:
   - Chinese Packing Lists frequently pack multiple products into a single carton row, e.g.:
     * "50 Pcs (25 Pcs 078 Handle + 25 Pcs 078 with child lock)"
     * "5Pcs (2 Pcs Sliding door multi-point lock + 2 Pcs Multi-point lock drive rod + 1Pc Concealed sliding door lock)"
   - You MUST split each mixed carton into separate line items with their exact sub-quantities!
   - NEVER double-count both the combined carton total AND its split sub-items.

3. CONSOLIDATION ACROSS CARTONS:
   - Packing Lists often list one row per carton (Case 1 of 11, Case 2 of 11, ...).
   - MERGE identical items (same product model + same color + same size/spec) into ONE consolidated item:
     * total_units = sum of all units of this exact item across all full and partial cartons.
     * cartons = total cartons occupied by this item (can be fractional like 2.5 if 2 full cartons + half of a mixed carton; use 0 or 1 if single partial carton like samples).
     * qty_per_carton = standard units per full carton (e.g., 50); if only in a small mixed box, set qty_per_carton = total_units.
     * case_breakdown = concise Hebrew explanation of where the total came from, e.g.: "קרטון 1 (50) + קרטון 2 (50) + חצי קרטון 9 (25)" or "חלק מקרטון 11 (2 יח')".
   - Use clean English (or English + model number) for source_description (strip redundant Chinese characters if English description is present, or keep both if only Chinese exists). Keep model numbers intact (e.g. "Model 078 Square Spindle Handle", "Model 078 Square Spindle Handle with child lock").

4. ARITHMETIC SELF-CHECK:
   - Verify that SUM(items[].total_units) equals total_quantity_declared (when a footer total quantity exists).
   - If the document itself has an arithmetic error or ambiguity, add a clear Hebrew note to warnings[].

5. COLOR & SIZE DETECTION (TEXT + IMAGES):
   - Available CRM Hebrew colors: ${JSON.stringify(compactColors.length ? compactColors : ['לבן', 'שחור', 'אפור', 'כסף', 'נירוסטה', 'חום', 'ברונזה', 'זהב'])}.
   - If color is written in the text (e.g. Black, White, Silver, S/S, Grey, Bronze, RAL9005, RAL9016), map it to the matching Hebrew color name and set color_source = "text".
   - If color is NOT written in text, inspect any product photo/thumbnail in that row! If the color is clearly visible (e.g. matte black handle -> "שחור", white lock -> "לבן", stainless steel -> "נירוסטה"), set detected_color to the Hebrew name and color_source = "image".
   - If color cannot be determined, set detected_color = "" and color_source = "none".
   - Extract detected_size if dimensions/specs are present (e.g. "6.7*10", "500mm", "35/50", "1.2m"), otherwise "".
   - SPECIAL SIZE & COLOR NORMALIZATION FOR PULL HANDLES (ידית משיכה / Pull Handle):
     * Convert mm center-to-center × overall length into CRM cm/cm format: 350*500mm -> "35/50", 500*700mm -> "50/70", 700*1000mm -> "70/100", 900*1200mm -> "90/120", 1200*1500mm -> "120/150".
     * For stainless steel / satin silver pull handles (SS304, S/S, Satin, Silver), map color to "נירוסטה".

6. SAMPLE / MISC DETECTION:
   - Set likely_sample = true ONLY if the item is explicitly labeled sample/free OR is a tiny quantity (e.g., 1-5 pcs) mixed into an odd carton when the rest of the shipment is bulk cartons (e.g., 50+ pcs per carton). Otherwise false.

7. CRM CATALOG MATCHING:
   - First check saved supplier mappings (highest priority — if source description matches a saved mapping, use its product_id, color, size and set match_confidence = "high"):
     ${JSON.stringify(compactMappings)}
   - Otherwise match against the CRM active product catalog below (semantic matching from English/Chinese hardware names/models/SKUs to Hebrew catalog names/SKUs):
     ${JSON.stringify(compactCatalog)}
   - Only set matched_product_id to an EXACT "id" from the catalog above if you are confident ("high" or "medium"). If there is no clear match, set matched_product_id = "" and match_confidence = "none". Never invent an ID!
   - Put any short helpful Hebrew context in notes (or empty string).

Return ONLY valid JSON conforming to the response schema.`;
}

async function callGemini({ apiKey, model, parts }) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const payload = {
    contents: [
      {
        role: 'user',
        parts
      }
    ],
    generationConfig: {
      temperature: 0.1,
      responseMimeType: 'application/json',
      responseSchema: RESPONSE_SCHEMA
    }
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 45000);

  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeoutId);
  }

  const rawText = await response.text();
  let parsed = null;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    parsed = null;
  }

  return { ok: response.ok, status: response.status, parsed, rawText };
}

function sanitizeParsedData(raw, catalog) {
  const validIds = new Set(
    (Array.isArray(catalog) ? catalog : [])
      .map(p => String(p.id || ''))
      .filter(Boolean)
  );

  const meta = raw && typeof raw.metadata === 'object' && raw.metadata ? raw.metadata : {};
  const cleanNumber = (v, decimals = 2) => {
    const n = Number(v);
    if (!Number.isFinite(n) || n < 0) return 0;
    const factor = 10 ** decimals;
    return Math.round(n * factor) / factor;
  };

  const cleanDate = (v) => {
    const s = String(v || '').trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '';
  };

  const metadata = {
    shipper_name: String(meta.shipper_name || '').trim(),
    invoice_no: String(meta.invoice_no || '').trim(),
    po_no: String(meta.po_no || '').trim(),
    document_date: cleanDate(meta.document_date),
    total_packages_declared: cleanNumber(meta.total_packages_declared, 2),
    total_quantity_declared: cleanNumber(meta.total_quantity_declared, 2),
    total_net_weight: cleanNumber(meta.total_net_weight, 2),
    total_gross_weight: cleanNumber(meta.total_gross_weight, 2),
    total_cbm: cleanNumber(meta.total_cbm, 4),
    total_amount_declared: cleanNumber(meta.total_amount_declared, 2),
    currency_hint: String(meta.currency_hint || '').trim().toUpperCase()
  };

  const rawItems = Array.isArray(raw?.items) ? raw.items : [];
  const items = rawItems
    .map((item) => {
      const totalUnits = cleanNumber(item.total_units, 2);
      const cartons = cleanNumber(item.cartons, 2);
      let qtyPerCarton = cleanNumber(item.qty_per_carton, 2);
      if (!qtyPerCarton && totalUnits > 0) {
        qtyPerCarton = cartons > 0 ? Math.round((totalUnits / cartons) * 100) / 100 : totalUnits;
      }

      let unitPrice = cleanNumber(item.unit_price, 4);
      let lineTotal = cleanNumber(item.line_total, 2);
      if (!unitPrice && lineTotal > 0 && totalUnits > 0) {
        unitPrice = Math.round((lineTotal / totalUnits) * 10000) / 10000;
      } else if (!lineTotal && unitPrice > 0 && totalUnits > 0) {
        lineTotal = Math.round(unitPrice * totalUnits * 100) / 100;
      }

      const candidateId = String(item.matched_product_id || '').trim();
      const isValidMatch = candidateId && validIds.has(candidateId);
      const allowedConf = new Set(['high', 'medium', 'low', 'none']);
      let confidence = String(item.match_confidence || 'none').toLowerCase();
      if (!isValidMatch || !allowedConf.has(confidence)) {
        confidence = 'none';
      }

      const allowedColorSrc = new Set(['text', 'image', 'none']);
      let colorSource = String(item.color_source || 'none').toLowerCase();
      if (!allowedColorSrc.has(colorSource)) colorSource = 'none';

      return {
        source_description: String(item.source_description || '').trim(),
        source_sku: String(item.source_sku || '').trim(),
        total_units: totalUnits,
        cartons: cartons || (totalUnits > 0 ? 1 : 0),
        qty_per_carton: qtyPerCarton,
        unit_price: unitPrice,
        line_total: lineTotal,
        case_breakdown: String(item.case_breakdown || '').trim(),
        detected_color: String(item.detected_color || '').trim(),
        color_source: item.detected_color ? colorSource : 'none',
        detected_size: String(item.detected_size || '').trim(),
        likely_sample: Boolean(item.likely_sample),
        matched_product_id: isValidMatch ? candidateId : '',
        match_confidence: confidence,
        notes: String(item.notes || '').trim()
      };
    })
    .filter(it => it.source_description && it.total_units > 0);

  const parsedTotal = Math.round(items.reduce((sum, it) => sum + it.total_units, 0) * 100) / 100;
  const declaredTotal = metadata.total_quantity_declared;
  const diff = declaredTotal > 0 ? Math.round((parsedTotal - declaredTotal) * 100) / 100 : 0;

  const parsedAmount = Math.round(items.reduce((sum, it) => sum + (it.line_total || (it.total_units * it.unit_price)), 0) * 100) / 100;
  const declaredAmount = metadata.total_amount_declared;
  const amountDiff = declaredAmount > 0 ? Math.round((parsedAmount - declaredAmount) * 100) / 100 : 0;

  const warnings = Array.isArray(raw?.warnings)
    ? raw.warnings.map(w => String(w || '').trim()).filter(Boolean)
    : [];

  return {
    metadata,
    items,
    warnings,
    quantity_check: {
      parsed_total: parsedTotal,
      declared_total: declaredTotal,
      matches: declaredTotal > 0 ? Math.abs(diff) < 0.01 : null,
      diff
    },
    amount_check: {
      parsed_total: parsedAmount,
      declared_total: declaredAmount,
      matches: declaredAmount > 0 ? Math.abs(amountDiff) < 0.05 : null,
      diff: amountDiff
    }
  };
}

let cachedWorkingModel = null;

async function discoverAvailableGeminiModels(apiKey) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models?pageSize=100&key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(url, { method: 'GET' });
  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    console.error(`Gemini models.list failed (HTTP ${response.status}):`, errText.slice(0, 300));
    return [];
  }

  const data = await response.json().catch(() => ({}));
  const models = Array.isArray(data.models) ? data.models : [];

  const excludedPattern = /(embedding|imagen|veo|tts|native-audio|audio|live|robotics|computer-use|deep-research|aqa|bison|gecko|learnlm|gemma|medlm|vision-only)/i;

  const candidates = models
    .filter(m =>
      Array.isArray(m.supportedGenerationMethods) &&
      m.supportedGenerationMethods.includes('generateContent') &&
      typeof m.name === 'string' &&
      /^models\/gemini-/i.test(m.name) &&
      !excludedPattern.test(m.name)
    )
    .map(m => m.name.replace(/^models\//, ''));

  const scoreModel = (name) => {
    const lower = name.toLowerCase();
    let score = 0;

    if (lower === 'gemini-flash-latest') return 10000;
    if (lower === 'gemini-pro-latest') return 7000;

    // Extract major.minor version if present (e.g., gemini-3.8-flash -> 3.8)
    const verMatch = lower.match(/gemini-(\d+(?:\.\d+)?)/);
    const ver = verMatch ? parseFloat(verMatch[1]) : 0;
    score += ver * 100;

    // Prefer Flash models (fast, multimodal, high free-tier quota)
    if (lower.includes('flash') && !lower.includes('lite')) score += 500;
    else if (lower.includes('flash-lite')) score += 420;
    else if (lower.includes('hydrogen')) score += 480;
    else if (lower.includes('pro')) score += 350;

    // Prefer stable over preview/exp
    if (lower.includes('preview')) score -= 40;
    if (lower.includes('exp')) score -= 80;
    if (lower.includes('thinking')) score -= 30;
    if (lower.includes('image')) score -= 200;

    return score;
  };

  return [...new Set(candidates)].sort((a, b) => scoreModel(b) - scoreModel(a));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(500).json({
      success: false,
      code: 'MISSING_API_KEY',
      message: 'מפתח GEMINI_API_KEY לא מוגדר בהגדרות השרת (Vercel Environment Variables).'
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ success: false, message: 'Invalid JSON body' });
    }
  }

  const {
    fileName = '',
    mimeType = '',
    fileBase64 = '',
    textContent = '',
    catalog = [],
    colors = [],
    savedMappings = []
  } = body || {};

  const normalizedMime = String(mimeType || '').toLowerCase().trim() === 'image/jpg'
    ? 'image/jpeg'
    : String(mimeType || '').toLowerCase().trim();

  const hasBinary = Boolean(fileBase64 && typeof fileBase64 === 'string');
  const hasText = Boolean(textContent && typeof textContent === 'string' && textContent.trim());

  if (!hasBinary && !hasText) {
    return res.status(400).json({
      success: false,
      message: 'לא נשלח קובץ או תוכן לפענוח.'
    });
  }

  if (hasBinary && !ALLOWED_BINARY_MIMES.has(normalizedMime)) {
    return res.status(400).json({
      success: false,
      message: `סוג קובץ לא נתמך: ${mimeType}. ניתן להעלות PDF, Excel או תמונה (PNG/JPG/WEBP).`
    });
  }

  // Guard against overly large payloads (~3.5MB raw => ~4.7MB base64)
  if (hasBinary && fileBase64.length > 5_200_000) {
    return res.status(413).json({
      success: false,
      message: 'הקובץ גדול מדי (מעל ~3.5MB). אנא הקטן את הקובץ או העלה גרסה דחוסה יותר.'
    });
  }

  const promptText = buildPrompt({ fileName, catalog, colors, savedMappings });
  const parts = [{ text: promptText }];

  if (hasBinary) {
    parts.push({
      inlineData: {
        mimeType: normalizedMime,
        data: fileBase64
      }
    });
  }

  if (hasText) {
    const trimmedText = textContent.slice(0, 120_000);
    parts.push({
      text: `\n--- EXTRACTED SPREADSHEET / DOCUMENT DATA ---\n${trimmedText}\n--- END OF DATA ---`
    });
  }

  const envModel = (process.env.GEMINI_MODEL || '').trim();
  const initialCandidates = [];
  if (envModel) initialCandidates.push(envModel);
  if (cachedWorkingModel && !initialCandidates.includes(cachedWorkingModel)) {
    initialCandidates.push(cachedWorkingModel);
  }
  ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-flash-lite-latest'].forEach(m => {
    if (!initialCandidates.includes(m)) initialCandidates.push(m);
  });

  const tried = new Set();
  const queue = [...initialCandidates];
  let discovered = false;
  let lastError = null;
  let sawQuota = false;
  let sawOverload = false;
  const MAX_ATTEMPTS = 5;

  while (queue.length > 0 && tried.size < MAX_ATTEMPTS) {
    const model = queue.shift();
    if (!model || tried.has(model)) continue;
    tried.add(model);

    try {
      const result = await callGemini({ apiKey, model, parts });

      if (!result.ok) {
        const apiMsg = result.parsed?.error?.message || result.rawText?.slice(0, 300) || `HTTP ${result.status}`;
        console.error(`Gemini API error (${model}, HTTP ${result.status}):`, apiMsg);

        // Retry / fail over to another model on 404 (not found), 503/500 (temporary overload), or 429 (per-model quota)
        if (result.status === 404 || result.status === 503 || result.status === 500 || result.status === 429) {
          lastError = { status: result.status, model, message: apiMsg };
          if (result.status === 429) sawQuota = true;
          if (result.status === 503 || result.status === 500) sawOverload = true;
          if (cachedWorkingModel === model) cachedWorkingModel = null;

          // Dynamically discover active models for this API key so we can fail over cleanly
          if (!discovered) {
            discovered = true;
            const liveModels = await discoverAvailableGeminiModels(apiKey);
            console.log('Discovered live Gemini models:', liveModels.slice(0, 6));
            liveModels.slice(0, 5).forEach(m => {
              if (!tried.has(m) && !queue.includes(m)) queue.push(m);
            });
          }
          continue;
        }

        if (result.status === 400 || result.status === 401 || result.status === 403) {
          return res.status(502).json({
            success: false,
            code: 'GEMINI_AUTH_OR_REQUEST_ERROR',
            message: `שגיאה בקריאה ל-Gemini API (${result.status}, ${model}): ${apiMsg}`
          });
        }

        return res.status(502).json({
          success: false,
          message: `שגיאה בשרת הפענוח (${result.status}, ${model}): ${apiMsg}`
        });
      }

      const candidate = result.parsed?.candidates?.[0];
      const textPart = candidate?.content?.parts?.find(p => typeof p.text === 'string')?.text;

      if (!textPart) {
        const finishReason = candidate?.finishReason || 'UNKNOWN';
        console.error('Gemini returned no text content:', finishReason);
        return res.status(502).json({
          success: false,
          message: `המערכת לא הצליחה לחלץ נתונים מהמסמך (${finishReason}).`
        });
      }

      let extractedJson;
      try {
        extractedJson = JSON.parse(textPart);
      } catch {
        const cleaned = textPart.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
        extractedJson = JSON.parse(cleaned);
      }

      cachedWorkingModel = model;
      const sanitized = sanitizeParsedData(extractedJson, catalog);

      return res.status(200).json({
        success: true,
        modelUsed: model,
        data: sanitized
      });
    } catch (err) {
      console.error(`Error calling Gemini (${model}):`, err);
      lastError = { status: 500, model, message: err?.message || String(err) };
    }
  }

  if (sawOverload && !sawQuota) {
    return res.status(503).json({
      success: false,
      code: 'GEMINI_OVERLOADED',
      message: 'שרתי Gemini חווים עומס זמני כרגע (503). נסה להעלות שוב בעוד כמה שניות.'
    });
  }

  if (sawQuota) {
    return res.status(429).json({
      success: false,
      code: 'QUOTA_EXCEEDED',
      message: 'חרגת ממכסת הבקשות של Gemini API. אנא נסה שוב בעוד דקה.'
    });
  }

  return res.status(502).json({
    success: false,
    code: 'NO_AVAILABLE_MODEL',
    message: `לא נמצא מודל Gemini זמין עבור מפתח ה-API (נוסו: ${[...tried].join(', ')}). פירוט: ${lastError?.message || '404'}`
  });
}
