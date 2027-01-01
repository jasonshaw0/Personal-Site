export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname.startsWith('/api/')) return env.CONTACT.fetch(request)
    // Missing pages and assets must keep their 404 status.
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
