// ============================================
// Packing List AI Import & Incoming Stock Module
// ============================================

const PL_LOCAL_MAPPINGS_KEY = 'crm_packing_list_mappings_v1';

const packingListState = {
    mode: 'receive', // 'receive' | 'order'
    file: null,
    lastPayload: null,
    lastFileName: '',
    parseSessionId: 0,
    metadata: {},
    quantityCheck: null,
    amountCheck: null,
    warnings: [],
    items: [],
    savedMappings: [],
    supabaseMappingsAvailable: true,
    isSubmitting: false
};

// Normalize text into a deterministic lookup key for supplier product mappings
function normalizePackingKey(text) {
    return String(text || '')
        .toLowerCase()
        .replace(/[\u200B-\u200D\uFEFF]/g, '')
        .replace(/[^\p{L}\p{N}\s\-/.*+]/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function escapePlHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function initPackingListDropzone() {
    const dropzone = document.getElementById('pl-dropzone');
    if (!dropzone || dropzone.dataset.plInitialized) return;
    dropzone.dataset.plInitialized = 'true';

    ['dragenter', 'dragover'].forEach(evtName => {
        dropzone.addEventListener(evtName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.add('dragover');
        });
    });

    ['dragleave', 'drop'].forEach(evtName => {
        dropzone.addEventListener(evtName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.remove('dragover');
        });
    });

    dropzone.addEventListener('drop', (e) => {
        const items = e.dataTransfer?.items;
        if (items && items.length > 0 && typeof items[0].webkitGetAsEntry === 'function') {
            const entry = items[0].webkitGetAsEntry();
            if (entry && entry.isDirectory) {
                showPackingListUploadError('לא ניתן להעלות תיקייה או חבילת קובץ (כמו קובץ Numbers). יש לבחור קובץ PDF, Excel (.xlsx/.xls) או תמונה.');
                return;
            }
        }
        const files = e.dataTransfer?.files;
        if (files && files.length > 0) {
            processPackingListFile(files[0]);
        }
    });

    dropzone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            document.getElementById('pl-file-input')?.click();
        }
    });
}

// ============================================
// Modal Open / Close / Mode Switching
// ============================================

async function openPackingListModal(defaultMode = 'receive') {
    const modal = document.getElementById('packing-list-modal');
    if (!modal) return;

    initPackingListDropzone();

    // Ensure core catalogs are loaded
    const loaders = [];
    if (!Array.isArray(products) || products.length === 0) loaders.push(loadProducts());
    if (!Array.isArray(suppliers) || suppliers.length === 0) loaders.push(loadSuppliers());
    if (typeof loadOrderColors === 'function' && (!Array.isArray(orderColors) || orderColors.length === 0)) {
        loaders.push(loadOrderColors());
    }
    if (loaders.length > 0) {
        try { await Promise.all(loaders); } catch (e) { console.warn('Preload warning:', e); }
    }

    populatePackingListSupplierSelects();
    await loadPackingListMappings();

    packingListState.parseSessionId++;
    packingListState.file = null;
    packingListState.lastPayload = null;
    packingListState.lastFileName = '';
    packingListState.metadata = {};
    packingListState.quantityCheck = null;
    packingListState.amountCheck = null;
    packingListState.warnings = [];
    packingListState.items = [];
    packingListState.isSubmitting = false;

    setPackingListMode(defaultMode === 'order' ? 'order' : 'receive');
    showPackingListStep('upload');
    hidePackingListUploadError();

    const fileInput = document.getElementById('pl-file-input');
    if (fileInput) fileInput.value = '';

    modal.classList.add('active');
}

function closePackingListModal() {
    packingListState.parseSessionId++;
    const modal = document.getElementById('packing-list-modal');
    if (modal) modal.classList.remove('active');
}

function resetPackingListToUpload() {
    packingListState.parseSessionId++;
    packingListState.file = null;
    packingListState.lastPayload = null;
    packingListState.lastFileName = '';
    packingListState.items = [];
    packingListState.warnings = [];
    packingListState.quantityCheck = null;
    packingListState.amountCheck = null;
    const fileInput = document.getElementById('pl-file-input');
    if (fileInput) fileInput.value = '';
    hidePackingListUploadError();
    showPackingListStep('upload');
}

function showPackingListStep(step) {
    const uploadEl = document.getElementById('pl-step-upload');
    const loadingEl = document.getElementById('pl-step-loading');
    const reviewEl = document.getElementById('pl-step-review');
    const pill1 = document.getElementById('pl-step-pill-1');
    const pill2 = document.getElementById('pl-step-pill-2');

    if (uploadEl) uploadEl.classList.toggle('hidden', step !== 'upload');
    if (loadingEl) loadingEl.classList.toggle('hidden', step !== 'loading');
    if (reviewEl) reviewEl.classList.toggle('hidden', step !== 'review');

    if (pill1 && pill2) {
        pill1.classList.remove('active', 'completed');
        pill2.classList.remove('active', 'completed');
        if (step === 'upload' || step === 'loading') {
            pill1.classList.add('active');
        } else if (step === 'review') {
            pill1.classList.add('completed');
            pill2.classList.add('active');
        }
    }
}

function shouldShowPackingListPrices() {
    if (packingListState.mode === 'order') return true;
    const hasPrices = (packingListState.items || []).some(r => parseFloat(r.unit_price) > 0) ||
        (packingListState.metadata?.total_amount_declared > 0);
    const alsoOrderChecked = Boolean(document.getElementById('pl-also-create-order')?.checked);
    return hasPrices || alsoOrderChecked;
}

function getPackingListCurrencySymbol() {
    const supplierId = document.getElementById('pl-review-supplier')?.value || '';
    const supplierObj = (suppliers || []).find(s => s.supplier_id === supplierId);
    const curr = (supplierObj?.currency && supplierObj.currency !== 'ILS')
        ? supplierObj.currency
        : (packingListState.metadata?.currency_hint || supplierObj?.currency || 'USD');
    if (curr === 'EUR') return '€';
    if (curr === 'ILS') return '₪';
    if (curr === 'CNY' || curr === 'RMB') return '¥';
    return '$';
}

function setPackingListMode(mode) {
    packingListState.mode = mode === 'order' ? 'order' : 'receive';

    // Step 1 cards
    document.getElementById('pl-mode-receive')?.classList.toggle('active', packingListState.mode === 'receive');
    document.getElementById('pl-mode-order')?.classList.toggle('active', packingListState.mode === 'order');

    // Step 2 segmented buttons
    document.getElementById('pl-seg-receive')?.classList.toggle('active', packingListState.mode === 'receive');
    document.getElementById('pl-seg-order')?.classList.toggle('active', packingListState.mode === 'order');

    // Mode-specific fields in Step 2
    const isOrder = packingListState.mode === 'order';
    const expectedGroup = document.getElementById('pl-expected-date-group');
    const createReceivedWrap = document.getElementById('pl-create-received-order-wrap');
    const requiredStar = document.getElementById('pl-supplier-required-star');
    const dateLabel = document.getElementById('pl-meta-date-label');

    if (expectedGroup) expectedGroup.classList.toggle('hidden', !isOrder);
    if (createReceivedWrap) createReceivedWrap.classList.toggle('hidden', isOrder);
    if (requiredStar) requiredStar.style.display = isOrder ? 'inline' : 'none';
    if (dateLabel) dateLabel.textContent = isOrder ? 'תאריך הזמנה / מסמך' : 'תאריך מסמך / קליטה';

    // Show price column whenever prices exist or an order will be created
    const showPrices = shouldShowPackingListPrices();
    document.querySelectorAll('#packing-list-modal .pl-price-col').forEach(el => {
        el.classList.toggle('hidden', !showPrices);
    });

    updatePackingListFooterSummary();
}

