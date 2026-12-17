'use server'

import { redirect } from 'next/navigation'
import { Prisma } from '@prisma/client'
import { z } from 'zod'
import { v2 as cloudinary } from 'cloudinary'
import sharp from 'sharp'
import { db } from '@/lib/db'
import { allowed, endSession, fingerprint, requireAdmin, startSession } from '@/lib/security'
import { passwordHash, passwordMatches } from '@/lib/password'
import { settings } from '@/lib/fixtures'

const value = (form:FormData,key:string,max=300) => z.string().trim().max(max).parse(form.get(key)??'')
const required = (form:FormData,key:string,max=300) => z.string().min(1).parse(value(form,key,max))
const safeSlug = (form:FormData) => z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).parse(required(form,'slug',90))
const status = z.enum(['NEW','CONTACTED','CLOSED'])

export async function login(form:FormData) {
  const email = z.email().max(254).safeParse(String(form.get('email')??'').trim().toLowerCase())
  const password = z.string().min(1).max(128).safeParse(form.get('password'))
  const ip = await fingerprint()
  if (!email.success || !password.success ||
      !await allowed('login-ip:'+ip,ip==='shared'?100:30,900) ||
      !await allowed('login-account:'+email.data,8,900)) redirect('/admin/login?result=invalid')
  const admin = await db.admin.findUnique({where:{email:email.data}})
  if (!await passwordMatches(password.data,admin?.passwordHash) || !admin) redirect('/admin/login?result=invalid')
  await endSession()
  await startSession(admin.id)
  redirect('/admin')
}

export async function logout() {
  await endSession()
  redirect('/admin/login')
}

export async function changePassword(form:FormData) {
  const admin = await requireAdmin()
  const current = String(form.get('current')??'')
  const password = String(form.get('password')??'')
  if (current.length>128 || password.length<12 || password.length>128 || password!==form.get('confirm') ||
      !await allowed('change-password:'+admin.id,8,900) || !await passwordMatches(current,admin.passwordHash)) redirect('/admin/account?result=invalid')
  await db.$transaction([
    db.admin.update({where:{id:admin.id},data:{passwordHash:await passwordHash(password)}}),
    db.session.deleteMany({where:{adminId:admin.id}}),
  ])
  await startSession(admin.id)
  redirect('/admin/account?result=saved')
}

async function media(value:string,video=false) {
  const asset = await db.media.findUnique({where:{url:value}})
  if (!asset || (video?!/\.mp4$/i.test(asset.url):!/\.(png|jpg|jpeg|webp|avif)$/i.test(asset.url))) throw new Error('Select an available media file.')
  return asset.url
}

export async function saveEntry(kind:'product'|'category'|'certificate',id:string,form:FormData) {
  await requireAdmin()
  const section = '/admin/'+({product:'products',category:'categories',certificate:'certificates'}[kind])
  let error = ''
  try {
    const common = {name:required(form,'name',140),description:value(form,'description',3000)}
    if (kind==='certificate') {
      const data = {...common,image:await media(required(form,'image',1000)),position:z.coerce.number().int().min(0).max(999).parse(form.get('position'))}
      if(id) await db.certificate.update({where:{id},data})
      else await db.certificate.create({data})
    } else {
      const details = {...common,slug:safeSlug(form),visible:form.get('visible')==='on',seoTitle:value(form,'seoTitle',120),seoDescription:value(form,'seoDescription',300)}
      if (kind==='category') {
        const data = {...details,image:await media(required(form,'image',1000))}
        if(id) await db.category.update({where:{id},data})
        else await db.category.create({data})
      } else {
        const links = z.array(z.string().max(1000)).min(1).max(12).parse(form.getAll('images'))
        const images = await Promise.all([...new Set(links)].map(url=>media(url)))
        const specLines = value(form,'specs',4000).split(/\r?\n/).map(line=>line.trim()).filter(Boolean)
        const specs = Object.fromEntries(specLines.map(line=>{
          const split=line.indexOf(':')
          if(split<1) throw new Error('Use one label and value per line.')
          return [z.string().trim().min(1).max(80).parse(line.slice(0,split)),z.string().trim().min(1).max(500).parse(line.slice(split+1))]
        }))
        const data = {...details,images,specs,categoryId:required(form,'categoryId',40),origin:value(form,'origin'),grade:value(form,'grade'),packaging:value(form,'packaging'),minimum:value(form,'minimum'),shelfLife:value(form,'shelfLife'),featured:form.get('featured')==='on'}
        if(id) await db.product.update({where:{id},data})
        else await db.product.create({data})
      }
    }
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code==='P2002') error='duplicate'
    else error='invalid'
  }
  if (error) redirect(section+'/'+(id||'new')+'?result='+error)
  redirect(section+'?result=saved')
}

