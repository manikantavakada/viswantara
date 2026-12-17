// Static presentation fixtures. No requests, persistence or account actions.
const root = 'public/images/'
const products = [
 ['ghee','Ghee','Vishvanta Buffalo Ghee','Golden buffalo ghee with a rich aroma for traditional sweets, rice and everyday cooking.'],
 ['rice','Rice','Vishvanta Basmati Rice','Fragrant long grains for biryani, pulao and other rice dishes.'],
 ['turmeric','Turmeric','Vishvanta Turmeric','An earthy spice with a deep golden colour, used in curries, pickles and spice blends.'],
 ['gram','Black Gram','Vishvanta White Urad Dal','Whole, skinned black gram for smooth dosa and idli batters.'],
 ['onion','Onion','Red Onion','Red onions with papery skins and firm layers for fresh and cooked dishes.'],
 ['chillies','Dry Chillies','Vishvanta Dry Red Chilli','Whole dried red chillies for tempering, sauces and ground spice blends.']
]
const marks = [['msme.png','MSME','Micro, Small & Medium Enterprises'],['iec.png','IEC (DGFT)','Importer Exporter Code'],['fssai.jpg','FSSAI','Food Safety and Standards Authority of India'],['apeda.jpg','APEDA','Agricultural and Processed Food Products Export Development Authority'],['incorporation.png','Companies Act','Certificate of Incorporation']]
const regions = {
 'Middle East':['UAE','Qatar','Kuwait','Turkey'],
 'Asia':['Nepal','Maldives','Vietnam','Malaysia','Thailand','Sri Lanka'],
 'Africa':['Senegal','South Africa'],
 'Europe':['UK','France'],
 'North America':['USA']
}
const countries = Object.values(regions).flat()
const nav = {home:'Home',about:'About Us',products:'Products',brand:'Vishvanta',quality:'Quality',markets:'Global Markets',contact:'Contact'}
const main = document.querySelector('main')
const menu = document.querySelector('.menu')
const modal = document.querySelector('dialog')
const button = (label='Request a Quote',target='partner') => `<a class="button" href="#${target}">${label} <span>↗</span></a>`
const line = (title,target) => `<a class="line" href="#${target}">${title} <span>→</span></a>`
const picture = (src,alt) => `<img loading="lazy" src="${root+src}" alt="${alt}">`
const pack = ([id,,name]) => picture('products/'+id+(id==='onion'?'.jpg':'.png'),name)
const label = title => `<div class="label">${title}</div>`
const heading = (tag,title) => label(tag)+`<h2>${title}</h2>`
const cta = `<section class="cta dark"><h2>Bring Vishvanta <i>to your market.</i></h2>${button('Partner With Us')}</section>`
const catalog = (items=products) => items.map(p=>`<a class="item" href="#category/${p[0]}">${pack(p)}<strong>${p[1]}</strong></a>`).join('')
const trust = `<a href="#quality" class="trust"><div class="assurance">
<svg width="39" height="44" viewBox="0 0 40 44" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20 2Q12 7 4 8v12q0 13 16 21 16-8 16-21V8Q27 7 20 2Z"/><path d="m12 21 6 6 11-13"/></svg>
<div><strong>Quality assured</strong><small>Strict export compliance</small></div></div>
${marks.map(([src,name])=>`<div>${picture('certificates/'+src,name+' mark')}<b>${name}</b></div>`).join('')}</a>`
const ticker = `<section class="split dark"><video muted playsinline controls loop preload="none" poster="public/motion/routes.webp" src="public/motion/routes.mp4" aria-label="Illustrated trade routes"></video><div><h2>Global <i>markets</i></h2><p>${countries.join(' · ')}</p>${line('Our markets','markets')}</div></section>`
const story = `<section class="split story"><div class="photo">
<video muted playsinline loop preload="none" poster="public/motion/grains.webp" aria-label="Falling rice grains" src="public/motion/grains.mp4"></video>
<button class="play">▷ &nbsp; Play film</button></div>
<div>${heading('About Vishwvantara','Connecting the <i>Universe Globally</i>')}
<p>Our home is Upparagudem, a village in Andhra Pradesh. Through Vishvanta, we connect Indian farmers with importers, retailers and distributors across 15 markets.</p>${line('Our story','about')}</div></section>`
const process = `<section class="split steps"><div>${heading('Our process','From farm <i>to port</i>')}
${[['Sourcing','We source crops from Indian growers to match your requirements.'],['Quality checks','We review the agreed specifications and destination requirements.'],['Packing','We confirm pack sizes and labelling with your team.'],['Dispatch','We coordinate documentation and dispatch for your destination.']].map(([name,desc],i)=>`<details ${i?'':'open'}><summary>0${i+1} &nbsp; ${name}</summary><p>${desc}</p></details>`).join('')}</div>${picture('story/f.jpg','Fresh turmeric rhizomes lifted from the soil')}</section>`
const slides = [['harvest.webp','Sunlit rice panicles'],['story/b.jpg','Buffalo ghee in a copper bowl'],['story/f.jpg','Freshly harvested turmeric']]
const home = () => `<section class="hero dark">
<img class="landscape" fetchpriority="high" src="${root+slides[0][0]}" alt="${slides[0][1]}">
<div class="copy">${label('Andhra Pradesh, India')}
<h1><span>From our roots</span><span><i>to your world.</i></span></h1>
<p>Vishwvantara Exports supplies Vishvanta ghee, rice, turmeric, black gram, onions and dry chillies to 15 markets including the UAE, UK and USA.</p>
<div class="actions">${button()}${line('Explore Products','products')}</div></div>
<div class="controls"><span aria-live="polite">01</span><div class="progress"></div>03
<button aria-label="Previous photograph">←</button><button aria-label="Next photograph">→</button></div></section>
${trust}<section class="range"><div class="sectionTop"><h2>Our <i>products</i></h2>${line('View all products','products')}</div><div class="strip">${catalog()}</div></section>${ticker+story+process+cta}`
const intro = (tag,title,text) => `<section class="intro">${label(tag)}<h1>${title}</h1><p>${text}</p></section>`
const about = () => intro('About us','Rooted in <i>Andhra Pradesh.</i>','Vishwvantara Exports Private Limited brings the flavours of our region to kitchens around the world.')+story+`<section class="intro dark">${heading('What guides us','Integrity, quality <i>and lasting trust.</i>')}<p>Long-term relationships start with clear commitments. We agree on specifications with buyers, check quality before dispatch and keep our partners informed.</p></section>`+cta
const brand = () => `<section class="split"><div>${label('Our brand')}<h1>Vishvanta</h1><p>Our name on a pack is a promise to preserve the taste of home. It starts with Vishvanta Buffalo Ghee.</p>${line('Explore buffalo ghee','product/ghee')}</div>${picture('story/b.jpg','Golden ghee and a spoon in a copper bowl')}</section><section class="split pack"><div>${pack(products[0])}</div><div>${heading('Vishvanta Buffalo Ghee','No adulteration, <i>only tradition.</i>')}<p>${products[0][3]}</p>${button('Request a Quote','partner/ghee')}</div></section>`+cta
const quality = () => intro('Quality & traceability','Care at <i>every step.</i>','From sourcing to dispatch, we check product quality, packing and documentation against agreed requirements. Contact us for the records relevant to your order.')+`<section class="range"><h2>Registrations <i>& compliance</i></h2><div class="marks">${marks.map(([src,name,desc],i)=>`<button data-mark="${i}">${picture('certificates/'+src,desc+' mark')}<b>${name} ↗</b></button>`).join('')}</div></section>`+process+cta
const markets = () => intro('Global markets','15 destinations. <i>One origin.</i>','Our export network connects Indian agriculture with buyers across Asia, Africa, Europe, the Middle East and North America.')+ticker+`<section class="range">${Object.entries(regions).map(([region,list])=>`<details open><summary>${region}</summary><p>${list.join(' · ')}</p></details>`).join('')}</section>`+process+cta
const collection = () => intro('Vishvanta collection','Our <i>products</i>','Explore the range and ask our export team about grades, pack sizes and availability.')+`<section class="range"><div class="grid">${catalog()}</div></section>`+cta
const category = p => `<section class="split pack"><div>${pack(p)}</div><div>${line('All products','products')}<h1>${p[1]}</h1><h3>${p[2]}</h3><p>${p[3]}</p>${button('View product','product/'+p[0])}</div></section>`+cta
const detail = p => `<section class="split pack"><div>${pack(p)}</div><div>${line(p[1],'category/'+p[0])}<h1>${p[2]}</h1><p>${p[3]}</p><dl>${['Origin','Grade','Packaging','Minimum order','Shelf life'].map((key,i)=>`<div><dt>${key}</dt><dd>${i?'To be confirmed':'India'}</dd></div>`).join('')}</dl>${button('Request a Quote','partner/'+p[0])}</div></section>`
const address = '4-188, Upparagudem, Pedagonnuru, Mudinepalli Mandalam, Eluru District, Andhra Pradesh, India, 521329'
const enquiry = (product,contact=false) => `<section class="split enquiry"><div>${label(contact?'Contact us':'Partner with us')}<h1>${contact?'Get in <i>touch.</i>':'Request a <i>quote.</i>'}</h1>
<p>${contact?'Vishwvantara Exports Pvt Ltd<br>'+address:'We work with importers, distributors, retailers and food producers. Tell us what you need, how much and where it’s going so we can discuss packing and pricing.'}</p>
<a href="mailto:mail@vishwvantara.com">mail@vishwvantara.com</a><br><a href="tel:+919160555946">+91 9160555946</a> · <a href="tel:+919160955546">+91 9160955546</a>
${contact?`<p><a class="line" href="https://maps.google.com/?q=${encodeURIComponent(address)}">Open in Google Maps ↗</a></p>`:picture('story/b.jpg','Ghee served in a copper bowl')}</div>
<form onsubmit="return false">${['Full name','Company','Email','Phone with country code','Country'].map((name,i)=>`<label>${name}<input type="${['text','text','email','tel','text'][i]}" autocomplete="${['name','organization','email','tel','country-name'][i]}"></label>`).join('')}
<label>Product of interest<select><option>Select a product</option>${products.map(p=>`<option ${product===p?'selected':''}>${p[2]}</option>`).join('')}</select></label>
<label class="wide">Quantity or requirement<input placeholder="Include units and pack size"></label>
<label class="wide">Message<textarea rows="4"></textarea></label>
<button type="button" class="button" disabled>Send enquiry ↗</button><small>Preview only. Please use email to enquire.</small></form></section>`
const pages = {home,about,products:collection,brand,quality,markets,partner:enquiry,contact:()=>enquiry(null,true),
 privacy:()=>intro('Draft · pending review','Privacy <i>Policy</i>','We use the contact and order details you provide to respond to your enquiry. For questions about your information or to request corrections, email mail@vishwvantara.com.'),
 terms:()=>intro('Draft · pending review','Terms & <i>Conditions</i>','Products and images are illustrative. Please confirm prices, quantities, specifications, delivery dates and export terms with our team in writing before placing an order.'),
 missing:()=>intro('404','Page <i>not found.</i>',line('Return home','home'))}