function populatePackingListSupplierSelects() {
    const preSelect = document.getElementById('pl-pre-supplier-select');
    const revSelect = document.getElementById('pl-review-supplier');
    const sorted = [...(suppliers || [])].sort((a, b) =>
        (a.supplier_name || '').localeCompare(b.supplier_name || '', 'he')
    );

    if (preSelect) {
        const cur = preSelect.value;
        preSelect.innerHTML = '<option value="">זיהוי אוטומטי מה-Packing List</option>';
        sorted.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.supplier_id;
            opt.textContent = s.supplier_name;
            preSelect.appendChild(opt);
        });
        preSelect.value = cur;
    }

    if (revSelect) {
        const cur = revSelect.value;
        revSelect.innerHTML = '<option value="">-- ללא שיוך ספק --</option>';
        sorted.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.supplier_id;
            opt.textContent = s.supplier_name;
            revSelect.appendChild(opt);
        });
        revSelect.value = cur;
    }
}

function showPackingListUploadError(message, options = {}) {
    const el = document.getElementById('pl-upload-error');
    if (!el) return;
    el.innerHTML = '';

    const msgDiv = document.createElement('div');
    msgDiv.textContent = message;
    el.appendChild(msgDiv);

    if (options.canRetry && packingListState.lastPayload) {
        const actionsDiv = document.createElement('div');
        actionsDiv.style.marginTop = '0.65rem';
        const retryBtn = document.createElement('button');
        retryBtn.type = 'button';
        retryBtn.className = 'btn btn-primary btn-sm pl-btn-press';
        retryBtn.textContent = packingListState.lastFileName
            ? `נסה שוב עם "${packingListState.lastFileName}"`
            : 'נסה שוב';
        retryBtn.onclick = () => retryLastPackingListParse();
        actionsDiv.appendChild(retryBtn);
        el.appendChild(actionsDiv);
    }

    el.classList.remove('hidden');
}

function hidePackingListUploadError() {
    const el = document.getElementById('pl-upload-error');
    if (!el) return;
    el.innerHTML = '';
    el.classList.add('hidden');
}

// ============================================
// Mapping Memory (Supabase + localStorage fallback)
// ============================================

function readLocalPackingMappings() {
    try {
        const raw = localStorage.getItem(PL_LOCAL_MAPPINGS_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
    } catch {
        return [];
    }
}

function writeLocalPackingMappings(mappings) {
    try {
        localStorage.setItem(PL_LOCAL_MAPPINGS_KEY, JSON.stringify(mappings.slice(0, 500)));
    } catch (e) {
        console.warn('Could not persist packing list mappings to localStorage:', e);
    }
}

async function loadPackingListMappings() {
    const localList = readLocalPackingMappings();
    if (!packingListState.supabaseMappingsAvailable) {
        packingListState.savedMappings = localList;
        return;
    }
    try {
        const { data, error } = await supabaseClient
            .from('supplier_packing_mappings')
            .select('*')
            .order('updated_at', { ascending: false })
            .limit(500);

        if (error) {
            if (error.code === '42P01' || error.code === 'PGRST205' || String(error.message || '').includes('supplier_packing_mappings')) {
                packingListState.supabaseMappingsAvailable = false;
                packingListState.savedMappings = localList;
                return;
            }
            throw error;
        }

        packingListState.supabaseMappingsAvailable = true;
        packingListState.savedMappings = Array.isArray(data) ? data : [];
    } catch (e) {
        console.warn('⚠️ Falling back to local packing list mappings:', e);
        packingListState.supabaseMappingsAvailable = false;
        packingListState.savedMappings = localList;
    }
}

function findBestSavedMapping(sourceKey, supplierId) {
    if (!sourceKey) return null;
    const all = packingListState.savedMappings || [];
    if (supplierId) {
        const exact = all.find(m =>
            (m.supplier_scope === supplierId || m.supplier_id === supplierId) &&
            m.source_key === sourceKey
        );
        if (exact) return exact;
    }
    return all.find(m => m.source_key === sourceKey) || null;
}

async function savePackingListMappings(rowsToRemember, supplierId, shipperName) {
    if (!rowsToRemember || rowsToRemember.length === 0) return;

    const scope = supplierId || '__GLOBAL__';
    const shipperNorm = normalizePackingKey(shipperName || '');

    // Deduplicate by (scope, source_key)
    const mapByKey = new Map();
    rowsToRemember.forEach(row => {
        const key = normalizePackingKey(row.source_key || row.source_description);
        if (!key || !row.product_id) return;
        mapByKey.set(key, {
            supplier_scope: scope,
            supplier_id: supplierId || null,
            supplier_name_norm: shipperNorm,
            source_key: key,
            source_description: row.source_description,
            product_id: row.product_id,
            color: row.color || '',
            size: row.size || '',
            unit_mode: row.unit_mode === 'cartons' ? 'cartons' : 'units'
        });
    });

    const records = Array.from(mapByKey.values());
    if (records.length === 0) return;

    // Always update local cache immediately
    const mergedLocal = [...readLocalPackingMappings()];
    records.forEach(rec => {
        const idx = mergedLocal.findIndex(m => m.supplier_scope === rec.supplier_scope && m.source_key === rec.source_key);
        if (idx >= 0) mergedLocal[idx] = { ...mergedLocal[idx], ...rec };
        else mergedLocal.unshift(rec);
    });
    writeLocalPackingMappings(mergedLocal);

    if (!packingListState.supabaseMappingsAvailable) {
        packingListState.savedMappings = mergedLocal;
        return;
    }

    try {
        const { error } = await supabaseClient
            .from('supplier_packing_mappings')
            .upsert(records, { onConflict: 'supplier_scope,source_key' });

        if (error) {
            if (error.code === '42P01' || error.code === 'PGRST205') {
                packingListState.supabaseMappingsAvailable = false;
            } else {
                console.warn('Could not upsert packing list mappings:', error);
            }
        } else {
            await loadPackingListMappings();
        }
    } catch (e) {
        console.warn('Mapping upsert warning:', e);
    }
}

// ============================================
// File Reading & AI Parsing
// ============================================

function handlePackingListFileSelect(event) {
    const input = event.target;
    const file = input?.files?.[0];
    if (!file) return;
    // Do NOT clear input.value before reading — clearing synchronously can invalidate the File handle in Chrome/Safari on macOS
    processPackingListFile(file, input);
}

function formatFileReadError(err, file) {
    const errName = err?.name || '';
    const errMsg = err?.message || String(err || '');
    console.error('File read diagnostic:', {
        fileName: file?.name,
        fileType: file?.type,
        fileSize: file?.size,
        errName,
        errMsg
    });

    if (errName === 'NotReadableError' || /could not be read|permission/i.test(errMsg)) {
        return (
            `הדפדפן לא הצליח לקרוא את הקובץ "${file?.name || ''}" (${errName || 'NotReadableError'}).\n` +
            'סיבות נפוצות ב-Mac:\n' +
            '• הקובץ פתוח או נעול כרגע ב-Excel / Numbers — שמור וסגור אותו ונסה שוב.\n' +
            '• הקובץ נמצא ב-iCloud / Google Drive וטרם ירד מקומית, או נגרר מאפליקציה (WhatsApp / מייל) — שמור אותו בתיקיית הורדות ובחר אותו בלחיצה.'
        );
    }
    return `שגיאה בקריאת הקובץ "${file?.name || ''}": ${errMsg || errName || 'שגיאה לא ידועה'}`;
}

async function readFileAsArrayBuffer(file) {
    if (file.size === 0) {
        throw new Error(`הקובץ "${file.name}" ריק (0 bytes) או עדיין לא ירד מקומית מהענן.`);
    }

    if (typeof file.arrayBuffer === 'function') {
        try {
            return await file.arrayBuffer();
        } catch (primaryErr) {
            console.warn('file.arrayBuffer() failed, falling back to FileReader:', primaryErr);
            // Fall through to FileReader fallback
            return await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = (e) => resolve(e.target.result);
                reader.onerror = () => reject(new Error(formatFileReadError(reader.error || primaryErr, file)));
                reader.readAsArrayBuffer(file);
            });
        }
    }

    return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = () => reject(new Error(formatFileReadError(reader.error, file)));
        reader.readAsArrayBuffer(file);
    });
}

