import { createHash } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { issueSession, passwordMatches, validSession } from '@/lib/dashboard/session';
import { readDocument, writeDocument, Conflict } from '@/lib/dashboard/storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;
const HOST = 'quotes.joansonbjames.com';
const COOKIE = 'joanson_quotes_session';
type Context = { params: Promise<{ path?: string[] }> };
const privateHeaders = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'same-origin', 'X-Content-Type-Options': 'nosniff' };
const reply = (text: string, status: number) => new Response(text, { status, headers: privateHeaders });
function ready() {
  const password = process.env.DASHBOARD_PASSWORD;
  return Boolean(password && password.length >= 12 && password.length <= 256 && process.env.QUOTES_BACKEND_KEY && process.env.QUOTES_BACKEND_URL);
}
function login(message = '') {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Quote Desk sign in</title><style>body{font:18px system-ui;background:#f3f6fa;color:#142c42;margin:0;padding:8vh 24px}main{max-width:420px;margin:auto;background:white;padding:32px;border-radius:16px}input,button{box-sizing:border-box;width:100%;font:inherit;padding:12px;margin-top:12px}button{background:#123b54;color:white;border:0;border-radius:6px}p{line-height:1.5}</style></head><body><main><h1>Quote Desk</h1><p>Sign in with your dashboard password.</p><p role="status">${message}</p><form method="post" action="/_quotes/login"><label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password" maxlength="256" required><button>Sign in</button></form></main></body></html>`, { headers: { ...privateHeaders, 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'" } });
}
async function signIn(request: NextRequest) {
  if (request.headers.get('origin') !== `https://${HOST}`) return reply('Invalid request origin.', 403);
  try {
    const body = await request.text();
    if (body.length > 1200) return reply('Invalid sign-in request.', 400);
    const password = new URLSearchParams(body).get('password') || '';
    if (password.length > 256) return reply('Invalid password.', 400);
    const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
    const path = 'dashboard/quotes-login-attempts/' + createHash('sha256').update(ip).digest('hex') + '.json';
    let allowed = false;
    for (let retry = 0; retry < 3; retry++) {
      const { value, etag } = await readDocument(path, { count: 0, until: 0 });
      const now = Date.now();
      const bucket = value.until > now ? value : { count: 0, until: now + 15 * 60 * 1000 };
      if (bucket.count >= 10) return reply('Too many sign-in attempts. Try again in 15 minutes.', 429);
      try { await writeDocument(path, { ...bucket, count: bucket.count + 1 }, etag); allowed = true; break; }
      catch (error) { if (!(error instanceof Conflict)) throw error; }
    }
    if (!allowed) return reply('Sign-in is busy. Try again shortly.', 429);
    if (!passwordMatches(password, process.env.DASHBOARD_PASSWORD!)) return login('The password was not recognised.');
    const response = NextResponse.redirect(`https://${HOST}/`, 303);
    response.cookies.set(COOKIE, issueSession(process.env.DASHBOARD_PASSWORD!, HOST), { httpOnly: true, secure: true, sameSite: 'strict', path: '/', maxAge: 8 * 60 * 60 });
    response.headers.set('Cache-Control', 'no-store');
    return response;
  } catch { return reply('Sign-in is unavailable. Try again shortly.', 503); }
}
async function handle(request: NextRequest, context: Context) {
  if (request.headers.get('host')?.split(':')[0] !== HOST) return reply('Not found.', 404);
  if (!ready()) return reply('Quote Desk connection is being configured. Please try again shortly.', 503);
  const parts = (await context.params).path || [];
  if (parts.some(part => part === '.' || part === '..' || /[\\\u0000-\u001f]/.test(part))) return reply('Invalid path.', 400);
  const path = '/' + parts.map(encodeURIComponent).join('/');
  if (path === '/_quotes/login') return request.method === 'POST' ? signIn(request) : login();
  const token = request.cookies.get(COOKIE)?.value;
  if (!token || !validSession(token, process.env.DASHBOARD_PASSWORD!, HOST)) {
    return request.method === 'GET' || request.method === 'HEAD' ? login() : reply('Please sign in again.', 401);
  }
  if (!['GET', 'HEAD'].includes(request.method) && request.headers.get('origin') !== `https://${HOST}`) return reply('Invalid request origin.', 403);
  try {
    const origin = new URL(process.env.QUOTES_BACKEND_URL!);
    if (origin.protocol !== 'https:' || origin.username || origin.password || !origin.hostname.endsWith('.ts.net') || origin.pathname !== '/' || origin.search || origin.hash) return reply('Quote Desk connection is unavailable.', 503);
    const target = new URL(path + request.nextUrl.search, origin);
    const headers = new Headers();
    for (const name of ['accept', 'content-type', 'range', 'if-range', 'origin']) {
      const value = request.headers.get(name); if (value) headers.set(name, value);
    }
    // The browser session is verified here and must never reach the laptop.
    const backendCookies = request.cookies.getAll().filter(c => c.name !== COOKIE && c.name !== 'joanson_dashboard_session').map(c => `${c.name}=${c.value}`).join('; ');
    if (backendCookies) headers.set('cookie', backendCookies);
    headers.set('authorization', 'Bearer ' + process.env.QUOTES_BACKEND_KEY!);
    headers.set('x-forwarded-host', HOST); headers.set('x-forwarded-proto', 'https');
    let body: ArrayBuffer | undefined;
    if (!['GET', 'HEAD'].includes(request.method)) {
      if (Number(request.headers.get('content-length') || 0) > 4 * 1024 * 1024) return reply('Request is too large.', 413);
      body = await request.arrayBuffer(); if (body.byteLength > 4 * 1024 * 1024) return reply('Request is too large.', 413);
    }
    const upstream = await fetch(target, { method: request.method, headers, body, redirect: 'manual', cache: 'no-store', signal: AbortSignal.timeout(55000) });
    const output = new Headers(privateHeaders);
    for (const name of ['content-type', 'content-disposition', 'content-range', 'accept-ranges', 'content-security-policy', 'x-frame-options']) {
      const value = upstream.headers.get(name); if (value) output.set(name, value);
    }
    for (const cookie of upstream.headers.getSetCookie()) {
      if (!/^joanson_(quotes|dashboard)_session=/i.test(cookie)) output.append('set-cookie', cookie.replace(/;\s*Domain=[^;]+/ig, '') + '; Secure');
    }
    const location = upstream.headers.get('location');
    if (location) {
      const resolved = new URL(location, target);
      if (resolved.origin !== origin.origin && resolved.origin !== `https://${HOST}`) return reply('Unexpected destination from Quote Desk.', 502);
      output.set('location', `https://${HOST}${resolved.pathname}${resolved.search}${resolved.hash}`);
    }
    return new Response(request.method === 'HEAD' ? null : upstream.body, { status: upstream.status, headers: output });
  } catch { return reply('The quote laptop is unavailable. Check that it is online and try again.', 502); }
}
export const GET = handle;
export const HEAD = handle;
export const POST = handle;
