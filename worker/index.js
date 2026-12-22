// Cloud 9 Siargao — serve the static Astro build over HTTPS.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    // Retire the former weather proxy for clients with an older cached page.
    if (url.pathname === '/api/weather') {
      return new Response('Weather data is no longer provided here.', {
        status: 410,
        headers: { 'cache-control': 'no-store', 'content-type': 'text/plain; charset=utf-8' },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