function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    const chunkSize = 0x8000;
    const parts = [];
    for (let i = 0; i < bytes.length; i += chunkSize) {
        parts.push(String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize)));
    }
    return btoa(parts.join(''));
}

async function readFileAsBase64(file) {
    const buffer = await readFileAsArrayBuffer(file);
    return arrayBufferToBase64(buffer);
}

function compressImageIfNeeded(file, maxWidth = 2200, quality = 0.88) {
    return new Promise((resolve, reject) => {
        if (file.size <= 1.8 * 1024 * 1024) {
            readFileAsBase64(file)
                .then(b64 => resolve({ base64: b64, mimeType: file.type || 'image/jpeg' }))
                .catch(reject);
            return;
        }

        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
            URL.revokeObjectURL(url);
            let width = img.width;
            let height = img.height;
            if (width > maxWidth) {
                height = Math.round((height * maxWidth) / width);
                width = maxWidth;
            }
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            const dataUrl = canvas.toDataURL('image/jpeg', quality);
            const commaIdx = dataUrl.indexOf(',');
            resolve({
                base64: commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl,
                mimeType: 'image/jpeg'
            });
        };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error('לא ניתן לקרוא את קובץ התמונה'));
        };
        img.src = url;
    });
}

async function extractExcelAsStructuredText(file) {
    if (typeof XLSX === 'undefined') {
        throw new Error('ספריית קריאת Excel לא נטענה. רענן את הדף ונסה שוב.');
    }
    const arrayBuffer = await readFileAsArrayBuffer(file);
    try {
        const data = new Uint8Array(arrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const chunks = [];
        workbook.SheetNames.forEach(sheetName => {
            const sheet = workbook.Sheets[sheetName];
            if (!sheet) return;
            const csv = XLSX.utils.sheet_to_csv(sheet, { blankrows: false });
            if (csv && csv.trim()) {
                chunks.push(`=== SHEET: ${sheetName} ===\n${csv.trim()}`);
            }
        });
        const combined = chunks.join('\n\n');
        if (!combined.trim()) {
            throw new Error('קובץ ה-Excel נראה ריק או ללא נתונים קריאים.');
        }
        return combined;
    } catch (err) {
        if (String(err?.message || '').startsWith('קובץ ה-Excel')) throw err;
        throw new Error('שגיאה בפענוח קובץ Excel: ' + (err?.message || err));
    }
}

function isTransientPackingListNetworkError(err) {
    if (!err) return false;
    if (err.name === 'TypeError') return true;
    const msg = String(err.message || err);
    return /failed to fetch|load failed|networkerror|network_io_suspended|network/i.test(msg);
}

function waitForActiveTabAndNetwork() {
    return new Promise((resolve) => {
        const isReady = () => document.visibilityState === 'visible' && navigator.onLine !== false;
        if (isReady()) {
            setTimeout(resolve, 700);
            return;
        }
        const check = () => {
            if (isReady()) {
                document.removeEventListener('visibilitychange', check);
                window.removeEventListener('online', check);
                setTimeout(resolve, 700);
            }
        };
        document.addEventListener('visibilitychange', check);
        window.addEventListener('online', check);
    });
}

async function sendPackingListParseRequest(payload, fileName) {
    const sessionId = ++packingListState.parseSessionId;
    const DEFAULT_LOADING_SUBTITLE = 'מאחד קרטונים זהים, מפצל קרטונים מעורבים, מזהה צבעים ומתאים לקטלוג המוצרים שלך (מומלץ להשאיר את הלשונית פתוחה)';
    const loadingTitle = document.getElementById('pl-loading-title');
    const loadingSubtitle = document.getElementById('pl-loading-subtitle');

    if (loadingTitle) loadingTitle.textContent = `מפענח את "${fileName}"...`;
    if (loadingSubtitle) loadingSubtitle.textContent = DEFAULT_LOADING_SUBTITLE;
    showPackingListStep('loading');

    const serializedBody = JSON.stringify(payload);
    const MAX_ATTEMPTS = 3;

    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        if (sessionId !== packingListState.parseSessionId) return;
        try {
            const response = await fetch('/api/parse-packing-list', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: serializedBody
            });

            if (sessionId !== packingListState.parseSessionId) return;

            const result = await response.json().catch(() => ({}));

            if (!response.ok || !result.success) {
                if (result.code === 'MISSING_API_KEY') {
                    const err = new Error(
                        'מפתח Gemini API עדיין לא הוגדר בשרת.\n' +
                        'כדי להפעיל את הפענוח האוטומטי:\n' +
                        '1. צור מפתח חינמי ב-Google AI Studio (aistudio.google.com/apikey)\n' +
                        '2. הוסף ב-Vercel → Settings → Environment Variables משתנה בשם GEMINI_API_KEY ובצע Redeploy.'
                    );
                    err.canRetry = false;
                    throw err;
                }

                // Auto-retry transient server overload / gateway timeout
                if ([502, 503, 504].includes(response.status) && attempt < MAX_ATTEMPTS) {
                    if (loadingSubtitle) {
                        loadingSubtitle.textContent = `השרת עמוס זמנית (${response.status}) — מנסה שוב אוטומטית (ניסיון ${attempt + 1} מתוך ${MAX_ATTEMPTS})...`;
                    }
                    await new Promise(r => setTimeout(r, 1800));
                    continue;
                }

                const err = new Error(result.message || `שגיאה בפענוח הקובץ (קוד ${response.status})`);
                err.canRetry = response.status >= 500 || response.status === 429;
                throw err;
            }

            if (sessionId !== packingListState.parseSessionId) return;
            populatePackingListReview(result.data);
            showPackingListStep('review');
            return;
        } catch (err) {
            if (sessionId !== packingListState.parseSessionId) return;
            if (isTransientPackingListNetworkError(err)) {
                if (attempt < MAX_ATTEMPTS) {
                    console.warn(`⚠️ Packing list fetch interrupted (attempt ${attempt}/${MAX_ATTEMPTS}), waiting to retry:`, err);
                    if (loadingSubtitle) {
                        loadingSubtitle.textContent = 'החיבור הושהה זמנית (מעבר לשונית, נעילת מסך או ניתוק רשת) — ממתין לחזרת החיבור ומנסה שוב אוטומטית...';
                    }
                    await waitForActiveTabAndNetwork();
                    if (sessionId !== packingListState.parseSessionId) return;
                    if (loadingSubtitle) {
                        loadingSubtitle.textContent = `מחדש פענוח עבור "${fileName}" (ניסיון ${attempt + 1} מתוך ${MAX_ATTEMPTS})...`;
                    }
                    continue;
                }
                const friendlyErr = new Error(
                    'החיבור לשרת נקטע בזמן הפענוח (לרוב עקב מעבר לשונית, נעילת מסך או ניתוק רשת רגעי).\n' +
                    'השאר את הלשונית פתוחה ונסה שוב.'
                );
                friendlyErr.canRetry = true;
                throw friendlyErr;
            }
            throw err;
        }
    }
}

