import Image from 'next/image'
import { notFound, redirect } from 'next/navigation'
import { EnquiryStatus, type Enquiry } from '@prisma/client'
import { db } from '@/lib/db'
import { requireAdmin, session } from '@/lib/security'
import { settings } from '@/lib/fixtures'
import { enquiryFilter } from '@/lib/enquiry-filter'
import { login, logout, changePassword, saveEntry, deleteEntry, saveContent, upload, updateEnquiry } from '../actions'
import { ImageOrder } from '../image-order'

export const dynamic = 'force-dynamic'
const labels:Record<string,string>={dashboard:'Overview',products:'Products',categories:'Categories',media:'Media library',content:'Website content',certificates:'Certificates',enquiries:'Buyer enquiries',account:'Account'}
const notices:Record<string,string>={
  saved:'Changes saved.',deleted:'Entry deleted.',invalid:'Check the supplied values and try again.',
  duplicate:'This slug or name is already in use. Choose a unique value.',
  'delete-failed':'Could not delete this entry. Move its products to another category first if applicable.',
  storage:'Set CLOUDINARY_URL to enable uploads.',
}
const day=(date:Date)=>new Intl.DateTimeFormat('en-GB',{dateStyle:'medium',timeZone:'Asia/Kolkata'}).format(date)
const btn=(href:string,label:string)=><a className="button" href={href}>{label}</a>
const heading=(title:string,action?:React.ReactNode)=><div className="sectionTop"><h1>{title}</h1>{action}</div>
const field=(name:string,label:string,initial='',options:{required?:boolean,type?:string,long?:boolean,max?:number}={})=><label key={name} className={options.long?'wide':undefined}>{label}{options.long?<textarea name={name} rows={4} defaultValue={initial} maxLength={options.max??3000} required={options.required}/>:<input name={name} type={options.type??'text'} defaultValue={initial} maxLength={options.max??300} required={options.required}/>}</label>
const submit=(text='Save changes')=><button className="button">{text}</button>

function Table({columns,children}:{columns:string[],children:React.ReactNode}) {
  return <div className="table" role="region" aria-label={columns.join(', ')} tabIndex={0}><table><thead><tr>{columns.map(col=><th key={col} scope="col">{col}</th>)}</tr></thead><tbody>{children}</tbody></table></div>
}

function Enquiries({rows}:{rows:Enquiry[]}) {
  return <Table columns={['Buyer','Product','Country','Received','Status']}>
    {rows.length?rows.map(row=><tr key={row.id}><td><a href={'/admin/enquiries/'+row.id}>{row.name} ↗</a><br/><small>{row.company}</small></td><td>{row.product}</td><td>{row.country}</td><td>{day(row.createdAt)}</td><td>{row.status}</td></tr>):<tr><td colSpan={5}>No matching enquiries.</td></tr>}
  </Table>
}

function AssetPicker({name,label,initial,assets,video=false}:{name:string,label:string,initial?:string,assets:{url:string,name:string}[],video?:boolean}) {
  return <label>{label}<select name={name} aria-label={label} required defaultValue={initial??''}><option value="">Choose from media library</option>{assets.filter(asset=>video?/\.mp4$/i.test(asset.url):/\.(png|jpg|jpeg|webp|avif)$/i.test(asset.url)).map(asset=><option key={asset.url} value={asset.url}>{asset.name}</option>)}</select></label>
}

