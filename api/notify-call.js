export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ success: false, message: 'Invalid JSON body' });
    }
  }

  const { topic, phoneNumber, customerName, contactName } = body || {};

  const cleanTopic = typeof topic === 'string' ? topic.trim() : '';
  const rawPhone = typeof phoneNumber === 'string' ? phoneNumber.trim() : '';

  if (!cleanTopic || !/^[A-Za-z0-9_-]{1,64}$/.test(cleanTopic)) {
    return res.status(400).json({ success: false, message: 'Invalid ntfy topic' });
  }

  if (!rawPhone) {
    return res.status(400).json({ success: false, message: 'Missing phone number' });
  }

  const cleanNumber = rawPhone.replace(/[^0-9+*#]/g, '');
  if (!cleanNumber) {
    return res.status(400).json({ success: false, message: 'Invalid phone number' });
  }

  const cleanCust = (typeof customerName === 'string' ? customerName : '').replace(/[\r\n\t]+/g, ' ').trim();
  const cleanCont = (typeof contactName === 'string' ? contactName : '').replace(/[\r\n\t]+/g, ' ').trim();

  let title = 'חיוג מה-CRM';
  let message = `📞 ${rawPhone}\nלחץ כאן לחיוג מיידי מהאייפון`;

  if (cleanCust && cleanCont && cleanCust !== cleanCont && cleanCont !== 'ללא איש קשר' && cleanCont !== '-') {
    title = `🏢 ${cleanCust} • 👤 ${cleanCont}`;
    message = `לקוח: ${cleanCust}\nאיש קשר: ${cleanCont}\n📞 ${rawPhone}\nלחץ כאן לחיוג מיידי`;
  } else if (cleanCust) {
    title = `🏢 לקוח: ${cleanCust}`;
    message = `לקוח: ${cleanCust}\n📞 ${rawPhone}\nלחץ כאן לחיוג מיידי`;
  } else if (cleanCont && cleanCont !== 'ללא איש קשר' && cleanCont !== '-') {
    title = `👤 איש קשר: ${cleanCont}`;
    message = `איש קשר: ${cleanCont}\n📞 ${rawPhone}\nלחץ כאן לחיוג מיידי`;
  }

  try {
    const ntfyResponse = await fetch('https://ntfy.sh', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'anfi-crm/1.0'
      },
      body: JSON.stringify({
        topic: cleanTopic,
        title,
        message,
        tags: ['telephone_receiver', 'iphone'],
        click: `tel:${cleanNumber}`,
        actions: [
          {
            action: 'view',
            label: 'חייג עכשיו 📞',
            url: `tel:${cleanNumber}`
          }
        ]
      })
    });

    if (!ntfyResponse.ok) {
      const errorText = await ntfyResponse.text().catch(() => '');
      console.error('ntfy.sh error:', ntfyResponse.status, errorText);
      return res.status(502).json({
        success: false,
        status: ntfyResponse.status,
        message: 'Failed to deliver notification via ntfy'
      });
    }

    const data = await ntfyResponse.json().catch(() => ({}));
    return res.status(200).json({ success: true, id: data.id || null });
  } catch (err) {
    console.error('Error calling ntfy.sh:', err);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
}
