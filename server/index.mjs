import 'dotenv/config';
import express from 'express';
import { createHash, randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const app = express();
app.disable('x-powered-by');
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '127.0.0.1';
const origin = new URL(process.env.COBA_ORIGIN ?? 'http://127.0.0.1:' + port);
const isLoopback = ['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname);
if (origin.origin !== origin.href.slice(0, -1) || (!isLoopback && origin.protocol !== 'https:')) {
  throw new Error('COBA_ORIGIN must be the exact public HTTPS origin, or a local loopback origin.');
}
const credential = process.env.COBA_ADMIN_PASSWORD_HASH?.match(/^([a-f0-9]{32}):([a-f0-9]{128})$/);
if (process.env.COBA_ADMIN_PASSWORD_HASH && !credential) throw new Error('Invalid COBA_ADMIN_PASSWORD_HASH format.');
const cookieName = origin.protocol === 'https:' ? '__Host-coba_owner' : 'coba_owner';
const cookie = { httpOnly: true, secure: origin.protocol === 'https:', sameSite: 'strict', path: '/' };
const sessionDuration = 8 * 60 * 60 * 1000;
const sessions = new Map();
const rateWindows = new Map();
setInterval(() => {
  const now = Date.now();
  for (const [id, expires] of sessions) if (expires <= now) sessions.delete(id);
  for (const [key, state] of rateWindows) if (state.expires <= now) rateWindows.delete(key);
}, 60_000).unref();

const initial = JSON.parse(readFileSync(new URL('../src/portfolio/content.json', import.meta.url), 'utf8'));
const dataDir = resolve(process.env.COBA_DATA_DIR ?? '.studio-data');
const mediaDir = resolve(dataDir, 'media');
const dataFile = resolve(dataDir, 'studio.json');
const staticDir = resolve('dist');
mkdirSync(mediaDir, { recursive: true, mode: 0o700 });
let state = existsSync(dataFile) ? JSON.parse(readFileSync(dataFile, 'utf8')) : { content: initial, enquiries: [] };

function save(next) {
  const temporary = dataFile + '.' + randomUUID() + '.tmp';
  try {
    writeFileSync(temporary, JSON.stringify(next, null, 2), { mode: 0o600, flag: 'wx' });
    renameSync(temporary, dataFile);
    state = next;
  } finally {
    if (existsSync(temporary)) unlinkSync(temporary);
  }
}

function rateLimit(bucket, limit, windowMs) {
  return (req, res, next) => {
    const key = bucket + ':' + req.ip;
    const now = Date.now();
    const previous = rateWindows.get(key);
    const current = previous?.expires > now ? previous : { count: 0, expires: now + windowMs };
    if (current.count >= limit) {
      res.set('Retry-After', String(Math.ceil((current.expires - now) / 1000)));
      return res.status(429).json({ error: 'Too many requests. Please try again later.' });
    }
    current.count++;
    rateWindows.set(key, current);
    next();
  };
}

function sessionId(req) {
  return (req.headers.cookie ?? '').split(';').map(part => part.trim())
    .find(part => part.startsWith(cookieName + '='))?.slice(cookieName.length + 1);
}
function ownerOnly(req, res, next) {
  const token = sessionId(req);
  if (!credential || !token || (sessions.get(createHash('sha256').update(token).digest('hex')) ?? 0) <= Date.now()) {
    return res.status(401).json({ error: 'Sign in as the studio owner to continue.' });
  }
  next();
}
function plain(value, label, maximum, optional = false) {
  if (optional && (value == null || value === '')) return '';
  if (typeof value !== 'string' || (!optional && !value.trim()) || value.length > maximum) {
    throw new InputError('Enter a valid ' + label + '.');
  }
  return value.trim();
}
class InputError extends Error {}
const categories = ['Portraits', 'Families', 'Graduations', 'Couples', 'Brands'];
const currencies = ['NGN', 'USD', 'GBP', 'EUR'];
const collections = ['work', 'videos', 'services', 'reviews'];
const mediaName = /^[0-9a-f-]{36}\.(?:jpg|png|webp|mp4)$/;
function mediaAsset(value, video) {
  const asset = plain(value, 'media file', 600);
  if (asset.startsWith('/media/')) {
    const name = asset.slice(7);
    if (mediaName.test(name) && existsSync(resolve(mediaDir, name)) && name.endsWith('.mp4') === video) return asset;
  }
  if (!video && (['/images/cover.webp', '/images/brand-study.webp'].includes(asset) || (asset.startsWith('https://images.unsplash.com/') && /^https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+(?:\?[^\s]*)?$/.test(asset)))) return asset;
  throw new InputError('Upload a supported media file.');
}
function validCategory(value) {
  if (!categories.includes(value)) throw new InputError('Choose a valid category.');
  return value;
}
function itemFromInput(collection, body, id) {
  if (collection === 'reviews') return { id, name: plain(body.name, 'reviewer name', 100), quote: plain(body.quote, 'review', 1800), category: validCategory(body.category) };
  const shared = { id, title: plain(body.title, 'title', 120), description: plain(body.description, 'description', 3000) };
  if (collection === 'videos') return { ...shared, asset: mediaAsset(body.asset, true) };
  if (collection === 'work') return {
    ...shared, category: validCategory(body.category), asset: mediaAsset(body.asset, false),
    alt: plain(body.alt, 'image description', 240), credit: plain(body.credit, 'image credit', 140, true), featured: body.featured === true
  };
  if (!currencies.includes(body.currency) || (body.from != null && (!Number.isFinite(body.from) || body.from < 0 || body.from > 100_000_000))) {
    throw new InputError('Enter a valid starting price and currency.');
  }
  return { ...shared, category: validCategory(body.category), included: plain(body.included, 'package details', 1500), from: body.from ?? null, currency: body.currency };
}
function referenced(asset) {
  return [...state.content.work, ...state.content.videos].some(item => item.asset === asset);
}
function removeUnused(asset) {
  if (!asset?.startsWith('/media/') || referenced(asset)) return;
  const name = asset.slice(7);
  if (mediaName.test(name) && existsSync(resolve(mediaDir, name))) {
    try { unlinkSync(resolve(mediaDir, name)); } catch {}
  }
}

app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (req.path === '/dashboard' || req.path.startsWith('/api/admin')) {
    res.set({ 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' });
  }
  if (req.path.startsWith('/api/') && !['GET', 'HEAD', 'OPTIONS'].includes(req.method) && req.get('Origin') !== origin.origin) {
    return res.status(403).json({ error: 'Request origin was not accepted.' });
  }
  next();
});
app.use(express.json({ limit: '28kb' }));
app.get('/api/content', (_req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(state.content);
});
app.post('/api/enquiries', rateLimit('enquiries', 8, 15 * 60_000), (req, res) => {
  const body = req.body ?? {};
  if (body.website) throw new InputError('Please leave the website field empty.');
  const email = plain(body.email, 'email address', 254);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new InputError('Enter a valid email address.');
  const service = plain(body.service, 'service', 100);
  if (service !== 'other' && !state.content.services.some(item => item.id === service)) throw new InputError('Choose a service from the list.');
  const date = plain(body.date, 'date', 10, true);
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new InputError('Enter a valid preferred date.');
  const enquiry = {
    id: randomUUID(), name: plain(body.name, 'name', 100), email, service, date,
    location: plain(body.location, 'location', 180, true), message: plain(body.message, 'message', 4000), receivedAt: new Date().toISOString()
  };
  save({ ...state, enquiries: [...state.enquiries, enquiry] });
  res.status(201).json({ received: true });
});

app.get('/api/admin/session', (req, res) => {
  if (!credential) return res.json({ configured: false, signedIn: false });
  const token = sessionId(req);
  const signedIn = !!token && (sessions.get(createHash('sha256').update(token).digest('hex')) ?? 0) > Date.now();
  res.json({ configured: true, signedIn });
});
app.post('/api/admin/login', rateLimit('login', 8, 15 * 60_000), (req, res) => {
  if (!credential) return res.status(503).json({ error: 'The studio owner has not configured sign-in.' });
  const password = req.body?.password;
  if (typeof password !== 'string' || password.length > 256 || !timingSafeEqual(scryptSync(password, credential[1], 64), Buffer.from(credential[2], 'hex'))) {
    return res.status(401).json({ error: 'The password was not accepted.' });
  }
  const old = sessionId(req);
  if (old) sessions.delete(createHash('sha256').update(old).digest('hex'));
  const token = randomBytes(32).toString('hex');
  sessions.set(createHash('sha256').update(token).digest('hex'), Date.now() + sessionDuration);
  res.cookie(cookieName, token, { ...cookie, maxAge: sessionDuration }).json({ signedIn: true });
});
app.post('/api/admin/logout', ownerOnly, (req, res) => {
  sessions.delete(createHash('sha256').update(sessionId(req)).digest('hex'));
  res.clearCookie(cookieName, cookie).json({ signedIn: false });
});
app.get('/api/admin/enquiries', ownerOnly, (_req, res) => res.json(state.enquiries.slice().reverse()));
app.delete('/api/admin/enquiries/:id', ownerOnly, (req, res) => {
  const enquiries = state.enquiries.filter(enquiry => enquiry.id !== req.params.id);
  if (enquiries.length === state.enquiries.length) return res.status(404).json({ error: 'Enquiry not found.' });
  save({ ...state, enquiries });
  res.json({ deleted: true });
});
app.put('/api/admin/about', ownerOnly, (req, res) => {
  const content = { ...state.content, about: plain(req.body?.about, 'studio story', 7000) };
  save({ ...state, content });
  res.json(content);
});
app.post('/api/admin/content/:collection', ownerOnly, (req, res) => {
  const collection = req.params.collection;
  if (!collections.includes(collection)) return res.status(404).json({ error: 'Collection not found.' });
  const item = itemFromInput(collection, req.body ?? {}, randomUUID());
  const content = { ...state.content, [collection]: [...state.content[collection], item] };
  save({ ...state, content });
  res.status(201).json(content);
});
app.put('/api/admin/content/:collection/:id', ownerOnly, (req, res) => {
  const { collection, id } = req.params;
  const previous = collections.includes(collection) && state.content[collection].find(item => item.id === id);
  if (!previous) return res.status(404).json({ error: 'Entry not found.' });
  const item = itemFromInput(collection, req.body ?? {}, id);
  const content = { ...state.content, [collection]: state.content[collection].map(existing => existing.id === id ? item : existing) };
  save({ ...state, content });
  if (previous.asset !== item.asset) removeUnused(previous.asset);
  res.json(content);
});
app.delete('/api/admin/content/:collection/:id', ownerOnly, (req, res) => {
  const { collection, id } = req.params;
  const previous = collections.includes(collection) && state.content[collection].find(item => item.id === id);
  if (!previous) return res.status(404).json({ error: 'Entry not found.' });
  const content = { ...state.content, [collection]: state.content[collection].filter(item => item.id !== id) };
  save({ ...state, content });
  removeUnused(previous.asset);
  res.json(content);
});

function mediaFormat(buffer) {
  if (buffer.length < 16) return null;
  if (buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255) return 'jpg';
  if (buffer.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))) return 'png';
  if (buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (buffer.toString('ascii', 4, 8) === 'ftyp') return 'mp4';
  return null;
}
app.post('/api/admin/media', ownerOnly, rateLimit('media', 24, 60 * 60_000), express.raw({ type: 'application/octet-stream', limit: '24mb' }), (req, res) => {
  const buffer = req.body;
  const ext = Buffer.isBuffer(buffer) ? mediaFormat(buffer) : null;
  if (!ext) throw new InputError('Use JPEG, PNG, WebP or MP4 files under 24 MB.');
  const filename = randomUUID() + '.' + ext;
  writeFileSync(resolve(mediaDir, filename), buffer, { mode: 0o600, flag: 'wx' });
  res.status(201).json({ asset: '/media/' + filename });
});
app.delete('/api/admin/media/:name', ownerOnly, (req, res) => {
  const name = req.params.name;
  if (!mediaName.test(name)) return res.status(404).json({ error: 'Media not found.' });
  if (referenced('/media/' + name)) return res.status(409).json({ error: 'This media is in use.' });
  removeUnused('/media/' + name);
  res.json({ deleted: true });
});
app.get('/media/:name', (req, res) => {
  const name = req.params.name;
  if (!mediaName.test(name) || !referenced('/media/' + name) || !existsSync(resolve(mediaDir, name))) return res.sendStatus(404);
  res.sendFile(resolve(mediaDir, name), { maxAge: '1h' });
});
app.use('/api', (_req, res) => res.status(404).json({ error: 'API route not found.' }));
app.use(express.static(staticDir, { index: false }));
const pages = new Set(['/', '/work', '/videos', '/about', '/services', '/contact', '/privacy', '/dashboard', '/journal', '/archive', '/editions']);
app.get('*', (req, res) => {
  const page = req.path.replace(/\/+$/, '') || '/';
  res.status(pages.has(page) ? 200 : 404).sendFile(resolve(staticDir, 'index.html'));
});
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error instanceof InputError) return res.status(400).json({ error: error.message });
  if (error.type === 'entity.too.large') return res.status(413).json({ error: 'This upload or form exceeds the size limit.' });
  if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid form request.' });
  console.error('C_OBA request failed:', error.code ?? error.name);
  res.status(500).json({ error: 'The studio could not process this request. Please try again.' });
});
app.listen(port, host, () => console.log('C_OBA studio listening on ' + origin.origin));

