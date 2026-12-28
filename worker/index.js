const CANONICAL_HOST = 'www.exploremountainbike.com';
const APEX_HOST = 'exploremountainbike.com';

const requestScheme = (request, url) => {
  const forwarded = request.headers.get('x-forwarded-proto');
  if (forwarded) return forwarded.split(',')[0].trim().toLowerCase();
  const visitor = request.headers.get('cf-visitor');
  if (visitor) {
    try {
      const scheme = JSON.parse(visitor).scheme;
      if (scheme) return String(scheme).toLowerCase();
    } catch {
      // Ignore a malformed Cloudflare header and fall back to the request URL.
    }
  }
  return url.protocol.replace(':', '').toLowerCase();
};

const canonicalUrl = (request) => {
  const url = new URL(request.url);
  const prodHost = url.hostname === CANONICAL_HOST || url.hostname === APEX_HOST;
  let changed = false;

  if (prodHost && (url.hostname !== CANONICAL_HOST || requestScheme(request, url) !== 'https')) {
    changed = true;
  }

  if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
    url.pathname = url.pathname.replace(/\/+$/, '');
    changed = true;
  }

  const path = url.pathname || '/';
  if (path === '/journal' || path.startsWith('/journal/')) {
    url.pathname = path.replace(/^\/journal/, '/blog');
    changed = true;
  }

  if (!changed) return null;

  if (prodHost) {
    url.hostname = CANONICAL_HOST;
    url.protocol = 'https:';
  }
  return url;
};

export default {
  async fetch(request, env) {
    const redirectTo = canonicalUrl(request);
    if (redirectTo) {
      return new Response(null, {
        status: 301,
        headers: { Location: redirectTo.toString() },
      });
    }

    const url = new URL(request.url);
    const response = await env.ASSETS.fetch(request);
    if (!response.ok) return response;

    const hashed = url.pathname.startsWith('/_next/static/');
    const file = /\.(webp|avif|woff2|png|jpe?g|svg|ico|gif)$/i.test(url.pathname);
    if (!hashed && !file) return response;

    const headers = new Headers(response.headers);
    headers.set('Cache-Control', hashed ? 'public, max-age=31536000, immutable' : 'public, max-age=2592000');
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  },
};
