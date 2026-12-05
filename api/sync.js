import { put, list } from '@vercel/blob';

const ID_PATTERN = /^[a-f0-9]{64}$/;
const MAX_CIPHER_BYTES = 1024 * 1024;

function send(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json').json(body);
}

export default async function handler(req, res) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return send(res, 500, { error: 'Cloud storage is not configured on the server.' });
  }

  if (req.method === 'POST') {
    const { id, envelope } = req.body || {};
    if (!ID_PATTERN.test(id || '')) {
      return send(res, 400, { error: 'Invalid sync identifier.' });
    }
    if (
      !envelope ||
      envelope.version !== 1 ||
      !Array.isArray(envelope.iv) ||
      envelope.iv.length !== 12 ||
      !Array.isArray(envelope.cipher) ||
      envelope.cipher.length < 16 ||
      envelope.cipher.length > MAX_CIPHER_BYTES ||
      ![...envelope.iv, ...envelope.cipher].every(
        (value) => Number.isInteger(value) && value >= 0 && value <= 255
      )
    ) {
      return send(res, 400, { error: 'Invalid encrypted backup format.' });
    }

    try {
      await put(`sync/${id}.json`, JSON.stringify(envelope), {
        access: 'public',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'application/json',
        token: process.env.BLOB_READ_WRITE_TOKEN,
      });
      return send(res, 200, { ok: true });
    } catch (error) {
      console.error('Cloud sync upload failed:', error);
      return send(res, 500, { error: 'Could not save the encrypted cloud backup.' });
    }
  }

  if (req.method === 'GET') {
    const id = typeof req.query.id === 'string' ? req.query.id : '';
    if (!ID_PATTERN.test(id)) {
      return send(res, 400, { error: 'Invalid sync identifier.' });
    }

    try {
      const result = await list({
        prefix: `sync/${id}.json`,
        limit: 1,
        token: process.env.BLOB_READ_WRITE_TOKEN,
      });
      const blob = result.blobs.find((item) => item.pathname === `sync/${id}.json`);
      if (!blob) return send(res, 404, { error: 'No cloud save found for this sync phrase.' });

      const response = await fetch(blob.url, { cache: 'no-store' });
      if (!response.ok) throw new Error(`Blob read returned ${response.status}`);
      const envelope = await response.json();
      return send(res, 200, { envelope });
    } catch (error) {
      console.error('Cloud sync download failed:', error);
      return send(res, 500, { error: 'Could not retrieve the encrypted cloud backup.' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return send(res, 405, { error: 'Method not allowed.' });
}
