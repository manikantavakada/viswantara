import { navigation } from '@/lib/screens/navigation'
import Script from 'next/script'
import './atelier.css'
import './harvest.css'
import './trade.css'
import './client-home.css'
import { clientHome } from '@/lib/client-home'
import Image from 'next/image'
import { preload } from 'react-dom'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { siteContent, siteUrl } from '@/lib/content'
import { renderPublic } from '@/lib/public-view'
import { PublicControls } from './public-controls'
import { Catalog } from './catalog'
import { liveAliases } from '@/lib/catalog'

export const dynamic = 'force-dynamic'
const labels: Record<string,string> = {home:'Home',about:'About Us',products:'Products',brand:'Vishvanta',quality:'Quality & Traceability',markets:'Global Markets',partner:'Partner With Us',contact:'Contact',privacy:'Privacy Policy',terms:'Terms & Conditions'}
type Props = {params:Promise<{path?:string[]}>,searchParams:Promise<Record<string,string|string[]|undefined>>}

async function resolve(params:Props['params']) {
  const [section='home',slug='',...extra] = (await params).path ?? []
  if(!extra.length && section==='categories' && slug) {
    const aliases:Record<string,string> = {'black-gram':'gram','dry-chillies':'chillies'}
    permanentRedirect('/products/'+encodeURIComponent(Object.hasOwn(aliases,slug)?aliases[slug]:slug))
  }
  if (!extra.length && section === 'product') {
    const details: Record<string, string> = {
      rice: 'rice', 'indian-basmati-rice': 'rice', 'indian-sona-masoori': 'rice',
      chillies: 'chillies', 'teja-s17': 'chillies', 'sanam-334': 'chillies',
      ghee: 'ghee', 'vishvanta-buffalo-ghee': 'ghee', 'vishvanta-cow-ghee': 'ghee',
    }
    if (Object.hasOwn(details, slug)) redirect('/products/' + details[slug])
  }
  if (!slug && ['brand','quality','markets'].includes(section)) {
    permanentRedirect(section === 'brand' ? '/products/ghee' : section === 'quality' ? '/about' : '/#markets')
  }
  const data = await siteContent()
  if(!extra.length && section==='products' && slug && !data.categories.some(row=>row.slug===slug)) {
    const alias=Object.hasOwn(liveAliases,slug)?liveAliases[slug]:slug
    if(data.products.some(row=>row.slug===alias)) permanentRedirect('/product/'+alias)
  }
  const category = section==='products' && slug ? data.categories.find(row=>row.slug===slug) : undefined
  const product = section==='product' && slug ? data.products.find(row=>row.slug===slug) : undefined
  if (extra.length || (slug ? !category && !product : !Object.hasOwn(labels,section))) notFound()
  return {data,category,product,slug,section,page:category?'category':product?'product':section}
}

export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {data,category,product,section,slug} = await resolve(params)
  const item = product ?? category
  const path = section==='home'?'/':'/'+section+(slug?'/'+slug:'')
  const title = item?.seoTitle || item?.name || (section==='home'?'Vishwvantara Exports':labels[section])
  const description = item?.seoDescription || item?.description || (section==='home'?data.content.heroDescription:
    labels[section]+' at Vishwvantara Exports, the Andhra Pradesh company behind Vishvanta.')
  const productImages=product&&Array.isArray(product.images)?product.images.filter((x):x is string=>typeof x==='string'):[]
  const image = productImages[0] ?? category?.image ?? data.content.hero
  return {title,description,alternates:{canonical:path},openGraph:{title,description,url:path,images:[image]},twitter:{card:'summary_large_image',title,description,images:[image]}}
}