async function Catalog({section,id,confirm}:{section:string,id?:string,confirm:boolean}) {
  const kind=section==='products'?'product':section==='categories'?'category':'certificate'
  const base='/admin/'+section
  if (!id) {
    const rows=kind==='product'?await db.product.findMany({orderBy:{name:'asc'},include:{category:true}}):kind==='category'?await db.category.findMany({orderBy:{name:'asc'}}):await db.certificate.findMany({orderBy:{position:'asc'}})
    return <>{heading(labels[section],btn(base+'/new','+ Add '+kind))}<Table columns={['Image','Name','Status','Action']}>
      {rows.map(row=>{const rowImages='images' in row&&Array.isArray(row.images)?row.images.filter((x):x is string=>typeof x==='string'):[]; const thumb='image' in row?row.image:rowImages[0]; return <tr key={row.id}><td>{thumb&&<img src={thumb} alt="" width={64} height={64}/>}</td><td>{row.name}{'category' in row&&<><br/><small>{row.category.name}</small></>}</td><td>{'visible' in row?(row.visible?'Visible':'Hidden'):'Published'}</td><td><a href={base+'/'+row.id}>Edit ↗</a></td></tr>})}
    </Table></>
  }
  const existing=id!=='new'
  const [assets,categories,item] = await Promise.all([
    db.media.findMany({orderBy:{name:'asc'}}),
    db.category.findMany({orderBy:{name:'asc'}}),
    !existing?null:kind==='product'?db.product.findUnique({where:{id}}):kind==='category'?db.category.findUnique({where:{id}}):db.certificate.findUnique({where:{id}}),
  ])
  if (existing&&!item) notFound()
  if (confirm&&item) return <>{heading('Delete '+item.name)}<p>This removes the entry from the website.</p>
    <div className="actions">{btn(base+'/'+id,'Cancel')}<form action={deleteEntry.bind(null,kind,id)}>{submit('Confirm deletion')}</form></div></>
  const product=item&&'images' in item?item:null
  const category=item&&'slug' in item?item:null
  const certificate=item&&'position' in item?item:null
  return <>{heading((existing?'Edit ':'Add ')+kind,btn(base,'Back'))}
    <form className="editor" action={saveEntry.bind(null,kind,existing?id:'')}>
      {field('name','Name',item?.name,{required:true,max:140})}
      {kind!=='certificate'&&field('slug','Slug',category?.slug,{required:true,max:90})}
      {field('description','Description',item?.description,{long:true})}
      {kind==='product'?<>
        <label>Category<select name="categoryId" required defaultValue={product?.categoryId??''}><option value="">Select a category</option>{categories.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label>
        {field('origin','Origin',product?.origin)}{field('grade','Grade',product?.grade)}{field('packaging','Packaging',product?.packaging)}
        {field('minimum','Minimum order',product?.minimum)}{field('shelfLife','Shelf life',product?.shelfLife)}
        <label className="check"><input type="checkbox" name="featured" defaultChecked={product?.featured}/> Featured</label>
        {field('specs','Additional specifications · one Label: value per line',product?.specs && typeof product.specs==='object' && !Array.isArray(product.specs)?Object.entries(product.specs).map(([key,value])=>key+': '+value).join('\n'):'',{long:true,max:4000})}
        <ImageOrder initial={product&&Array.isArray(product.images)?product.images.filter((x):x is string=>typeof x==='string'):[]} assets={assets.filter(asset=>!asset.url.endsWith('.mp4'))}/>
      </>:<AssetPicker name="image" label="Image" initial={item&&'image' in item?item.image:undefined} assets={assets}/>}
      {kind==='certificate'?field('position','Display order',String(certificate?.position??0),{type:'number'}):<>
        {field('seoTitle','SEO title',category?.seoTitle,{max:120})}{field('seoDescription','SEO description',category?.seoDescription)}
        <label className="check"><input type="checkbox" name="visible" defaultChecked={category?.visible??true}/> Visible</label>
      </>}
      <div className="actions wide">{submit()}{existing&&btn(base+'/'+id+'?confirm=1','Delete entry')}</div>
    </form></>
}

async function Content() {
  const [rows,assets]=await Promise.all([db.setting.findMany(),db.media.findMany({orderBy:{name:'asc'}})])
  const current={...settings,...Object.fromEntries(rows.map(row=>[row.key,row.value]))}
  const groups=[
    ['Homepage',['headline','headlineAccent','heroDescription','logo','hero','heroSecond','heroThird','film','filmPoster','processImage']],
    ['About and brand',['story','brand','brandImage']],
    ['Global markets',['countries']],
    ['Contact and social links',['address','email','phone','phoneAlt','whatsapp','instagram','youtube','facebook']],
    ['Legal',['privacy','terms']],
  ] as const
  const names:Record<string,string>={headlineAccent:'Second headline line',heroDescription:'Hero description',hero:'Primary hero image',heroSecond:'Second hero image',heroThird:'Third hero image',filmPoster:'Film poster',processImage:'Process image',brandImage:'Brand photograph',phoneAlt:'Second phone number',whatsapp:'WhatsApp number',countries:'Markets grouped by region (JSON)'}
  const isAsset=['logo','hero','heroSecond','heroThird','film','filmPoster','processImage','brandImage']
  return <>{heading('Website content')}<form className="editor" action={saveContent}>
    {groups.map(([name,keys],index)=><details className="wide" key={name} open={index===0}><summary>{name}</summary><div className="editor">
      {keys.map(key=>isAsset.includes(key)?<AssetPicker key={key} name={key} label={names[key]??key} initial={current[key]} assets={assets} video={key==='film'}/>:field(key,names[key]??key[0].toUpperCase()+key.slice(1),current[key],{long:['story','brand','countries','privacy','terms','heroDescription','address'].includes(key),max:key==='privacy'||key==='terms'?15000:4000}))}
    </div></details>)}<div className="wide">{submit()}</div>
  </form></>
}

async function Media() {
  const assets=await db.media.findMany({orderBy:{name:'asc'}})
  const configured=Boolean(process.env.CLOUDINARY_URL)
  return <>{heading('Media library')}
    <form className="editor" action={upload}><label>Image or MP4 (up to 8 MB)<input type="file" name="file" accept="image/*,video/mp4" required disabled={!configured}/></label><div className="actions"><button className="button" disabled={!configured}>Upload</button></div>
    {!configured&&<small className="wide">Connect Cloudinary to upload new assets. Seeded media is available now.</small>}</form>
    <div className="library">{assets.map(asset=><figure key={asset.url}>{asset.url.endsWith('.mp4')?<video controls preload="none" src={asset.url}/>:<img loading="lazy" src={asset.url} alt={asset.name}/>}<figcaption>{asset.name}</figcaption></figure>)}</div>
  </>
}

async function Inbox({id,query,status,page}:{id?:string,query:string,status:string,page:number}) {
  if (id) {
    const row=await db.enquiry.findUnique({where:{id}})
    if(!row) notFound()
    const fields=[['Company',row.company],['Email',row.email],['Phone',row.phone],['Country',row.country],['Product',row.product],['Quantity',row.quantity],['Message',row.message],['Received',day(row.createdAt)],['Notification',row.notifiedAt?'Sent':'Pending or unavailable']]
    return <>{heading(row.name,btn('/admin/enquiries','Back'))}<dl>{fields.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value||'—'}</dd></div>)}</dl>
    <form className="editor" action={updateEnquiry.bind(null,id)}><label>Status<select name="status" defaultValue={row.status}>{Object.values(EnquiryStatus).map(value=><option key={value}>{value}</option>)}</select></label><div className="actions">{submit()}</div></form></>
  }
  const rows=await db.enquiry.findMany({where:enquiryFilter(query,status),orderBy:[{createdAt:'desc'},{id:'desc'}],skip:(page-1)*30,take:31})
  const filter=new URLSearchParams({q:query,status})
  return <>{heading('Buyer enquiries',btn('/api/admin/enquiries?'+filter,'Export CSV'))}
    <form className="editor" action="/admin/enquiries"><label>Search<input name="q" maxLength={120} defaultValue={query} placeholder="Buyer, company, country or product"/></label><label>Status<select name="status" defaultValue={status}><option value="">All statuses</option>{Object.values(EnquiryStatus).map(value=><option key={value}>{value}</option>)}</select></label><div>{submit('Apply filters')}</div></form>
    <Enquiries rows={rows.slice(0,30)}/><div className="actions">{page>1&&btn('/admin/enquiries?'+filter+'&page='+(page-1),'Previous')}{rows.length>30&&btn('/admin/enquiries?'+filter+'&page='+(page+1),'Next')}</div>
  </>
}

