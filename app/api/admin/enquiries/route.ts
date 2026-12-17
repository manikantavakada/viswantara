import { db } from '@/lib/db'
import { session } from '@/lib/security'
import { enquiryFilter } from '@/lib/enquiry-filter'
import type { NextRequest } from 'next/server'

function cell(value:string) {
  const safe = /^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(value) ? "'"+value : value
  return '"'+safe.replaceAll('"','""')+'"'
}

export async function GET(request:NextRequest) {
  if (!await session()) return new Response('Unauthorized',{status:401})
  const params=request.nextUrl.searchParams
  const where=enquiryFilter(params.get('q')??'',params.get('status')??'')
  const columns=['createdAt','status','name','company','email','phone','country','product','quantity','message'] as const
  let cursor:string|undefined
  const stream=new ReadableStream<Uint8Array>({
    start(controller){controller.enqueue(new TextEncoder().encode(columns.join(',')+'\r\n'))},
    async pull(controller){
      const rows=await db.enquiry.findMany({where,take:250,orderBy:{id:'asc'},...(cursor?{cursor:{id:cursor},skip:1}:{})})
      if(!rows.length){controller.close();return}
      cursor=rows.at(-1)?.id
      controller.enqueue(new TextEncoder().encode(rows.map(row=>columns.map(key=>cell(String(row[key] instanceof Date ? row.createdAt.toISOString() : row[key]))).join(',')).join('\r\n')+'\r\n'))
    },
  })
  return new Response(stream,{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="vishvanta-enquiries.csv"','Cache-Control':'private, no-store'}})
}
