export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'exploremountainbike.com') {
      url.hostname = 'www.exploremountainbike.com';
      return Response.redirect(url.toString(), 301);
    }

    const path = url.pathname.replace(/\/+$/, '') || '/';
    if (path === '/journal' || path.startsWith('/journal/')) {
      url.pathname = path.replace(/^\/journal/, '/blog');
      return Response.redirect(url.toString(), 301);
    }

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
