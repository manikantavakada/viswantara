import { siteContent, siteUrl } from '@/lib/content'
export const dynamic = 'force-dynamic'
export default async function sitemap() {
  const {products,categories} = await siteContent()
  return ['','about','products','brand','quality','markets','partner','contact','privacy','terms',...categories.map(c=>'products/'+c.slug),...products.map(p=>'product/'+p.slug)].map(path=>({url:new URL('/'+path,siteUrl()).href}))
}
