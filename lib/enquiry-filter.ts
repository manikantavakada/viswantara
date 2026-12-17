import { EnquiryStatus, Prisma } from '@prisma/client'
export function enquiryFilter(query:string,state:string):Prisma.EnquiryWhereInput {
  const contains = query.trim().slice(0,120)
  return {
    status:Object.values(EnquiryStatus).find(value=>value===state),
    ...(contains?{OR:(['name','company','email','country','product'] as const).map(key=>({[key]:{contains,mode:'insensitive'}}))}:{}),
  }
}
