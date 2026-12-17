import { cache } from 'react'
import { db } from './db'
import { settings } from './fixtures'

export const siteContent = cache(async () => {
  const [rows, categories, products, certificates] = await Promise.all([
    db.setting.findMany(),
    db.category.findMany({where:{visible:true},orderBy:{createdAt:'asc'}}),
    db.product.findMany({where:{visible:true,category:{visible:true}},include:{category:true},orderBy:{createdAt:'asc'}}),
    db.certificate.findMany({orderBy:[{position:'asc'},{name:'asc'}]}),
  ])
  const content = {...settings,...Object.fromEntries(rows.map(({key,value})=>[key,value]))}
  let markets:Record<string,string[]>
  try {
    markets = JSON.parse(content.countries) as Record<string,string[]>
  } catch {
    markets = JSON.parse(settings.countries) as Record<string,string[]>
  }
  return {content,categories,products,certificates,markets}
})

export const siteUrl = () => new URL(process.env.SITE_URL ?? 'http://localhost:3000')
