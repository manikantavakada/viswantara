import { categoryPhoto } from './catalog'
import type { siteContent } from './content'

const entities: Record<string,string> = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}
export const escape = (text: string) => text.replace(/[&<>"']/g, char=>entities[char])
const pathFor = (target: string) => target==='home'?'/':target.startsWith('category/')?'/products/'+target.slice(9):target.startsWith('partner/')?'/partner?product='+target.slice(8):'/'+target
function imageUrl(url: string, width: number) {
 return escape('/_next/image?url='+encodeURIComponent(url.replaceAll('&amp;','&'))+'&w='+width+'&q=75')
}
type Entry = [string,string,string,string,string,string]

export function renderPublic(data: Awaited<ReturnType<typeof siteContent>>, page: string, selected='', result='') {
 const c = Object.fromEntries(Object.entries(data.content).map(([k,v])=>[k,escape(v)]))
 const countries = Object.values(data.markets).flat().map(escape)
 const regions = Object.fromEntries(Object.entries(data.markets).map(([key,list])=>[escape(key),list.map(escape)]))
 const marks = data.certificates.map(row=>[escape(row.image),escape(row.name),escape(row.description)])
 const products: Entry[] = data.products.map(p=>{const images=Array.isArray(p.images)?p.images.filter((x):x is string=>typeof x==='string'):[]; return [p.slug,escape(p.category.name),escape(p.name),escape(p.description),escape(images[0] ?? p.category.image),p.category.slug]})
 const categories: Entry[] = data.categories.map(c=>[c.slug,escape(c.name),escape(c.name),escape(c.description),escape(c.image),c.slug])
 const flagship = products.find(p=>data.products.find(row=>row.slug===p[0])?.featured) ?? products[0]
 const button = (label='Request a Quote',target='partner') => `<a class="button" href="${pathFor(target)}">${label}</a>`
 const line = (title: string,target: string) => `<a class="line" href="${pathFor(target)}">${title}</a>`
 const picture = (src: string, alt: string, width=640, square=false) => {
  const url = src.startsWith('/') || src.startsWith('https:') ? src : '/images/'+src
  return `<img loading="lazy" decoding="async" src="${imageUrl(url,width)}" ${square?'width="375" height="375"':''} alt="${alt}">`
 }
 const pack = (p: Entry) => picture(p[4], p[2],384,true)
 const label = (title: string) => `<div class="label">${title}</div>`
 const heading = (tag: string,title: string) => label(tag)+`<h2>${title}</h2>`
 const cta = `<section class="cta dark"><div>${label('Trade enquiries')}<h2>Bring Vishvanta <i>to your market.</i></h2><p>Share your product, pack size, volume and destination with our export team.</p>${button('Partner With Us')}</div></section>`
 const promises = [
   ['Responsible Sourcing','M16 29V15M16 21Q2 21 3 7Q16 7 16 21ZM16 15Q16 3 29 3Q29 15 16 15Z'],
   ['Quality Assurance','M16 2L28 7V15Q28 24 16 30Q4 24 4 15V7ZM10 15L14 19L22 11'],
   ['Product Traceability','M3 4H16L30 18L18 30L3 16ZM12 10A2 2 0 1 1 8 10A2 2 0 1 1 12 10'],
   ['Export Excellence','M6 3H19L26 10V29H6ZM19 3V10H26M11 16H21M11 21H18'],
   ['Lasting Partnerships','M3 15L16 11L29 15L25 24M7 24L3 15M8 13V6H24V13M16 6V2M16 11V22M2 27Q6 23 10 27T18 27T26 27L30 27']
 ]
 const ribbon = `<div class="trade-strip">${promises.map(([text,path])=>`<div><svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>${text}</div>`).join('')}</div>`
 const checks = [
   ['Responsible Sourcing','Supplier selection and evaluation'],
   ['Quality Assurance','Product-specific quality standards'],
   ['Testing & Compliance','Applicable regulatory requirements'],
   ['Product Traceability','From sourcing to shipment'],
   ['Export-Ready Packaging','Product protection and presentation']
 ]
 const trust = `<section class="quality-route">
   <div class="panorama">${heading('Our Approach · Quality & Traceability','Quality at Every Step.<br><i>Confidence in Every Shipment.</i>')}
   <p>Our approach to quality covers supplier selection, product specifications, packaging and shipment preparation. We focus on consistency, traceability and the requirements of each market.</p></div>
   <ol>${checks.map(([title,desc],i)=>`<li><small>0${i+1}</small><b>${title}</b>${desc}</li>`).join('')}</ol>
   <div class="credential-row">${line('View registrations','quality')}
   <div class="proof">${marks.map(([src,name],index)=>`<button data-mark="${index}">${picture(src,name+' mark',128,true)}<b>${name}</b></button>`).join('')}</div></div></section>`
 const ports = [['UAE','uae'],['Sri Lanka','sri-lanka'],['Saudi Arabia','saudi'],['China','china'],['Thailand','thailand']]
 const landscapes = `<section class="atlas dark">
   <div class="spread"><div>${heading('Global Markets','Connecting Markets.<br><i>Creating Opportunities.</i>')}</div>
   <div><strong>Building lasting trade relationships across international markets.</strong>
   <p>With our corporate office in India and regional presence in the UAE, we work with importers, distributors, retailers and food businesses. Our focus markets include the UAE, Sri Lanka, Saudi Arabia, China and Thailand.</p></div></div>
   <div class="market-views" aria-label="Our focus markets">${ports.map(([name,file])=>`<figure>${picture('/images/trade/'+file+'.webp','',750)}<figcaption>${name}</figcaption></figure>`).join('')}</div></section>`
 const destinations = landscapes+`<section class="world dark">
   <div class="motion-frame">
     <video muted playsinline loop preload="none" aria-label="Illustrated trade routes from India" poster="/motion/routes.webp" src="/motion/routes.mp4"></video>
   </div>
   <div>${heading('Global markets',`From India to <i>${countries.length} markets.</i>`)}
   <div class="countries">${Object.entries(regions).map(([region,list])=>`<details open><summary>${region}</summary><p>${list.join(' · ')}</p></details>`).join('')}</div>
   ${page==='markets'?button('Partner With Us'):line('Explore global markets','markets')}</div></section>`
 const storyStages = ['Sourcing', 'Quality checks', 'Packing', 'Dispatch']
 const film = `
   <div class="process-film" role="img" aria-label="From sourcing through quality checks, packing and dispatch">
     ${storyStages.map((stage, index) => `<div class="process-scene scene-${index}" aria-hidden="true"><span>0${index + 1} &nbsp; ${stage}</span></div>`).join('')}
   </div>
   `
 const story = `<section class="split story">${film}<div>${heading(page==='about'?'Our Story':'About Vishwvantara','From Indian farms <i>to global markets.</i>')}
   <p>${c.story}</p>
   ${page==='about'?'<p>We founded Vishwvantara to give international buyers a reliable source of authentic Indian food. By working directly with farmers and pairing traditional know-how with modern quality checks, we help bring Indian produce to kitchens around the world.</p>':''}
   ${page==='about'?line('Meet Vishvanta','brand'):line('Our story','about')}</div></section>`
 const process = `<section class="split steps"><div>${heading('Our export process','From inquiry <i>to delivery</i>')}
 ${[['Product inquiry & quotation','Tell us your product, quantity, packaging and destination through our website, email or phone. Our export team provides a quotation with grade, price and shipping terms.'],['Order confirmation & agreement','Once your order is confirmed, we finalise a proforma invoice with the agreed terms. Payment options may include irrevocable confirmed LC at sight, advance TT or other agreed secure trade methods.'],['Sourcing & quality check','Products are sourced from farms, mills or suppliers, with batch quality inspections against agreed export requirements. Third-party inspection by SGS or Intertek can be arranged if required.'],['Packaging & labeling','We arrange packaging and labeling to suit international requirements and your specifications. Private labeling and branding are available for bulk buyers.'],['Documentation & certifications','Depending on the product and shipment, documentation can include the commercial invoice, packing list, bill of lading or airway bill, FSSAI and phytosanitary certificates, certificate of origin, insurance and other required documents.'],['Shipping & logistics','We coordinate shipping with logistics partners. Sea freight (FCL or LCL) and air freight can be arranged according to your shipment needs.'],['Delivery & customer support','We provide shipment documents for destination customs clearance and continue to assist buyers after delivery.']].map(([name,desc],i)=>`<details name="process-stages" ${i?'':'open'}><summary>0${i+1} &nbsp; ${name}</summary><p>${desc}</p></details>`).join('')}</div><div class="journey-film" role="img" aria-label="Illustrated export journey from inquiry to delivery">${[['inquiry','Your inquiry'],['agreement','A shared agreement'],['quality','Careful quality checks'],['packing','Packed for your market'],['documents','Export documentation'],['shipping','Across the ocean'],['delivery','On the road to you']].map(([image,title],i)=>`<div class="journey-frame" style="--frame:${i};--journey-image:url('/images/export-journey/${image}.png')"><div><span>THE EXPORT JOURNEY &nbsp; / &nbsp; 0${i+1}</span><strong>${title}</strong></div></div>`).join('')}</div></section>`
 const slides = [
   [c.hero,'Rice harvest in Andhra Pradesh','Harvest'],
   [c.heroSecond,'Buffalo ghee in a copper bowl','Ghee'],
   [c.heroThird,'Fresh turmeric rhizomes','Turmeric'],
 ]
 const company = `<section class="company story dark">
   <div>${heading('The Company','Indian Roots.<br><i>International Vision.</i>')}
   <p>Vishwvantara Exports Pvt Ltd is an India-based food export company. We source and supply agricultural commodities, food products and consumer goods under our own brand, Vishvanta.</p>
   <p>From whole red chillies and rice to Vishvanta ghee, we build lasting relationships through consistent quality and dependable service.</p>
   ${line('Discover Vishwvantara','about')}</div>${film}
   <svg class="voyage" aria-hidden="true" viewBox="0 0 1200 72" fill="none">
     <path id="passage" d="M0 60 Q185 -28 398 39 T806 36 T1200 48" stroke="currentColor" stroke-dasharray="4 6"/>
     <circle r="5" fill="currentColor"><animateMotion dur="9s" repeatCount="indefinite"><mpath href="#passage"/></animateMotion></circle>
   </svg></section>`
 const divisions = [
   ['chillies','Agricultural Commodities','We source Indian agricultural commodities, including Teja and Sannam red chillies, to meet buyer specifications.','products/chillies'],
   ['rice','Food & Value-Added Products','Our range includes rice and other foods selected for consistent quality across markets.','products/rice'],
   ['ghee','Vishvanta Consumer Products','Our Vishvanta range brings Indian foods, including cow and buffalo ghee, to retail shelves.','brand']
 ]
 const range = `<section class="selection" id="collection">
   <div class="spread"><div>${heading('Our Business Portfolio','Diverse Products.<br><i>Global Possibilities.</i>')}</div><div><p>A growing portfolio of carefully sourced foods and Vishvanta products for international markets.</p>${line('View all products','products')}</div></div>
   <div class="divisions">${divisions.map(([photo,title,desc,path],i)=>`<a href="/${path}">${picture('/images/trade/'+photo+'.webp','',1080)}<small>0${i+1}</small><h3>${title}</h3><p>${desc}</p></a>`).join('')}</div>
   <div role="navigation" class="commodities" aria-label="Product categories">${data.categories.map(row=>`<a href="/products/${row.slug}">${picture(escape(categoryPhoto(row)),"",128)}${escape(row.name)}</a>`).join('')}</div></section>`
 const feature = `<section class="campaign">${picture('/images/trade/tins.webp','Vishvanta cow and buffalo ghee tins',828)}
   <div>${heading('Our Consumer Brand','Vishvanta<sup>™</sup>')}
   <p>Vishvanta™ is the flagship consumer brand of Vishwvantara Exports Pvt Ltd. Our range begins with pure cow and buffalo ghee, bringing the flavours of Indian cooking to households around the world.</p>${button('Explore Vishvanta','brand')}</div></section>`
 const partner = `<section class="invitation dark"><div>${heading('Partner With Us','Let’s Build Lasting<br><i>Global Partnerships.</i>')}
   <p>We welcome importers, distributors, wholesalers, retailers and institutional buyers seeking dependable sourcing, consistent product quality and long-term business opportunities.</p>
   <a class="button" href="#enquiry">Partner With Us</a></div>
   <aside>${label('Trade Partner Support')}${['Reliable Supply Chain','Diverse Product Portfolio','Dedicated Business Support','Mutual Growth'].map(item=>`<div>${item}</div>`).join('')}</aside></section>`
 const brochures = `<section class="downloads"><h2>Brochures</h2>${[['profile','Corporate Profile','company-profile'],['catalogue','Product Catalogue','product-catalogue']].map(([cover,title,file])=>`<a download href="/${file}.pdf">${picture('/images/trade/'+cover+'.webp','',256)}<span>${title}<small>Download PDF ↓</small></span></a>`).join('')}</section>`
 const home = () => `<section class="harvest">
   <div class="harvest-copy">
     <div class="origin">Indian food exports · Andhra Pradesh</div>
     <h1><span>${c.headline}</span><i>${c.headlineAccent}</i></h1>
     <p>${c.heroDescription}</p>
     <div class="export-glance" aria-label="Export products and markets">
       <div><span>What we export</span><strong>Rice · Ghee · Spices · Pulses · Onions</strong></div>
       <div><span>Markets we serve</span><strong>Middle East · Asia · Africa · Europe · North America</strong><a href="/markets">Explore destinations</a></div>
     </div>
     <div class="actions">${button()}${line('Explore Products','products')}</div>
   </div>
   <div class="album" role="group" aria-label="From the farms">
     <div class="sun-art" aria-hidden="true"></div>
     <div class="prints">${slides.map(([src,alt],index)=>`
       <div class="print" data-rank="${index}" aria-hidden="${index!==0}">
         <img src="${imageUrl(src,index?828:1200)}" alt="${alt}" ${index?'decoding="async"':'fetchpriority="high"'}>
       </div>`).join('')}</div>
     <div class="photo-select">${slides.map(([,alt,name],index)=>`
       <button aria-label="Show ${alt}" aria-pressed="${index===0}">${name}</button>`).join('')}</div>
   </div>
 </section>${ribbon}${company}${range}${feature}${trust}${destinations}${process}${partner}${enquiry(undefined)}${brochures}`
 const visual:Record<string,[string,string]> = {
   about:['/images/trade/roots.webp','A seedling in sunlit soil'],
   quality:['/images/trade/supply.webp','Illustration of a food supply warehouse beside fields'],
   privacy:['/images/harvest.webp','Sunlit rice panicles'],
   terms:[c.hero,'Rice fields'],
 }
 const intro = (tag:string,title:string,text:string) => `<section class="intro editorial"><div>${label(tag)}<h1>${title}</h1><p>${text}</p></div>${visual[page]?picture(...visual[page],1200):''}</section>`

 const about = () => intro('About us','Rooted in <i>Andhra Pradesh.</i>',
   '<strong>Vishwvantara Exports Private Limited</strong> connects Indian growers with importers, distributors and retailers worldwide. Under our <strong>Vishvanta</strong> brand, we export rice, spices, pulses and ghee. We manage sourcing, processing, quality checks and export packaging so buyers can count on consistent products from shipment to shipment.')+story+`
   <section class="about-values" aria-label="Mission, vision and why choose us">
     <article>
       ${picture('/images/about-values/mission.jpg','',828)}
       <div><h2>Our Mission</h2><p>Maintain quality from farm to shipment and earn buyers’ trust through consistent products and dependable service.</p></div>
     </article>
     <article>
       ${picture('/images/about-values/vision.jpg','',640)}
       <div><h2>Our Vision</h2><p>Grow as a reliable global exporter of authentic Indian food, known for quality, integrity and consistency.</p></div>
     </article>
     <article class="dark">
       <div><h2>Why Choose Us</h2><p>We coordinate the details that matter to buyers, from product grading and quality checks to packaging, export documentation and shipment.</p>
       ${line('Explore quality and traceability','quality')}</div>
     </article>
   </section>`+cta
 const brand = () => `<section class="split brand-feature"><div>${label('Our brand')}<h1>Vishvanta</h1><p>${c.brand}</p>${flagship?line('Explore '+flagship[1],'product/'+flagship[0]):line('Explore products','products')}</div>${picture(c.brandImage,'Golden ghee and a spoon in a copper bowl',1200)}</section><section class="split pack"><div>${flagship?pack(flagship):picture(c.brandImage,"Vishvanta brand imagery")}</div><div>${heading('Vishvanta Buffalo Ghee','A taste of <i>tradition.</i>')}<p>${flagship?.[3]??""}</p>${button('Request a Quote',flagship?'partner/'+flagship[0]:'partner')}</div></section>`+cta
 const quality = () => intro('Quality & traceability','Care at <i>every step.</i>','From sourcing to dispatch, we check product quality, packing and documentation against agreed requirements. Contact us for the records relevant to your order.')+`<section class="range"><h2>Registrations <i>& compliance</i></h2><div class="marks">${marks.map(([src,name,desc],i)=>`<button data-mark="${i}">${picture(src,desc+' mark',256,true)}<b>${name}</b></button>`).join('')}</div></section>`+process+cta
 const markets = () => destinations.replace('<h2>', '<h1>').replace('</h2>', '</h1>')+process+cta
 const enquiry = (product: Entry | undefined, contact=false) => `<section id="enquiry" class="split enquiry">${page==='home'?`<div>${heading('Contact & Business Enquiries','Let’s Discuss Your <i>Business Requirements.</i>')}
 <p>Whether you want to source products, explore distribution opportunities or discuss a partnership, our team is ready to assist you.</p>
 <address><b>Corporate Office (India)</b>Vishwvantara Exports Pvt Ltd<br>${c.address}<br><a href="tel:+919160555946">+91-9160555946</a><br><a href="mailto:enquiry@vishwvantara.com">enquiry@vishwvantara.com</a></address>
 <address><b>Regional Office (GCC)</b>Vishvanta Agri Foods LLC<br>Flat No. 304, Al Nahda, Dubai, United Arab Emirates<br><a href="tel:+971555979546">+971-555979546</a><br><a href="mailto:enquiry@vishvanta.com">enquiry@vishvanta.com</a></address></div>`:`<div>${label(contact?'Contact us':'Partner with us')}<h1>${contact?'Get in <i>touch.</i>':'Request a <i>quote.</i>'}</h1>
 <p>${contact?'Vishwvantara Exports Pvt Ltd<br>'+c.address:'We work with importers, distributors, retailers and food producers. Tell us what you need, how much and where it’s going so we can discuss packing and pricing.'}</p>
 <a href="mailto:${c.email}">${c.email}</a><br><a href="tel:${c.phone.replace(/[^+\d]/g,'')}">${c.phone}</a> · <a href="tel:${c.phoneAlt.replace(/[^+\d]/g,'')}">${c.phoneAlt}</a>
 ${contact?`<iframe class="map" title="Office location in Upparagudem" loading="lazy" referrerpolicy="no-referrer" src="https://maps.google.com/maps?q=${encodeURIComponent(data.content.address)}&amp;output=embed"></iframe>`:picture('/images/trade/partners.webp','Trading partners meeting',1080)}</div>`}
 <form action="/api/enquiries" method="post">
 <h2 class="wide">Business enquiry</h2><small class="wide">* Required fields</small>
 <input type="hidden" name="returnTo" value="${contact?'contact':'partner'}">
 <label class="trap" aria-hidden="true">Leave blank<input name="website" tabindex="-1" autocomplete="off"></label>
 ${result==='received'?'<div class="status-panel wide" role="status"><strong>Thank you for your enquiry.</strong><p>Our export team has received your details.</p></div>':''}
 ${result==='invalid'||result==='limited'?'<div class="status-panel wide" role="alert">'+(result==='limited'?'Too many submissions. Please try again later or email our team.':'Check your contact details, including the country code, and submit again.')+'</div>':''}
 ${['Full name','Company name','Email address','Phone with country code','Country / region'].map((name,i)=>`<label>${name} *<input required maxlength="${[120,160,254,25,100][i]}" ${i===3?'pattern="\\+[0-9 \\(\\)\\-]{7,24}" placeholder="+91 0000000000"':''} name="${['name','company','email','phone','country'][i]}" type="${['text','text','email','tel','text'][i]}" autocomplete="${['name','organization','email','tel','country-name'][i]}"></label>`).join('')}
 <label data-extra hidden>WhatsApp number<input type="tel" name="WhatsApp" maxlength="30"></label>
 <label data-extra hidden>Business type *<select name="Business type"><option value="">Select</option>${['Importer','Distributor','Wholesaler','Retailer','Foodservice','Other'].map(v=>`<option>${v}</option>`).join('')}</select></label>
 <label>Product of interest<select name="product"><option value="">General enquiry</option>${categories.map(category=>`<optgroup label="${category[1]}">${products.filter(p=>p[5]===category[0]).map(p=>`<option value="${p[0]}" ${product===p?'selected':''}>${p[2]}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <label>Estimated quantity *<input name="quantity" maxlength="250" required placeholder="Include units and pack size"></label>
 <label data-extra hidden>Delivery destination<input name="Delivery destination" maxlength="160"></label>
 <label data-extra hidden class="wide">Enquiry type<select name="Enquiry type"><option value="">Select</option>${['Product Enquiry','Request for Quotation','Sample Request','Import & Export Enquiry','Distribution Partnership','Supplier Registration','Business Collaboration','Other Enquiries'].map(v=>`<option>${v}</option>`).join('')}</select></label>
 <label class="wide">Enquiry details<textarea name="message" maxlength="1800" rows="4"></textarea></label>
 <button class="button">Send enquiry</button><small><a href="/privacy">Privacy Policy</a></small></form></section>`
 const views: Record<string,()=>string> = {
  home,about,brand,quality,markets,
  partner:()=>enquiry(products.find(p=>p[0]===selected)),
  contact:()=>enquiry(undefined,true),
  privacy:()=>intro('Draft · pending review','Privacy <i>Policy</i>',c.privacy),
  terms:()=>intro('Draft · pending review','Terms &amp; <i>Conditions</i>',c.terms),
 }
 const html = views[page]?.()??''
 return {html, marks}
}
