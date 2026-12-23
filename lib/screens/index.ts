import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { navigation } from './navigation'

// Keep the supplied documents isolated from the site's global typography and layout.
function documentResponse(html: string, section: string) {
  html = html.replace(/<body([^>]*)>/, '<body data-screen="' + (section === 'about' ? 'about' : 'products') + '"$1>')
    .replace('href="/screens/about.css"', 'href="/screens/about.css?v=balanced-desktop"')
    .replace(/src="\/screens\/(about|products)\.js"/g, 'src="/screens/$1.js?v=shared-navigation"')
    .replace(/<header[\s\S]*?<\/header>/, navigation(section))
    .replace('</head>', '<link rel="stylesheet" href="/screens/navigation.css?v=final"><link rel="stylesheet" href="/screens/typography.css?v=final"></head>')
    .replace('</body>', '<script src="/screens/navigation.js"></script></body>')
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}

export async function aboutScreen() {
  return documentResponse(await readFile(path.join(process.cwd(), 'lib/screens/about.html'), 'utf8'), 'about')
}

export async function productScreen(view: 'products' | 'rice' | 'chilli' | 'ghee') {
  const template = await readFile(path.join(process.cwd(), 'lib/screens/products.html'), 'utf8')
  // Select the initial view before first paint. Keep all four for catalogue printing.
  const html = template.replace(/<section class="view" id="(\w+)"/g, (_, id) =>
    `<section class="view" id="${id}" ${id === view ? 'data-default' : 'hidden'}`
  )
  return documentResponse(html, view === 'ghee' ? 'brand' : 'products')
}