export default async function PublicPage({params,searchParams}:Props) {
  const {data,section,page,product,category} = await resolve(params)
  const query = await searchParams
  const {content:c} = data
  const productImages=product&&Array.isArray(product.images)?product.images.filter((x):x is string=>typeof x==='string'):[]
  for (const font of ['montserrat','hurricane','dm-sans']) {
    preload('/fonts/'+font+'.woff2',{as:'font',type:'font/woff2',crossOrigin:'anonymous'})
  }
  const isCatalog = ['products','category','product'].includes(page)
  const {html,marks,certifications} = renderPublic(data,page,typeof query.product==='string'?query.product:'',typeof query.result==='string'?query.result:'')
  const tel = (number:string) => number.replace(/[^+\d]/g,'')
  const structured = product ? {
    '@context':'https://schema.org','@type':'Product',name:product.name,description:product.description,image:productImages.map(url=>new URL(url,siteUrl()).href),brand:{'@type':'Brand',name:'Vishvanta'},
  } : {
    '@context':'https://schema.org','@type':'Organization',name:'Vishwvantara Exports Private Limited',url:siteUrl().href,logo:new URL(c.logo,siteUrl()).href,email:c.email,telephone:c.phone,address:{'@type':'PostalAddress',streetAddress:c.address,addressCountry:'IN'},sameAs:[c.instagram,c.youtube,c.facebook],
  }
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <link rel="stylesheet" href="/screens/navigation.css?v=language-menu-2"/>
    <link rel="stylesheet" href="/screens/typography.css?v=heading-weight"/>
    <div style={{display:'contents'}} dangerouslySetInnerHTML={{__html:navigation(section,c.logo)}}/>
    <Script src="/screens/navigation.js?v=languages" strategy="afterInteractive"/>
    <Script src="/screens/language.js?v=language-menu" strategy="afterInteractive"/>
    {isCatalog?<main className="storefront" id="main" tabIndex={-1}><Catalog data={data} category={category} product={product}/></main>:<main className="storefront" id="main" tabIndex={-1} dangerouslySetInnerHTML={{__html:html}}/>}
    {section === 'home' ? <div id="client-home" dangerouslySetInnerHTML={{__html:clientHome.replace('<!-- certifications -->', () => certifications)}}/> : <>
    <footer className="site-foot"><div className="footgrid">
      <div><a className="logo" href="/"><Image src={c.logo} width={250} height={75} alt="Vishwvantara Exports"/></a>
      <p>Indian food exports from Upparagudem, Andhra Pradesh.</p><div className="social">{[['Instagram',c.instagram],['YouTube',c.youtube],['Facebook',c.facebook]].filter(([,url])=>url).map(([label,url])=><a key={label} href={url}>{label}</a>)}</div></div>
      <div><b>Quick Links</b><a href="/">Home</a>{['about','products','brand'].map(key=><a key={key} href={key==='brand'?'/vishvanta':'/'+key}>{labels[key]}</a>)}<a href="/vishvanta#enquiry">Trade Enquiry</a></div>
      <div><b>Our products</b>{data.categories.map(item=><a href={'/products/'+item.slug} key={item.id}>{item.name}</a>)}</div>
      <div><b>Business enquiries</b><a href="/partner">Partner With Us</a><a href="/contact">Contact Us</a><a href={'mailto:'+c.email}>{c.email}</a>{[c.phone,c.phoneAlt].filter(Boolean).map(number=><a key={number} href={'tel:'+tel(number)}>{number}</a>)}</div>
    </div><div className="base">© 2026 Vishwvantara Exports Pvt Ltd. All Rights Reserved. <a href="#main">Back to top ↑</a> <a href="/privacy">Privacy Policy</a><a href="/terms">Terms &amp; Conditions</a></div></footer>
    <a className="whatsapp" href={'https://wa.me/'+c.whatsapp.replace(/\D/g,'')} aria-label="Contact us on WhatsApp"><svg viewBox="0 0 32 32" width="29" aria-hidden><path fill="none" stroke="currentColor" strokeWidth="2" d="M4 28l1.7-6A12 12 0 1 1 10 26.4Z"/><path fill="currentColor" d="M11 9q-4 2-1 7t9 7q4 0 4-4l-4-2-2 2q-4-2-5-5l2-2-2-3Z"/></svg></a>
    </>}
    <PublicControls marks={marks}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}}/>
  </>
}