export async function deleteEntry(kind:'product'|'category'|'certificate',id:string) {
  await requireAdmin()
  const section = '/admin/'+({product:'products',category:'categories',certificate:'certificates'}[kind])
  let failed = false
  try {
    if (kind==='product') await db.product.delete({where:{id}})
    if (kind==='category') await db.category.delete({where:{id}})
    if (kind==='certificate') await db.certificate.delete({where:{id}})
  } catch { failed = true }
  redirect(section+'?result='+(failed?'delete-failed':'deleted'))
}

export async function saveContent(form:FormData) {
  await requireAdmin()
  let invalid = false
  try {
    const fields = await Promise.all(Object.keys(settings).map(async key=>{
      let text = value(form,key, key==='privacy'||key==='terms'?15000:4000)
      if (['hero','heroSecond','heroThird','filmPoster','logo','processImage','brandImage','film'].includes(key)) text=await media(text,key==='film')
      if (key==='email') text=z.email().parse(text)
      if (['phone','phoneAlt','whatsapp'].includes(key) && (text || key!=='phoneAlt')) text=z.string().regex(/^\+[0-9 -]{7,23}$/).parse(text)
      if (['instagram','youtube','facebook'].includes(key) && text) text=z.url({protocol:/^https$/}).parse(text)
      if (key==='countries') {
        const regions = z.record(z.string().min(1).max(64),z.array(z.string().min(1).max(64)).min(1).max(80)).parse(JSON.parse(text))
        if (!Object.keys(regions).length || Object.keys(regions).length>20) throw new Error('Invalid regions')
        text=JSON.stringify(regions,null,2)
      }
      return {key,value:text}
    }))
    await db.$transaction(fields.map(row=>db.setting.upsert({where:{key:row.key},create:row,update:{value:row.value}})))
  } catch { invalid=true }
  redirect('/admin/content?result='+(invalid?'invalid':'saved'))
}

export async function upload(form:FormData) {
  await requireAdmin()
  if (!process.env.CLOUDINARY_URL) redirect('/admin/media?result=storage')
  const file = form.get('file')
  if (!(file instanceof File) || !file.size || file.size>8*1024*1024) redirect('/admin/media?result=invalid')
  let failed = false
  try {
    const video = file.type==='video/mp4'
    const raw = Buffer.from(await file.arrayBuffer())
    if (video && raw.subarray(4,8).toString()!=='ftyp') throw new Error('Invalid MP4')
    const bytes = video ? raw : await sharp(raw,{limitInputPixels:25_000_000}).rotate().resize({width:2200,withoutEnlargement:true}).webp({quality:85}).toBuffer()
    const response = await new Promise<{secure_url:string}>((resolve,reject)=>{
      cloudinary.uploader.upload_stream({resource_type:video?'video':'image',format:video?'mp4':'webp',folder:'vishvanta'},(error,result)=>{
        if(error||!result) reject(error??new Error('Upload failed'))
        else resolve(result)
      }).end(bytes)
    })
    const url = new URL(response.secure_url)
    if (url.protocol!=='https:'||url.hostname!=='res.cloudinary.com') throw new Error('Invalid asset URL')
    await db.media.create({data:{url:url.href,name:file.name.slice(0,180)}})
  } catch { failed=true }
  redirect('/admin/media?result='+(failed?'invalid':'saved'))
}

export async function updateEnquiry(id:string,form:FormData) {
  await requireAdmin()
  const parsed = status.safeParse(form.get('status'))
  if (!parsed.success) redirect('/admin/enquiries/'+id+'?result=invalid')
  await db.enquiry.update({where:{id},data:{status:parsed.data}})
  redirect('/admin/enquiries/'+id+'?result=saved')
}
