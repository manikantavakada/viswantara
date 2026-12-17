const productRows = [
 ['ghee.png','Vishvanta Buffalo Ghee','Ghee'],['rice.png','Vishvanta Basmati Rice','Rice'],
 ['turmeric.png','Vishvanta Turmeric','Turmeric'],['gram.png','Vishvanta White Urad Dal','Black Gram'],
 ['onion.jpg','Red Onion','Onion'],['chillies.png','Vishvanta Dry Red Chilli','Dry Chillies']
]
const documents = [['msme.png','MSME'],['iec.png','IEC (DGFT)'],['incorporation.png','Incorporation'],['fssai.jpg','FSSAI'],['apeda.jpg','APEDA']]
const link = (url,name)=>`<a class="button" href="#${url}">${name}</a>`
const disabled = name=>`<button class="button" disabled>${name}</button>`
const title = (name,action='')=>`<div class="sectionTop"><h1>${name}</h1>${action}</div>`
const field = (name,value='',long=false)=>`<label ${long?'class="wide"':''}>${name}${long?`<textarea rows="4">${value}</textarea>`:`<input value="${value}">`}</label>`
const table = (cols,rows)=>`<div class="table"><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`
const empty = '<tr><td colspan="5">No live enquiries in this preview.</td></tr>'
const enquiries = table(['Buyer','Product','Country','Received','Status'],empty)
const dashboard = title('Overview',link('new-product','+ Add product'))+`<div class="stats">${[['Products','6'],['Categories','6'],['Certificates','5'],['Enquiries','—']].map(([name,num])=>`<a href="#${name.toLowerCase()}">${name}<strong>${num}</strong></a>`).join('')}</div><h2>Latest enquiries</h2>`+enquiries+'<h2>Quick actions</h2><div class="actions">'+link('content','Edit homepage')+link('media','Browse media')+link('new-category','Add category')+'</div>'
const list = kind=>{
 const cert=kind==='certificate', cat=kind==='category'
 return title(cert?'Certificates':cat?'Categories':'Products',link('new-'+kind,'+ Add '+kind))+table(['Image','Name',''],(cert?documents:productRows).map(([src,name,category],i)=>`<tr><td><img src="public/images/${cert?'certificates':'products'}/${src}" alt="${name}"></td><td>${cat?category:name}</td><td><a href="#${kind}/${i}">Edit ↗</a></td></tr>`).join(''))
}
function editor(kind,row){
 const cert=kind==='certificate', isProduct=kind==='product'
 const item=(cert?documents:productRows)[row]
 return title((item?'Edit ':'Add ')+kind)+`<div class="editor">${field('Name',item?.[kind==='category'?2:1])}
 ${cert?'':field('Slug')}${field('Description','',true)}
 ${isProduct?`<label>Category<select>${productRows.map(p=>`<option ${p===item?'selected':''}>${p[2]}</option>`).join('')}</select></label>`+['Origin','Grade','Packaging','Minimum order','Shelf life'].map(n=>field(n)).join(''):''}
 <div class="wide assets">${item?`<img src="public/images/${cert?'certificates':'products'}/${item[0]}" alt="${item[1]}">`:''}${disabled(isProduct?'Add images':'Choose image')}</div>
 ${cert?'':field('SEO title')+field('SEO description')+'<label class="check"><input type="checkbox" checked> Visible</label>'}
 ${isProduct?'<label class="check"><input type="checkbox"> Featured</label>':''}
 <div class="wide actions">${disabled('Save changes')}${item?disabled('Delete'):''}</div></div>`
}
const content = title('Website content')+[
 ['Homepage',['Headline','Subheading','Hero image and film']],
 ['About & brand',['Company story','Brand story']],
 ['Global markets',['Countries served']],
 ['Contact',['Office address','Email','Phone numbers','WhatsApp number','Instagram','YouTube','Facebook']],
 ['Legal',['Privacy Policy','Terms & Conditions']]
].map(([group,fields],i)=>`<details ${i?'':'open'}><summary>${group}</summary><div class="editor">${fields.map(f=>f==='Hero image and film'?link('media',f):field(f,f==='Headline'?'From our roots to your world.':'',true)).join('')}${disabled('Save changes')}</div></details>`).join('')
const media = title('Media library',disabled('Upload'))+`<div class="library">${['field.jpg','logo.png','about.png','banner.png',...productRows.map(p=>'products/'+p[0]),...documents.map(p=>'certificates/'+p[0]),...['a.png','b.jpg','c.webp','d.png','e.jpg','f.jpg'].map(p=>'story/'+p)].map(path=>`<figure><img src="public/images/${path}" alt="${path.split('/').pop().split('.')[0]}"><figcaption>${path}</figcaption></figure>`).join('')}<figure><video controls preload="none" poster="public/images/field.jpg" src="public/images/film.mp4"></video><figcaption>film.mp4</figcaption></figure></div>`
const inbox=title('Buyer enquiries',disabled('Export CSV'))+`<div class="actions"><input disabled aria-label="Search enquiries" placeholder="Search buyers or products"><select disabled aria-label="Status"><option>All statuses</option><option>New</option><option>Contacted</option><option>Closed</option></select></div>`+enquiries+`<details><summary>Enquiry detail preview</summary><p>Buyer · Company · Email · Phone · Country</p><p>Product · Quantity · Message</p><label>Status<select disabled><option>New</option><option>Contacted</option><option>Closed</option></select></label></details>`
const account = login=>title(login?'Admin login':'Account')+`<div class="editor">${(login?['Email','Password']:['Current password','New password','Confirm password']).map(n=>`<label class="wide">${n}<input disabled type="${n==='Email'?'email':'password'}"></label>`).join('')}${disabled(login?'Sign in':'Change password')}${login?'':disabled('Log out')}</div>`
function render(){
 const [view,row]=location.hash.slice(1).split('/')
 const pages={dashboard,products:list('product'),categories:list('category'),certificates:list('certificate'),media,content,enquiries:inbox,account:account(false),login:account(true)}
 const kind=view.replace(/^new-/,'')
 document.querySelector('#screen').innerHTML=['product','category','certificate'].includes(kind)?editor(kind,/^[0-5]$/.test(row)?row:undefined):Object.hasOwn(pages,view)?pages[view]:dashboard
 document.querySelectorAll('.tabs a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+(view||'dashboard')))
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)
render()