async function retryLastPackingListParse() {
    if (!packingListState.lastPayload) return;
    hidePackingListUploadError();
    try {
        await sendPackingListParseRequest(packingListState.lastPayload, packingListState.lastFileName || 'packing-list');
    } catch (err) {
        console.error('❌ Packing list retry failed:', err);
        showPackingListStep('upload');
        showPackingListUploadError(err.message || 'אירעה שגיאה בפענוח הקובץ. נסה שוב.', { canRetry: err.canRetry !== false });
    }
}

async function processPackingListFile(file, sourceInput = null) {
    hidePackingListUploadError();
    packingListState.file = file;
    packingListState.lastPayload = null;
    packingListState.lastFileName = file.name;

    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const mime = (file.type || '').toLowerCase();

    const isExcel = ['xlsx', 'xls', 'csv'].includes(ext) ||
        mime.includes('spreadsheet') || mime.includes('excel') || mime === 'text/csv';
    const isPdf = ext === 'pdf' || mime === 'application/pdf';
    const isImage = ['png', 'jpg', 'jpeg', 'webp'].includes(ext) || mime.startsWith('image/');

    if (!isExcel && !isPdf && !isImage) {
        if (sourceInput) sourceInput.value = '';
        showPackingListUploadError('פורמט קובץ לא נתמך. ניתן להעלות קבצי PDF, Excel (.xlsx, .xls, .csv) או תמונה (PNG/JPG/WEBP).');
        return;
    }

    if (isPdf && file.size > 3.3 * 1024 * 1024) {
        if (sourceInput) sourceInput.value = '';
        showPackingListUploadError('קובץ ה-PDF גדול מ-3.3MB. מומלץ לשמור גרסה דחוסה יותר או להעלות כ-Excel / תמונת עמוד.');
        return;
    }

    const loadingTitle = document.getElementById('pl-loading-title');
    if (loadingTitle) loadingTitle.textContent = `קורא את "${file.name}"...`;
    showPackingListStep('loading');

    try {
        const payload = {
            fileName: file.name,
            catalog: (products || []).map(p => ({
                id: p.product_id,
                name: p.product_name,
                nickname: typeof extractProductNickname === 'function' ? extractProductNickname(p) : (p.nickname || ''),
                sku: p.sku || '',
                category: p.category || ''
            })),
            colors: (orderColors || []).map(c => c.color_name).filter(Boolean),
            savedMappings: (packingListState.savedMappings || []).slice(0, 150)
        };

        if (isExcel) {
            payload.textContent = await extractExcelAsStructuredText(file);
            payload.mimeType = 'text/plain';
        } else if (isImage) {
            const compressed = await compressImageIfNeeded(file);
            payload.fileBase64 = compressed.base64;
            payload.mimeType = compressed.mimeType;
        } else {
            payload.fileBase64 = await readFileAsBase64(file);
            payload.mimeType = 'application/pdf';
        }

        packingListState.lastPayload = payload;
        packingListState.lastFileName = file.name;

        await sendPackingListParseRequest(payload, file.name);
    } catch (err) {
        console.error('❌ Packing list parse failed:', err);
        showPackingListStep('upload');
        showPackingListUploadError(err.message || 'אירעה שגיאה בפענוח הקובץ. נסה שוב.', { canRetry: Boolean(err.canRetry && packingListState.lastPayload) });
    } finally {
        if (sourceInput) sourceInput.value = '';
    }
}

// ============================================
// Step 2: Review, Auto-Match & Table Rendering
// ============================================

function findMatchingSupplierByName(shipperName) {
    if (!shipperName || !Array.isArray(suppliers) || suppliers.length === 0) return '';
    const normShipper = normalizePackingKey(shipperName);
    if (!normShipper) return '';

    const shipperTokens = normShipper.split(' ').filter(t => t.length >= 3 && !['ltd', 'co.', 'co', 'inc', 'llc', 'china', 'hardware', 'door', 'window'].includes(t));

    let bestId = '';
    let bestScore = 0;

    for (const s of suppliers) {
        const normName = normalizePackingKey(s.supplier_name || '');
        if (!normName) continue;
        if (normName === normShipper) return s.supplier_id;
        if (normShipper.includes(normName) || normName.includes(normShipper)) {
            return s.supplier_id;
        }
        if (shipperTokens.length > 0) {
            const nameTokens = normName.split(' ').filter(t => t.length >= 3);
            const overlap = nameTokens.filter(t => shipperTokens.includes(t)).length;
            const score = nameTokens.length > 0 ? overlap / nameTokens.length : 0;
            if (score > bestScore && score >= 0.5) {
                bestScore = score;
                bestId = s.supplier_id;
            }
        }
    }
    return bestId;
}

function getDefaultUnitModeForProduct(productId) {
    const prod = (products || []).find(p => p.product_id === productId);
    if (prod && prod.category === 'מברשות') return 'cartons';
    return 'units';
}

