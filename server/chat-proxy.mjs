import fs from 'fs';
import http from 'http';
import path from 'path';
import { loadRagIndex, handleChatQuery, FALLBACK_MESSAGE } from './rag-engine.mjs';

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (!(k in process.env)) {
      process.env[k] = v;
    }
  }
}

loadEnvFile(path.join(process.cwd(), '.env.local'));
loadEnvFile(path.join(process.cwd(), '.env'));

const PORT = Number(process.env.CHAT_PROXY_PORT || 8787);
const API_KEY = process.env.OPENROUTER_API_KEY || '';
const MODEL = process.env.OPENROUTER_MODEL || 'openrouter/free';
const ragIndex = loadRagIndex();

// Simple per-IP sliding window: 20 requests / 60s
const rateBuckets = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 60_000;
  const maxReq = 20;
  const arr = (rateBuckets.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (arr.length >= maxReq) {
    rateBuckets.set(ip, arr);
    return true;
  }
  arr.push(now);
  rateBuckets.set(ip, arr);
  return false;
}

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

const server = http.createServer(async (req, res) => {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const reqPath = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && (reqPath === '/api/health' || reqPath === '/health')) {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, chunks: ragIndex.N, model: MODEL }));
    return;
  }

  if (req.method !== 'POST' || (reqPath !== '/api/chat' && reqPath !== '/api/chat.php')) {
    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Not found' }));
    return;
  }

  const ip = req.socket.remoteAddress || 'unknown';
  if (isRateLimited(ip)) {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ reply: FALLBACK_MESSAGE, fallback: true }));
    return;
  }

  let rawBody = '';
  for await (const chunk of req) {
    rawBody += chunk;
    if (rawBody.length > 32_768) {
      res.writeHead(413, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Payload too large' }));
      return;
    }
  }

  let payload;
  try {
    payload = JSON.parse(rawBody || '{}');
  } catch {
    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'JSON không hợp lệ.' }));
    return;
  }

  const result = await handleChatQuery({
    index: ragIndex,
    message: payload.message,
    history: payload.history,
    apiKey: API_KEY,
    model: MODEL,
  });

  res.writeHead(result.status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(result.body));
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[CHAT PROXY READY] http://127.0.0.1:${PORT}/api/chat | chunks=${ragIndex.N} | model=${MODEL}`);
});
