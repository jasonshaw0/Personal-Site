export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname.startsWith('/api/')) return env.CONTACT.fetch(request)
    // Missing pages and assets must keep their 404 status.
    const response = await env.ASSETS.fetch(request)
    if (!pathname.startsWith('/_blog/') || !(response.ok || response.status === 304)) return response
    // Names in /_blog/ change with their contents, so browsers can keep the files. A _headers
    // file can't do this: its rules also match missing files, and a cached 404 would stick.
    const cached = new Response(response.body, response)
    cached.headers.set('Cache-Control', 'public, max-age=31536000, immutable')
    return cached
  },
} satisfies ExportedHandler<Env>
