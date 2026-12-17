import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { allowed, fingerprint } from '@/lib/security'
import { siteUrl } from '@/lib/content'

const schema = z.object({
  name:z.string().trim().min(2).max(120),
  company:z.string().trim().min(2).max(160),
  email:z.email().max(254),
  phone:z.string().trim().regex(/^\+[\d ()-]{7,24}$/).refine(value=>value.replace(/\D/g,'').length>=7),
  country:z.string().trim().min(2).max(100),
  product:z.string().max(100),
  quantity:z.string().trim().min(1).max(250),
  message:z.string().trim().max(2500),
})

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin')
  if (origin !== siteUrl().origin) return new Response('Invalid origin',{status:403})
  const size = Number(request.headers.get('content-length'))
  if (!size || size>24000) return new Response('Invalid submission size',{status:413})
  const form = await request.formData().catch(()=>null)
  if (!form) return new Response('Invalid form',{status:400})
  const base = form.get('returnTo')==='contact' ? '/contact' : '/partner'
  const url = new URL(base,siteUrl())
  const finish = (state: string) => {
    url.searchParams.set('result',state)
    return NextResponse.redirect(url,303)
  }
  if (form.get('website')) return finish('received')
  const parsed = schema.safeParse(Object.fromEntries(form.entries()))
  if (!parsed.success) return finish('invalid')
  const ip = await fingerprint()
  if (!await allowed('enquiry-transport:'+ip,ip==='shared'?80:15,3600) ||
      !await allowed('enquiry-email:'+parsed.data.email.toLowerCase(),4,3600)) return finish('limited')
  const {product:slug,...data} = parsed.data
  const product = slug ? await db.product.findFirst({where:{slug,visible:true,category:{visible:true}}}) : null
  if (slug && !product) return finish('invalid')
  const enquiry = await db.enquiry.create({data:{...data,product:product?.name ?? 'General enquiry'}})
  const {RESEND_API_KEY,MAIL_FROM,ENQUIRY_TO} = process.env
  if (RESEND_API_KEY && MAIL_FROM) {
    try {
      const response = await fetch('https://api.resend.com/emails',{
        method:'POST',
        headers:{Authorization:'Bearer '+RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'enquiry/'+enquiry.id},
        body:JSON.stringify({from:MAIL_FROM,to:[ENQUIRY_TO || 'mail@vishwvantara.com'],subject:'New Vishvanta buyer enquiry',reply_to:data.email,text:'New buyer enquiry\n\n'+Object.entries(data).map(([key,value])=>key+': '+value).join('\n')+'\nProduct: '+enquiry.product+'\n'+new URL('/admin/enquiries/'+enquiry.id,siteUrl()).href}),
        signal:AbortSignal.timeout(6000),
      })
      if (!response.ok) throw new Error('Resend status '+response.status)
      await db.enquiry.update({where:{id:enquiry.id},data:{notifiedAt:new Date()}})
    } catch (error) {
      console.error('Enquiry saved. Notification failed.',enquiry.id,error)
    }
  }
  return finish('received')
}
