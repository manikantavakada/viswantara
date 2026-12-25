import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { navigation } from './navigation'
import { enquiryMarquee, footerStylesheet, sharedFooter } from './footer'
import { consumerBrand, consumerBrandStylesheet } from './consumer-brand'

// Keep the supplied documents isolated from the site's global typography and layout.
function documentResponse(html: string, section: string, screen = section) {
  html = html.replace(/<body([^>]*)>/, '<body data-screen="' + screen + '"$1>')
    .replace('href="/screens/about.css"', 'href="/screens/about.css?v=company-leadership"')
    .replace(/src="\/screens\/(about|products)\.js"/g, 'src="/screens/$1.js?v=complete-locales"')
    .replace(/<header[\s\S]*?<\/header>/, navigation(section))
    .replace('</head>', '<link rel="stylesheet" href="/screens/navigation.css?v=language-menu-2"><link rel="stylesheet" href="/screens/typography.css?v=heading-weight">' + footerStylesheet + '</head>')
    .replace('</body>', () => sharedFooter() + '<script src="/screens/navigation.js?v=languages"></script><script src="/screens/language.js?v=complete-locales" defer></script></body>')
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}

export async function aboutScreen() {
  return documentResponse(await readFile(path.join(process.cwd(), 'lib/screens/about.html'), 'utf8'), 'about')
}

export async function productScreen(view: 'products' | 'rice' | 'chilli' | 'ghee') {
  const template = await readFile(path.join(process.cwd(), 'lib/screens/products.html'), 'utf8')
  // Select the initial view before first paint. Keep all four for catalogue printing.
  const html = template.replace('</head>', consumerBrandStylesheet + '</head>')
    .replace('<!-- consumer brand -->', () => consumerBrand)
    .replace(/(<section class="view" id="(\w+)"[^>]*)>/g, (_, opening, id) =>
      `${opening} ${id === view ? 'data-default' : 'hidden'}><p class="catalogue-print-title">Vishwvantara Exports Private Limited</p>`
    )
  return documentResponse(html, view === 'ghee' ? 'brand' : 'products', 'products')
}


const enquiryResults: Record<string, string> = {
  received: 'Thank you. We received your enquiry.',
  invalid: 'The enquiry could not be saved. Please check your details and try again.',
  limited: 'You have reached the enquiry limit. Please try again later.',
}

export async function enquiryScreen(screen: 'contact' | 'vishvanta', result = '') {
  let html = await readFile(path.join(process.cwd(), 'lib/screens', screen + '.html'), 'utf8')
  if (screen === 'contact' && Object.hasOwn(enquiryResults, result)) {
    html = html.replace('<!-- enquiry-result -->', '<p role="status" class="enquiry-result">' + enquiryResults[result] + '</p>')
  }
  const body = screen === 'contact' ? html.replace('</main>', () => '</main>' + enquiryMarquee) : html
  return documentResponse(body, screen === 'vishvanta' ? 'brand' : 'contact', screen)
}
