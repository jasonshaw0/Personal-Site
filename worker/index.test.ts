import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import worker from './index.ts'

test('forwards contact API requests unchanged', async () => {
  const request = new Request('https://www.jason-shaw.com/api/contact', { method: 'POST', body: 'example' })
  const env = { CONTACT: { fetch: async (received: Request) => { assert.equal(received, request); return new Response('contact', { status: 202 }) } }, ASSETS: { fetch: async () => assert.fail('API reached assets') } } as unknown as Env
  assert.equal((await worker.fetch(request, env)).status, 202)
})

test('preserves static routes, redirects, missing article status, and missing assets', async () => {
  for (const [pathname, status] of [['/', 200], ['/blog', 200], ['/projects', 200], ['/blog/example', 200], ['/blog/example/', 307], ['/blog/private-draft', 404], ['/assets/missing.js', 404], ['/_blog/missing.css', 404], ['/unknown', 404]] as const) {
    const requests: string[] = []
    const env = { ASSETS: { fetch: async (request: Request) => { requests.push(new URL(request.url).pathname); return new Response('static', { status }) } } } as unknown as Env
    assert.equal((await worker.fetch(new Request(`https://www.jason-shaw.com${pathname}`), env)).status, status)
    assert.deepEqual(requests, [pathname], 'Must not fall back to another page')
  }
})

test('lets browsers keep hashed files, but never missing ones or pages', async () => {
  const revalidate = 'public, max-age=0, must-revalidate', immutable = 'public, max-age=31536000, immutable'
  for (const [pathname, status, expected] of [['/_blog/index.css', 200, immutable], ['/_blog/index.css', 304, immutable], ['/_blog/missing.css', 404, revalidate], ['/_blog/index.css', 500, revalidate], ['/blog', 200, revalidate]] as const) {
    const env = { ASSETS: { fetch: async () => new Response(status === 304 ? null : 'static', { status, headers: { 'Cache-Control': revalidate, 'Content-Type': 'text/css', ETag: '"a"' } }) } } as unknown as Env
    const response = await worker.fetch(new Request(`https://www.jason-shaw.com${pathname}`), env)
    assert.equal(response.status, status)
    assert.equal(response.headers.get('Cache-Control'), expected, `${pathname} ${status}`)
    assert.equal(response.headers.get('Content-Type'), 'text/css')
    assert.equal(response.headers.get('ETag'), '"a"')
  }
})

test('Cloudflare sends the paths handled here to the Worker', async () => {
  const routing = (await readFile('wrangler.toml', 'utf8')).match(/^run_worker_first = (.+)$/m)?.[1]
  assert.deepEqual(JSON.parse(routing ?? '[]'), ['/api/*', '/_blog/*'])
})