async function Dashboard() {
  const [products,categories,certificates,enquiries,latest]=await Promise.all([db.product.count(),db.category.count(),db.certificate.count(),db.enquiry.count(),db.enquiry.findMany({take:5,orderBy:{createdAt:'desc'}})])
  return <>{heading('Overview',btn('/admin/products/new','+ Add product'))}
    <div className="stats">{Object.entries({products,categories,certificates,enquiries}).map(([key,count])=><a key={key} href={'/admin/'+key}>{labels[key]}<strong>{count}</strong></a>)}</div>
    <h2>Latest enquiries</h2><Enquiries rows={latest}/><h2>Quick actions</h2>
    <div className="actions">{btn('/admin/content','Edit homepage')}{btn('/admin/media','Browse media')}{btn('/admin/categories/new','Add category')}</div></>
}

type Props={params:Promise<{view?:string[]}>,searchParams:Promise<Record<string,string|string[]|undefined>>}
export default async function AdminPage({params,searchParams}:Props) {
  const [section='dashboard',id,...extra]=(await params).view??[]
  const query=await searchParams
  const result=typeof query.result==='string'?query.result:''
  if(section==='login'&&!id) {
    if(await session()) redirect('/admin')
    return <main className="admin-login"><h1>Admin login</h1>{result==='invalid'&&<p className="status-panel" role="alert">Sign-in failed. Check your email and password or try again later.</p>}
      <form className="editor" action={login}><label className="wide">Email<input name="email" required type="email" autoComplete="username"/></label><label className="wide">Password<input name="password" required type="password" autoComplete="current-password"/></label>{submit('Sign in')}</form><a className="line" href="/">View website ↗</a></main>
  }
  const admin=await requireAdmin()
  if(extra.length||!Object.hasOwn(labels,section)||(id&&!['products','categories','certificates','enquiries'].includes(section))) notFound()
  return <>
    <aside><a className="logo" href="/"><Image src="/images/logo.png" width={210} height={63} alt="Vishwvantara Exports"/></a>
      <nav className="tabs" aria-label="Administration">{Object.entries(labels).map(([key,label])=><a key={key} aria-current={key===section?'page':undefined} href={key==='dashboard'?'/admin':'/admin/'+key}>{label}</a>)}</nav>
      <form action={logout}><button className="line">Log out</button></form>
    </aside>
    <main>
      <div className="sectionTop"><small>VISHWVANTARA / ADMIN</small><small>{admin.email}</small></div>
      {Object.hasOwn(notices,result)&&<p className="status-panel" role="status">{notices[result]}</p>}
      {section==='dashboard'?<Dashboard/>:section==='content'?<Content/>:section==='media'?<Media/>:section==='enquiries'?<Inbox id={id} query={typeof query.q==='string'?query.q.slice(0,120):''} status={typeof query.status==='string'?query.status:''} page={Math.min(10000,Math.max(1,parseInt(String(query.page),10)||1))}/>:section==='account'?<>
        {heading('Account')}
        <form className="editor" action={changePassword}>
          <label className="wide">Current password<input name="current" type="password" autoComplete="current-password" required maxLength={128}/></label>
          <label className="wide">New password<input name="password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required/></label>
          <label className="wide">Confirm password<input name="confirm" type="password" autoComplete="new-password" minLength={12} maxLength={128} required/></label>
          {submit('Change password')}
        </form>
      </>:<Catalog section={section} id={id} confirm={query.confirm==='1'}/>}
    </main>
  </>
}
