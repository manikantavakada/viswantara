import 'dotenv/config'
import { readdir } from 'node:fs/promises'
import { db } from '../lib/db'
import { products, marks, settings } from '../lib/fixtures'
import { catalogCategories, catalogOfferings, categoryPhotos } from '../lib/catalog'
import { passwordHash } from '../lib/password'

async function seed() {
  const categories = new Map<string,string>()
  const initial = new Map(products.map(product=>[product[0],product]))
  for (const [slug,name,,previousDescription] of products) {
    const image = '/images/products/' + slug + (slug === 'onion' ? '.jpg' : '.png')
    const description = catalogCategories[slug].description
    const category = await db.category.upsert({where:{slug},update:{},create:{slug,name,description,image:slug==='onion'?categoryPhotos.onion:image}})
    categories.set(slug,category.id)
    if (category.description===previousDescription) {
      await db.category.updateMany({where:{id:category.id,description:previousDescription},data:{description}})
    }
    if (slug==='onion' && category.image===image) {
      await db.category.updateMany({where:{id:category.id,image},data:{image:categoryPhotos.onion}})
    }
  }
  for (const item of catalogOfferings) {
    const previous = initial.get(item.slug)
    const originalImage = previous?'/images/products/'+item.slug+(item.slug==='onion'?'.jpg':'.png'):undefined
    const images = [...new Set([...(originalImage&&item.slug!=='onion'?[originalImage]:[]),...item.images])]
    const data = {
      slug:item.slug,name:item.name,description:item.description,categoryId:categories.get(item.category)!,
      images,origin:item.origin??(item.specs?'India':''),grade:'',packaging:'',minimum:'',shelfLife:'',
      specs:item.specs??{},featured:item.slug==='ghee',
    }
    const existing = await db.product.upsert({where:{slug:item.slug},update:{},create:data})
    const existingImages=Array.isArray(existing.images)?existing.images.filter((x):x is string=>typeof x==='string'):[]
    if (previous && existing.description===previous[3] && existing.name===previous[2]) {
      await db.product.updateMany({
        where:{id:existing.id,name:previous[2],description:previous[3]},
        data:{name:data.name,description:data.description,
          ...(existing.origin==='India'?{origin:data.origin}:{}),
          ...(existingImages.length===1&&existingImages[0]===originalImage?{images}:{}),
          ...(existing.specs && typeof existing.specs==='object' && !Object.keys(existing.specs).length?{specs:data.specs}:{}),
        },
      })
    }
  }
  for (const [position,[src,name,description]] of marks.entries()) {
    await db.certificate.upsert({where:{name},update:{},create:{name,description,image:'/images/certificates/'+src,position}})
  }
  for (const [key,value] of Object.entries(settings)) {
    await db.setting.upsert({where:{key},update:{},create:{key,value}})
  }
  for (const name of await readdir('public/images',{recursive:true})) {
    if (!/\.(jpg|png|webp|mp4)$/i.test(name)) continue
    const url = '/images/' + name
    await db.media.upsert({where:{url},update:{},create:{url,name}})
  }
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  if (!email || !password || password.length < 12) {
    console.warn('ADMIN_EMAIL/ADMIN_PASSWORD not configured; skipping admin seed.')
    return
  }
  if (!await db.admin.findUnique({where:{email}})) {
    await db.admin.create({data:{email,passwordHash:await passwordHash(password)}})
  }
}

seed().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>db.$disconnect())