function showPreview(){
 const [key,id] = location.hash.slice(1).split('/')
 if(key==='main'&&main.children.length){main.focus();return}
 const page = key||'home'
 const product = products.find(p=>p[0]===id)
 menu.setAttribute('aria-expanded','false')
 document.querySelector('nav').innerHTML=Object.entries(nav).map(([target,name])=>`<a href="#${target}" ${target===page?'aria-current="page"':''}>${name}</a>`).join('')
 main.innerHTML = product && page==='category'?category(product): product && page==='product'?detail(product):Object.hasOwn(pages,page)?pages[page](product):pages.missing()
 window.scrollTo(0,0)
 let n=0
 main.querySelectorAll('.controls button').forEach((btn,i)=>btn.onclick=()=>{
   n=(n+(i?1:-1)+slides.length)%slides.length
   const img=main.querySelector('.landscape').cloneNode()
   img.src=root+slides[n][0]
   img.alt=slides[n][1]
   main.querySelector('.landscape').replaceWith(img)
   main.querySelector('.controls span').textContent='0'+(n+1)
   main.querySelector('.progress').style.setProperty('--position',(n+1)*100/slides.length+'%')
 })
 main.querySelectorAll('[data-mark]').forEach(btn=>btn.onclick=()=>{
   const [src,name,desc]=marks[btn.dataset.mark]
   modal.querySelector('div').innerHTML=picture('certificates/'+src,name+' mark')+`<h3>${name}</h3><p>${desc}</p>`+line('Request documentation','contact')
   modal.showModal()
 })
 const play=main.querySelector('.play')
 if(play) play.onclick=()=>{
   const film=main.querySelector('video')
   if(film.paused) film.play().catch(()=>play.textContent='Film unavailable')
   else film.pause()
   play.textContent=film.paused?'▷  Play film':'Ⅱ  Pause film'
 }

}
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.setAttribute('aria-expanded','false')})
document.addEventListener('click',e=>{if(e.target.closest('a'))menu.setAttribute('aria-expanded','false')})
window.addEventListener('hashchange',()=>{modal.close();showPreview();main.focus({preventScroll:true})})
showPreview()
document.querySelector('.skip').onclick=event=>{
 event.preventDefault()
 main.focus()
 window.scrollTo(0,0)
}