function populatePackingListReview(parsedData) {
    const meta = parsedData?.metadata || {};
    packingListState.metadata = meta;
    packingListState.quantityCheck = parsedData?.quantity_check || null;
    packingListState.amountCheck = parsedData?.amount_check || null;
    packingListState.warnings = Array.isArray(parsedData?.warnings) ? parsedData.warnings : [];

    // Supplier selection: pre-selected > auto-matched > empty
    const preSelectedSupplier = document.getElementById('pl-pre-supplier-select')?.value || '';
    const matchedSupplierId = preSelectedSupplier || findMatchingSupplierByName(meta.shipper_name);
    const revSupplierSelect = document.getElementById('pl-review-supplier');
    if (revSupplierSelect) revSupplierSelect.value = matchedSupplierId || '';

    const shipperHint = document.getElementById('pl-detected-shipper-hint');
    if (shipperHint) {
        if (meta.shipper_name) {
            shipperHint.textContent = matchedSupplierId
                ? `זוהה מהמסמך: ${meta.shipper_name}`
                : `שולח במסמך: ${meta.shipper_name} (בחר ספק תואם אם קיים במערכת)`;
        } else {
            shipperHint.textContent = '';
        }
    }

    const todayStr = new Date().toISOString().split('T')[0];
    const invEl = document.getElementById('pl-meta-invoice');
    const poEl = document.getElementById('pl-meta-po');
    const dateEl = document.getElementById('pl-meta-date');
    const expectedEl = document.getElementById('pl-meta-expected-date');

    if (invEl) invEl.value = meta.invoice_no || '';
    if (poEl) poEl.value = meta.po_no || '';
    if (dateEl) dateEl.value = meta.document_date || todayStr;
    if (expectedEl) {
        // Default ETA to +30 days if order mode
        const eta = new Date();
        eta.setDate(eta.getDate() + 30);
        expectedEl.value = eta.toISOString().split('T')[0];
    }

    // Logistics chips
    const strip = document.getElementById('pl-logistics-strip');
    if (strip) {
        const chips = [];
        if (meta.total_amount_declared > 0) {
            const sym = getPackingListCurrencySymbol();
            chips.push(`<span class="pl-stat-chip">סה״כ כספי במסמך: <strong>${sym}${Number(meta.total_amount_declared).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></span>`);
        }
        if (meta.total_packages_declared > 0) {
            chips.push(`<span class="pl-stat-chip">קרטונים במסמך: <strong>${Math.round(meta.total_packages_declared * 100) / 100} CTNS</strong></span>`);
        }
        if (meta.total_quantity_declared > 0) {
            chips.push(`<span class="pl-stat-chip">סה״כ כמות במסמך: <strong>${(Math.round(meta.total_quantity_declared * 100) / 100).toLocaleString()} PCS</strong></span>`);
        }
        if (meta.total_gross_weight > 0) {
            chips.push(`<span class="pl-stat-chip">משקל ברוטו: <strong>${meta.total_gross_weight} kg</strong></span>`);
        }
        if (meta.total_net_weight > 0) {
            chips.push(`<span class="pl-stat-chip">משקל נטו: <strong>${meta.total_net_weight} kg</strong></span>`);
        }
        if (meta.total_cbm > 0) {
            chips.push(`<span class="pl-stat-chip">נפח: <strong>${meta.total_cbm} CBM</strong></span>`);
        }
        strip.innerHTML = chips.join('');
        strip.classList.toggle('hidden', chips.length === 0);
    }

    // Build editable items list, applying saved mappings with highest priority
    const rawItems = Array.isArray(parsedData?.items) ? parsedData.items : [];
    packingListState.items = rawItems.map((it, idx) => {
        const sourceKey = normalizePackingKey(it.source_sku ? `${it.source_sku} ${it.source_description}` : it.source_description);
        const descOnlyKey = normalizePackingKey(it.source_description);
        const saved = findBestSavedMapping(sourceKey, matchedSupplierId) || findBestSavedMapping(descOnlyKey, matchedSupplierId);

        let productId = '';
        let color = it.detected_color || '';
        let colorSource = it.color_source || 'none';
        let size = it.detected_size || '';
        let unitMode = 'units';
        let matchSource = 'none';

        if (saved && (products || []).some(p => p.product_id === saved.product_id)) {
            productId = saved.product_id;
            if (saved.color) {
                color = saved.color;
                colorSource = 'saved';
            }
            if (saved.size) size = saved.size;
            unitMode = saved.unit_mode === 'cartons' ? 'cartons' : getDefaultUnitModeForProduct(productId);
            matchSource = 'saved';
        } else if (it.matched_product_id && (products || []).some(p => p.product_id === it.matched_product_id)) {
            productId = it.matched_product_id;
            unitMode = getDefaultUnitModeForProduct(productId);
            matchSource = it.match_confidence === 'high' ? 'ai-high' : 'ai-medium';
        }

        const totalUnits = Math.round((parseFloat(it.total_units) || 0) * 100) / 100;
        const cartons = Math.round((parseFloat(it.cartons) || (totalUnits > 0 ? 1 : 0)) * 100) / 100;
        const qtyPerCarton = Math.round((parseFloat(it.qty_per_carton) || (cartons > 0 ? totalUnits / cartons : totalUnits)) * 100) / 100;
        const qtyToApply = unitMode === 'cartons' ? cartons : totalUnits;
        let unitPrice = parseFloat(it.unit_price) || 0;
        if (!unitPrice && parseFloat(it.line_total) > 0 && qtyToApply > 0) {
            unitPrice = Math.round((parseFloat(it.line_total) / qtyToApply) * 10000) / 10000;
        }

        return {
            id: `pl-row-${Date.now()}-${idx}`,
            included: true,
            source_description: it.source_description || '',
            source_sku: it.source_sku || '',
            source_key: descOnlyKey || sourceKey,
            total_units: totalUnits,
            cartons,
            qty_per_carton: qtyPerCarton,
            case_breakdown: it.case_breakdown || '',
            product_id: productId,
            color,
            color_source: colorSource,
            size,
            unit_mode: unitMode,
            quantity_to_apply: qtyToApply,
            unit_price: unitPrice,
            likely_sample: Boolean(it.likely_sample),
            match_source: matchSource,
            notes: it.notes || ''
        };
    });

    renderPackingListBanners();
    renderPackingListTable();
    setPackingListMode(packingListState.mode);
}

function onPackingListSupplierChanged() {
    const supplierId = document.getElementById('pl-review-supplier')?.value || '';
    if (!supplierId) return;

    let updatedAny = false;
    packingListState.items.forEach(row => {
        if (row.match_source === 'manual') return;
        const saved = findBestSavedMapping(row.source_key, supplierId);
        if (saved && (products || []).some(p => p.product_id === saved.product_id)) {
            row.product_id = saved.product_id;
            if (saved.color) {
                row.color = saved.color;
                row.color_source = 'saved';
            }
            if (saved.size) row.size = saved.size;
            row.unit_mode = saved.unit_mode === 'cartons' ? 'cartons' : getDefaultUnitModeForProduct(saved.product_id);
            row.quantity_to_apply = row.unit_mode === 'cartons' ? row.cartons : row.total_units;
            row.match_source = 'saved';
            updatedAny = true;
        }
    });

    if (updatedAny) {
        renderPackingListTable();
    }
    updatePackingListFooterSummary();
}

