const http = require('node:http');
const { createInvoice, getInvoice } = require('./invoices');

function send(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(body));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => { data += c; });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch (e) { reject(e); } });
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/health') return send(res, 200, { ok: true });
  if (req.method === 'POST' && req.url === '/invoices') {
    try {
      const body = await readJson(req);
      return send(res, 201, createInvoice(body));
    } catch (e) {
      return send(res, 400, { error: e.message });
    }
  }
  const m = req.url.match(/^\/invoices\/([\w-]+)$/);
  if (req.method === 'GET' && m) {
    const inv = getInvoice(m[1]);
    return inv ? send(res, 200, inv) : send(res, 404, { error: 'not found' });
  }
  send(res, 404, { error: 'not found' });
});

server.listen(process.env.PORT || 3002);
