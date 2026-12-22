import { readFile } from 'node:fs/promises'
import path from 'node:path'

// Keep the supplied documents isolated from the site's global typography and layout.
function documentResponse(html: string) {
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}

export async function aboutScreen() {
  return documentResponse(await readFile(path.join(process.cwd(), 'lib/screens/about.html'), 'utf8'))
}

export async function productScreen(view: 'products' | 'rice' | 'chilli' | 'ghee') {
  const template = await readFile(path.join(process.cwd(), 'lib/screens/products.html'), 'utf8')
  // Select the initial view before first paint. Keep all four for catalogue printing.
  const html = template.replace(/<section class="view" id="(\w+)"/g, (_, id) =>
    `<section class="view" id="${id}" ${id === view ? 'data-default' : 'hidden'}`
  )
  return documentResponse(html)
}