function renderPackingListBanners() {
    const mathEl = document.getElementById('pl-math-banner');
    const warnEl = document.getElementById('pl-ai-warnings');
    const check = packingListState.quantityCheck;
    const amtCheck = packingListState.amountCheck;
    const sym = getPackingListCurrencySymbol();

    if (mathEl) {
        const messages = [];
        let hasWarning = false;

        if (check && check.declared_total > 0) {
            if (check.matches) {
                messages.push(`אימות כמות תקין: <strong>${check.parsed_total.toLocaleString()} יח׳</strong> (תואם לסיכום המסמך).`);
            } else {
                hasWarning = true;
                messages.push(`פער כמות: סכום השורות <strong>${check.parsed_total.toLocaleString()}</strong> מול סיכום המסמך <strong>${check.declared_total.toLocaleString()}</strong> (${check.diff > 0 ? '+' : ''}${check.diff}).`);
            }
        }

        if (amtCheck && amtCheck.declared_total > 0) {
            const pStr = `${sym}${amtCheck.parsed_total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
            const dStr = `${sym}${amtCheck.declared_total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
            if (amtCheck.matches) {
                messages.push(`אימות סכום תקין: <strong>${pStr}</strong> (תואם למסמך).`);
            } else {
                hasWarning = true;
                messages.push(`פער סכום: סכום השורות <strong>${pStr}</strong> מול סיכום המסמך <strong>${dStr}</strong> — בדוק מחירי יחידה לפני אישור.`);
            }
        }

        if (messages.length > 0) {
            mathEl.className = hasWarning ? 'pl-check-banner warn' : 'pl-check-banner ok';
            const iconSvg = hasWarning
                ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'
                : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>';
            mathEl.innerHTML = `${iconSvg}<span>${messages.join(' &nbsp;|&nbsp; ')}</span>`;
            mathEl.classList.remove('hidden');
        } else {
            mathEl.classList.add('hidden');
        }
    }

    if (warnEl) {
        if (packingListState.warnings.length > 0) {
            warnEl.innerHTML = `
                <strong>הערות מהפענוח:</strong>
                <ul>${packingListState.warnings.map(w => `<li>${escapePlHtml(w)}</li>`).join('')}</ul>
            `;
            warnEl.classList.remove('hidden');
        } else {
            warnEl.classList.add('hidden');
        }
    }
}

function buildProductOptionsHtml(selectedId) {
    let html = '<option value="">-- בחר מוצר מהקטלוג --</option>';
    const grouped = new Map();
    (products || []).forEach(p => {
        const cat = p.category || 'אחר';
        if (!grouped.has(cat)) grouped.set(cat, []);
        grouped.get(cat).push(p);
    });

    grouped.forEach((list, category) => {
        html += `<optgroup label="${escapePlHtml(category)}">`;
        list.forEach(p => {
            const baseLabel = typeof getProductFullLabel === 'function' ? getProductFullLabel(p) : p.product_name;
            const label = p.sku ? `${baseLabel} [${p.sku}]` : baseLabel;
            const sel = p.product_id === selectedId ? ' selected' : '';
            html += `<option value="${escapePlHtml(p.product_id)}"${sel}>${escapePlHtml(label)}</option>`;
        });
        html += '</optgroup>';
    });
    return html;
}

function buildColorOptionsHtml(selectedColor) {
    const known = (orderColors || []).map(c => c.color_name).filter(Boolean);
    const defaults = known.length > 0 ? known : ['לבן', 'שחור', 'אפור', 'כסף', 'נירוסטה', 'חום', 'ברונזה', 'זהב'];
    let html = `<option value="">ללא צבע</option>`;
    defaults.forEach(c => {
        html += `<option value="${escapePlHtml(c)}"${selectedColor === c ? ' selected' : ''}>${escapePlHtml(c)}</option>`;
    });
    if (selectedColor && !defaults.includes(selectedColor)) {
        html += `<option value="${escapePlHtml(selectedColor)}" selected>${escapePlHtml(selectedColor)}</option>`;
    }
    return html;
}

function renderPackingListTable() {
    const tbody = document.getElementById('pl-items-tbody');
    const countEl = document.getElementById('pl-items-count');
    const selectAllEl = document.getElementById('pl-select-all');
    if (!tbody) return;

    const showPrices = shouldShowPackingListPrices();
    const sym = getPackingListCurrencySymbol();
    if (countEl) countEl.textContent = String(packingListState.items.length);
    if (selectAllEl) {
        selectAllEl.checked = packingListState.items.length > 0 && packingListState.items.every(r => r.included);
    }

    if (packingListState.items.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 2rem; color: var(--text-tertiary);">
                    לא נמצאו שורות. ניתן להוסיף שורה ידנית או להעלות קובץ אחר.
                </td>
            </tr>
        `;
        updatePackingListFooterSummary();
        return;
    }

    tbody.innerHTML = packingListState.items.map((row, index) => {
        const rowClasses = [];
        if (!row.included) rowClasses.push('pl-row-excluded');
        else if (!row.product_id) rowClasses.push('pl-row-unmapped');

        const badges = [];
        if (row.match_source === 'saved') {
            badges.push('<span class="pl-tag pl-tag-saved">מיפוי שמור ✓</span>');
        } else if (row.match_source === 'ai-high') {
            badges.push('<span class="pl-tag pl-tag-ai">התאמת AI</span>');
        } else if (row.match_source === 'ai-medium') {
            badges.push('<span class="pl-tag pl-tag-ai">הצעת AI (בדוק)</span>');
        } else if (!row.product_id && row.included) {
            badges.push('<span class="pl-tag pl-tag-unmapped">נדרשת התאמת מוצר</span>');
        }

        if (row.likely_sample) {
            badges.push('<span class="pl-tag pl-tag-sample" title="כמות קטנה — ייתכן שזו דוגמית. ניתן להוריד את הסימון כדי לא להכניס למלאי">דוגמית?</span>');
        }

        if (row.color && row.color_source === 'image') {
            badges.push('<span class="pl-tag pl-tag-img" title="הצבע זוהה מתמונת המוצר במסמך">צבע מתמונה</span>');
        }

        const cartonSub = row.cartons > 0
            ? `${row.cartons} קרטון × ${row.qty_per_carton} יח׳`
            : `${row.total_units} יח׳`;

        return `
            <tr data-pl-index="${index}" class="${rowClasses.join(' ')}">
                <td style="text-align: center; vertical-align: middle;">
                    <input type="checkbox" ${row.included ? 'checked' : ''} onchange="updatePackingListRow(${index}, 'included', this.checked)" style="width: 16px; height: 16px; cursor: pointer; accent-color: var(--primary-color);">
                </td>
                <td>
                    <div class="pl-source-title" dir="auto">${escapePlHtml(row.source_description || 'פריט ידני')}</div>
                    ${row.source_sku ? `<div class="pl-source-meta" dir="ltr">SKU: ${escapePlHtml(row.source_sku)}</div>` : ''}
                    ${row.case_breakdown ? `<div class="pl-source-meta">${escapePlHtml(row.case_breakdown)}</div>` : ''}
                    ${row.notes ? `<div class="pl-source-meta">${escapePlHtml(row.notes)}</div>` : ''}
                    <div class="pl-badges-row">${badges.join('')}</div>
                </td>
                <td>
                    <select class="form-select table-input" style="width: 100%;" onchange="updatePackingListRow(${index}, 'product_id', this.value)">
                        ${buildProductOptionsHtml(row.product_id)}
                    </select>
                </td>
                <td>
                    <select class="form-select table-input" style="width: 100%;" onchange="updatePackingListRow(${index}, 'color', this.value)">
                        ${buildColorOptionsHtml(row.color)}
                    </select>
                </td>
                <td>
                    <input type="text" class="form-input table-input" style="width: 100%;" value="${escapePlHtml(row.size)}" placeholder="מידה" onchange="updatePackingListRow(${index}, 'size', this.value)">
                </td>
                <td>
                    <div class="pl-qty-control">
                        <input type="number" step="0.01" min="0" dir="ltr" class="form-input table-input pl-qty-input" value="${row.quantity_to_apply}" onchange="updatePackingListRow(${index}, 'quantity_to_apply', this.value)">
                        <select class="form-select table-input pl-unit-select" onchange="updatePackingListRow(${index}, 'unit_mode', this.value)">
                            <option value="units"${row.unit_mode === 'units' ? ' selected' : ''}>יח׳</option>
                            <option value="cartons"${row.unit_mode === 'cartons' ? ' selected' : ''}>קרטון</option>
                        </select>
                    </div>
                    <div class="pl-carton-sub">${escapePlHtml(cartonSub)}</div>
                </td>
                <td class="pl-price-col${showPrices ? '' : ' hidden'}" style="text-align: center;">
                    <input type="number" step="0.0001" min="0" dir="ltr" class="form-input table-input pl-num" style="width: 82px; text-align: center;" value="${row.unit_price || 0}" placeholder="0" onchange="updatePackingListRow(${index}, 'unit_price', this.value)">
                    ${row.unit_price > 0 ? `<div class="pl-carton-sub">${sym}${((parseFloat(row.quantity_to_apply) || 0) * (parseFloat(row.unit_price) || 0)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>` : ''}
                </td>
                <td style="text-align: center; vertical-align: middle;">
                    <button type="button" class="btn btn-sm btn-danger btn-icon pl-btn-press" onclick="removePackingListRow(${index})" title="הסר שורה">
                        ${typeof APP_ICONS !== 'undefined' ? APP_ICONS.TRASH : '&times;'}
                    </button>
                </td>
            </tr>
        `;
    }).join('');

    updatePackingListFooterSummary();
}

function updatePackingListRow(index, field, value) {
    const row = packingListState.items[index];
    if (!row) return;

    if (field === 'included') {
        row.included = Boolean(value);
        renderPackingListTable();
        return;
    }

    if (field === 'product_id') {
        row.product_id = value;
        row.match_source = value ? 'manual' : 'none';
        if (value) {
            const defaultMode = getDefaultUnitModeForProduct(value);
            if (row.unit_mode !== defaultMode) {
                row.unit_mode = defaultMode;
                row.quantity_to_apply = defaultMode === 'cartons' ? (row.cartons || row.total_units) : (row.total_units || row.cartons);
            }
        }
        renderPackingListTable();
        return;
    }

    if (field === 'color') {
        row.color = value;
        row.color_source = value ? 'manual' : 'none';
        renderPackingListTable();
        return;
    }

    if (field === 'size') {
        row.size = String(value || '').trim();
        updatePackingListFooterSummary();
        return;
    }

    if (field === 'unit_mode') {
        row.unit_mode = value === 'cartons' ? 'cartons' : 'units';
        row.quantity_to_apply = row.unit_mode === 'cartons'
            ? (row.cartons > 0 ? row.cartons : row.quantity_to_apply)
            : (row.total_units > 0 ? row.total_units : row.quantity_to_apply);
        renderPackingListTable();
        return;
    }

    if (field === 'quantity_to_apply') {
        const num = parseFloat(value);
        row.quantity_to_apply = Number.isFinite(num) && num >= 0 ? num : 0;
        updatePackingListFooterSummary();
        return;
    }

    if (field === 'unit_price') {
        const num = parseFloat(value);
        row.unit_price = Number.isFinite(num) && num >= 0 ? num : 0;
        renderPackingListTable();
    }
}

function toggleAllPackingListRows(checked) {
    packingListState.items.forEach(r => { r.included = Boolean(checked); });
    renderPackingListTable();
}

function removePackingListRow(index) {
    packingListState.items.splice(index, 1);
    renderPackingListTable();
}

function addManualPackingListRow() {
    packingListState.items.push({
        id: `pl-row-manual-${Date.now()}`,
        included: true,
        source_description: 'פריט נוסף ידנית',
        source_sku: '',
        source_key: '',
        total_units: 1,
        cartons: 1,
        qty_per_carton: 1,
        case_breakdown: '',
        product_id: '',
        color: '',
        color_source: 'none',
        size: '',
        unit_mode: 'units',
        quantity_to_apply: 1,
        unit_price: 0,
        likely_sample: false,
        match_source: 'none',
        notes: ''
    });
    renderPackingListTable();
}

function updatePackingListFooterSummary() {
    const summaryEl = document.getElementById('pl-footer-summary');
    const confirmBtn = document.getElementById('pl-confirm-btn');
    if (!summaryEl || !confirmBtn) return;

    const selected = packingListState.items.filter(r => r.included);
    const unmappedCount = selected.filter(r => !r.product_id).length;
    const totalQty = Math.round(selected.reduce((s, r) => s + (parseFloat(r.quantity_to_apply) || 0), 0) * 100) / 100;
    const totalMoney = Math.round(selected.reduce((s, r) => s + ((parseFloat(r.quantity_to_apply) || 0) * (parseFloat(r.unit_price) || 0)), 0) * 100) / 100;
    const sym = getPackingListCurrencySymbol();

    let summaryHtml = `נבחרו <strong>${selected.length}</strong> שורות (סה״כ <strong>${totalQty.toLocaleString()}</strong> יח׳/קרטונים)`;
    if (totalMoney > 0) {
        summaryHtml += ` &nbsp;•&nbsp; סה״כ כספי: <strong>${sym}${totalMoney.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>`;
    }
    if (unmappedCount > 0) {
        summaryHtml += ` &nbsp;•&nbsp; <span style="color: #b45309; font-weight: 600;">${unmappedCount} שורות ממתינות לבחירת מוצר</span>`;
    }
    summaryEl.innerHTML = summaryHtml;

    if (packingListState.mode === 'order') {
        confirmBtn.textContent = selected.length > 0
            ? `שמור כהזמנת רכש בדרך (${selected.length})`
            : 'שמור כהזמנת רכש (בדרך)';
    } else {
        confirmBtn.textContent = selected.length > 0
            ? `קלוט ${selected.length} פריטים למלאי`
            : 'קלוט למלאי';
    }
}

// ============================================
// Step 3: Save to Supplier Order and/or Inventory
// ============================================

function buildPackingListNotesText({ invoiceNo, poNo, shipperName, meta }) {
    const parts = ['Packing List'];
    if (invoiceNo) parts.push(`חשבונית: ${invoiceNo}`);
    if (poNo) parts.push(`PO: ${poNo}`);
    if (shipperName) parts.push(`שולח: ${shipperName}`);
    if (meta?.total_packages_declared > 0) parts.push(`${Math.round(meta.total_packages_declared * 100) / 100} קרטונים`);
    if (meta?.total_quantity_declared > 0) parts.push(`${Math.round(meta.total_quantity_declared * 100) / 100} יח׳`);
    if (meta?.total_gross_weight > 0) parts.push(`${Math.round(meta.total_gross_weight * 100) / 100} ק״ג`);
    if (meta?.total_cbm > 0) parts.push(`${Math.round(meta.total_cbm * 10000) / 10000} CBM`);
    return parts.join(' | ');
}

function productRequiresCartonsInOrder(product) {
    if (!product) return false;
    return (
        product.category === 'גלגלים' ||
        product.category === 'פרזול' ||
        (product.product_name && (product.product_name.includes('גלגל') || product.product_name.includes('מחבר')))
    );
}

function buildSupplierOrderItemsPayload(savedOrderId, selectedRows) {
    return selectedRows.map(row => {
        const product = (products || []).find(p => p.product_id === row.product_id);
        const baseName = product?.product_name || row.source_description;
        const details = [];
        if (row.color && row.color.trim()) details.push(row.color.trim());
        if (row.size && row.size.trim()) details.push(row.size.trim());

        let dbDescription = details.length > 0 ? `${baseName} (${details.join(', ')})` : baseName;

        const totalApplied = Math.round((parseFloat(row.quantity_to_apply) || 0) * 100) / 100;
        let cartons = 1;
        let qtyPerCarton = totalApplied;

        if (productRequiresCartonsInOrder(product) && row.unit_mode === 'units' && row.cartons > 1 && Number.isInteger(row.cartons) && row.qty_per_carton > 0) {
            const productCheck = Math.abs(row.cartons * row.qty_per_carton - totalApplied);
            if (productCheck < 0.01) {
                cartons = row.cartons;
                qtyPerCarton = row.qty_per_carton;
                dbDescription = `${dbDescription} [${cartons} x ${qtyPerCarton}]`;
            }
        }

        const itemObj = {
            order_id: savedOrderId,
            description: dbDescription,
            sku: product?.sku || row.source_sku || '',
            quantity: totalApplied,
            unit_price: parseFloat(row.unit_price) || 0
        };

        if (window.hasCartonsColumn) {
            itemObj.cartons = cartons;
            itemObj.qty_per_carton = qtyPerCarton;
        }
        return itemObj;
    });
}

async function createSupplierOrderFromPackingList({
    supplierId,
    status,
    inventoryUpdated,
    docDate,
    expectedDate,
    notesText,
    currency,
    selectedRows
}) {
    const author = localStorage.getItem('crm_username') || 'Unknown';
    const totalAmount = selectedRows.reduce(
        (sum, r) => sum + ((parseFloat(r.quantity_to_apply) || 0) * (parseFloat(r.unit_price) || 0)),
        0
    );

    const orderData = {
        supplier_id: supplierId,
        order_status: status,
        inventory_updated: Boolean(inventoryUpdated),
        created_at: docDate ? new Date(docDate).toISOString() : new Date().toISOString(),
        expected_date: expectedDate ? new Date(expectedDate).toISOString() : null,
        notes: notesText,
        total_amount: totalAmount,
        currency: currency || 'USD',
        created_by: author
    };

    let result = await supabaseClient.from('supplier_orders').insert(orderData).select().single();

    // Fallback if optional columns are missing in older schemas
    if (result.error && (result.status === 400 || result.error.code === '42703')) {
        const safeData = {
            supplier_id: orderData.supplier_id,
            order_status: orderData.order_status,
            created_at: orderData.created_at,
            expected_date: orderData.expected_date,
            notes: `${orderData.notes}|||METADATA|||${JSON.stringify({ currency: orderData.currency })}`,
            total_amount: orderData.total_amount,
            created_by: author
        };
        result = await supabaseClient.from('supplier_orders').insert(safeData).select().single();
    }

    if (result.error) throw result.error;
    const savedOrder = result.data;

    const itemsPayload = buildSupplierOrderItemsPayload(savedOrder.order_id, selectedRows);
    const { error: itemsError } = await supabaseClient
        .from('supplier_order_items')
        .insert(itemsPayload);

    if (itemsError) throw itemsError;
    return savedOrder;
}

async function confirmPackingListImport() {
    if (packingListState.isSubmitting) return;

    const selectedRows = packingListState.items.filter(r => r.included);
    if (selectedRows.length === 0) {
        Swal.fire('שים לב', 'לא נבחרו שורות לקליטה. סמן לפחות פריט אחד.', 'warning');
        return;
    }

    const unmapped = selectedRows.filter(r => !r.product_id);
    if (unmapped.length > 0) {
        Swal.fire(
            'חסרה התאמת מוצרים',
            `יש ${unmapped.length} שורות מסומנות שעדיין לא משויכות למוצר במערכת.\nבחר להן מוצר בקטלוג או בטל את הסימון שלהן.`,
            'warning'
        );
        const firstUnmappedRow = document.querySelector('#pl-items-tbody tr.pl-row-unmapped');
        if (firstUnmappedRow) firstUnmappedRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    const invalidQty = selectedRows.filter(r => !(parseFloat(r.quantity_to_apply) > 0));
    if (invalidQty.length > 0) {
        Swal.fire('כמות לא תקינה', 'ודא שכל השורות המסומנות כוללות כמות חיובית גדולה מ-0.', 'warning');
        return;
    }

    const supplierId = document.getElementById('pl-review-supplier')?.value || '';
    const isOrderMode = packingListState.mode === 'order';

    if (isOrderMode && !supplierId) {
        Swal.fire('נדרש לבחור ספק', 'כדי לשמור כהזמנת רכש (בדרך), יש לבחור ספק מהרשימה.', 'warning');
        document.getElementById('pl-review-supplier')?.focus();
        return;
    }

    const invoiceNo = document.getElementById('pl-meta-invoice')?.value.trim() || '';
    const poNo = document.getElementById('pl-meta-po')?.value.trim() || '';
    const docDate = document.getElementById('pl-meta-date')?.value || new Date().toISOString().split('T')[0];
    const expectedDate = document.getElementById('pl-meta-expected-date')?.value || docDate;
    const alsoCreateOrder = Boolean(document.getElementById('pl-also-create-order')?.checked) && Boolean(supplierId);
    const rememberMappings = Boolean(document.getElementById('pl-remember-mappings')?.checked);

    const supplierObj = (suppliers || []).find(s => s.supplier_id === supplierId);
    const supplierName = supplierObj?.supplier_name || packingListState.metadata?.shipper_name || 'ספק';
    const currency = supplierObj?.currency || packingListState.metadata?.currency_hint || 'USD';

    const totalQty = Math.round(selectedRows.reduce((s, r) => s + (parseFloat(r.quantity_to_apply) || 0), 0) * 100) / 100;

    const confirmText = isOrderMode
        ? `תישמר הזמנת רכש חדשה בסטטוס "נשלח" (מלאי בדרך) עבור ${supplierName} עם ${selectedRows.length} שורות (סה״כ ${totalQty.toLocaleString()}). המלאי בפועל יתעדכן כשתקלוט את ההזמנה.`
        : `המלאי בפועל יעודכן מיד עבור ${selectedRows.length} שורות (סה״כ +${totalQty.toLocaleString()})` +
          (alsoCreateOrder ? `, ובנוסף יישמר תיעוד בהזמנות רכש (סטטוס "התקבל") עבור ${supplierName}.` : '.');

    const { isConfirmed } = await Swal.fire({
        title: isOrderMode ? 'אישור שמירת הזמנת רכש בדרך' : 'אישור קליטת סחורה למלאי',
        text: confirmText,
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: isOrderMode ? 'כן, שמור כהזמנה בדרך' : 'כן, קלוט למלאי',
        cancelButtonText: 'ביטול',
        confirmButtonColor: isOrderMode ? '#0284c7' : '#10b981'
    });

    if (!isConfirmed) return;

    packingListState.isSubmitting = true;
    Swal.fire({
        title: isOrderMode ? 'שומר הזמנת רכש...' : 'מעדכן מלאי...',
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading()
    });

    try {
        const notesText = buildPackingListNotesText({
            invoiceNo,
            poNo,
            shipperName: packingListState.metadata?.shipper_name,
            meta: packingListState.metadata
        });

        // 1. Save learned product mappings for future imports
        if (rememberMappings) {
            const mappableRows = selectedRows.filter(r => r.source_key);
            await savePackingListMappings(mappableRows, supplierId, packingListState.metadata?.shipper_name);
        }

        // 2. Execute selected mode
        if (isOrderMode) {
            const savedOrder = await createSupplierOrderFromPackingList({
                supplierId,
                status: 'נשלח',
                inventoryUpdated: false,
                docDate,
                expectedDate,
                notesText,
                currency,
                selectedRows
            });

            const orderLabel = savedOrder.order_number ? `#${savedOrder.order_number}` : `#${savedOrder.order_id.slice(0, 6).toUpperCase()}`;
            if (typeof logAction === 'function') {
                logAction('create', 'supplier_order', savedOrder.order_id, `הזמנת רכש מ-Packing List - ${supplierName} (${orderLabel})`, `נוצרה מ-Packing List (${selectedRows.length} שורות, ${notesText})`);
            }

            closePackingListModal();
            if (typeof loadSupplierOrders === 'function') await loadSupplierOrders();
            if (typeof loadInventory === 'function') await loadInventory();

            Swal.fire({
                title: 'הזמנת הרכש נשמרה!',
                text: `הזמנה ${orderLabel} נוצרה בסטטוס "נשלח" (${selectedRows.length} שורות, סה״כ ${totalQty.toLocaleString()}). המוצרים מוצגים כעת כ״בדרך״ במסך המלאי וניתן לקלוט אותם למלאי בלחיצה אחת כשיגיעו.`,
                icon: 'success'
            });
        } else {
            let savedOrder = null;
            if (alsoCreateOrder) {
                savedOrder = await createSupplierOrderFromPackingList({
                    supplierId,
                    status: 'התקבל',
                    inventoryUpdated: true,
                    docDate,
                    expectedDate: docDate,
                    notesText,
                    currency,
                    selectedRows
                });
            }

            const dateDisplay = docDate ? new Date(docDate).toLocaleDateString('he-IL') : new Date().toLocaleDateString('he-IL');
            const refLabel = invoiceNo || poNo ? ` (${[invoiceNo, poNo].filter(Boolean).join(' / ')})` : '';
            const txNotes = `קליטת Packing List${refLabel} ב-${dateDisplay}, מאת ${supplierName}`;

            for (const row of selectedRows) {
                const variation = (row.color || row.size)
                    ? `${row.color || ''} ${row.size || ''}`.trim()
                    : 'כללי';
                const qty = parseFloat(row.quantity_to_apply) || 0;
                await updateInventoryStock(
                    row.product_id,
                    variation,
                    qty,
                    'purchase',
                    savedOrder ? savedOrder.order_id : null,
                    txNotes
                );
            }

            if (typeof logAction === 'function') {
                logAction(
                    'update',
                    'inventory',
                    savedOrder ? savedOrder.order_id : null,
                    `קליטת Packing List - ${supplierName}`,
                    `נקלטו ${selectedRows.length} שורות (סה״כ +${totalQty.toLocaleString()})${refLabel}`
                );
            }

            closePackingListModal();
            if (typeof loadInventory === 'function') await loadInventory();
            if (typeof loadSupplierOrders === 'function') await loadSupplierOrders();

            Swal.fire({
                title: 'המלאי עודכן בהצלחה!',
                text: `נקלטו ${selectedRows.length} שורות למלאי (סה״כ +${totalQty.toLocaleString()}) ותועדו בהיסטוריית התנועות.`,
                icon: 'success'
            });
        }
    } catch (err) {
        console.error('❌ Error applying Packing List:', err);
        Swal.fire('שגיאה בשמירה', err.message || 'אירעה שגיאה בעדכון הנתונים.', 'error');
    } finally {
        packingListState.isSubmitting = false;
    }
}
