import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

// Exposes `virtual:posts`: title, description, date and URL of each published
// post, read from frontmatter at build time. Only these fields reach the
// bundle, so drafts and post bodies never ship with the homepage.
const id = 'virtual:posts'
const resolved = `\0${id}`

function frontmatter(source: string) {
  const block = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source)?.[1] ?? ''
  const fields: Record<string, string> = {}
  let key = ''
  for (const line of block.split(/\r?\n/)) {
    const match = /^([A-Za-z]+):\s*(.*)$/.exec(line)
    if (match) { key = match[1]; fields[key] = match[2] }
    else if (key && /^\s+\S/.test(line) && !/^\s+-/.test(line)) fields[key] += ` ${line.trim()}`
  }
  for (const [name, value] of Object.entries(fields)) fields[name] = value.trim().replace(/^(['"])(.*)\1$/, '$2')
  return fields
}

export function posts(): Plugin {
  const dir = path.resolve(process.env.BLOG_CONTENT_DIR ?? 'blog/content')
  return {
    name: 'posts',
    resolveId: source => source === id ? resolved : undefined,
    load(moduleId) {
      if (moduleId !== resolved) return
      const now = new Date()
      const list = readdirSync(dir).filter(file => /\.mdx?$/.test(file)).flatMap(file => {
        this.addWatchFile(path.join(dir, file))
        const data = frontmatter(readFileSync(path.join(dir, file), 'utf8'))
        const date = new Date(data.date)
        if (data.status !== 'published' || Number.isNaN(date.valueOf()) || date > now) return []
        return [{ title: data.title, description: data.description, date: date.toISOString(), href: `/blog/${data.slug || file.replace(/\.mdx?$/, '')}` }]
      }).sort((a, b) => b.date.localeCompare(a.date))
      return `export default ${JSON.stringify(list)}`
    },
    configureServer(server) {
      server.watcher.add(dir)
      const reload = (file: string) => {
        if (!file.startsWith(dir)) return
        const module = server.moduleGraph.getModuleById(resolved)
        if (module) server.reloadModule(module)
      }
      server.watcher.on('add', reload).on('change', reload).on('unlink', reload)
    },
  }
}
