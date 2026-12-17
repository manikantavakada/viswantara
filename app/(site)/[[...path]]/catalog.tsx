import Image from 'next/image'
import { catalogCategories, categoryPhotos } from '@/lib/catalog'
import { products as originalCategories } from '@/lib/fixtures'
import type { siteContent } from '@/lib/content'
import { CatalogGallery } from './catalog-gallery'

type Data=Awaited<ReturnType<typeof siteContent>>
type Category=Data['categories'][number]
type Product=Data['products'][number]

const categoryPath = (slug:string) => '/products/'+slug
const productPath = (slug:string) => '/product/'+slug
const quotePath = (slug:string) => '/partner?product='+encodeURIComponent(slug)
const categoryName = (category:Category) => {
  const original=originalCategories.find(([slug])=>slug===category.slug)
  return category.name===original?.[1] ? catalogCategories[category.slug]?.title??category.name : category.name
}

function categoryPhoto(category:Category) {
  const original='/images/products/'+category.slug+(category.slug==='onion'?'.jpg':'.png')
  if((category.image===original || category.image===categoryPhotos[category.slug]) && categoryPhotos[category.slug]) {
    return `/images/category-premium/${category.slug}.png`
  }
  return category.image
}

function Breadcrumb({category,product}:{category?:Category,product?:Product}) {
  return <nav className="crumbs" aria-label="Breadcrumb">
    <a href="/">Home</a><span aria-hidden> / </span>
    {category?<a href="/products">Products</a>:<span aria-current="page">Products</span>}
    {category&&<><span aria-hidden> / </span>{product?<a href={categoryPath(category.slug)}>{category.name}</a>:<span aria-current="page">{category.name}</span>}</>}
    {product&&<><span aria-hidden> / </span><span aria-current="page">{product.name}</span></>}
  </nav>
}

function ProductCard({product}:{product:Product}) {
  const images=Array.isArray(product.images)?product.images.filter((x):x is string=>typeof x==='string'):[]
  const img=images[0]
  return <article className="offering">
    <a className="offering-image" aria-label={'View '+product.name} href={productPath(product.slug)}>
      {img ? <Image src={img} alt={product.name} fill sizes="(max-width: 760px) 90vw, 30vw"/>:<Image src={categoryPhoto(product.category)} alt={product.category.name+" category photograph"} fill sizes="(max-width: 760px) 90vw, 30vw"/>}
    </a>
    <div className="offering-copy">
      <h3><a href={productPath(product.slug)}>{product.name}</a></h3>
      <p>{product.description}</p>
      <a className="line" href={productPath(product.slug)} aria-label={'View details for '+product.name}>View details</a>
    </div>
  </article>
}

function CatalogNav({categories,active}:{categories:Category[],active?:string}) {
  return <nav className="catalog-nav" aria-label="Product categories">{categories.map(category=>
    <a key={category.id} href={categoryPath(category.slug)} aria-current={active===category.slug?'page':undefined}>{category.name}</a>
  )}</nav>
}

const riceFamilies = [
  {name:'Basmati',matches:(slug:string)=>slug==='rice'||slug.startsWith('1121-')},
  {name:'Sona Masoori',matches:(slug:string)=>slug==='indian-sona-masoori'||slug.startsWith('sona-masoori-')},
  {name:'IR 64',matches:(slug:string)=>slug==='ir-64'},
]

function ProductGroups({products,category}:{products:Product[],category:Category}) {
  const remaining=products.filter(product=>!riceFamilies.some(family=>family.matches(product.slug)))
  const groups=category.slug==='rice'?[
    ...riceFamilies.map(family=>({name:family.name,products:products.filter(product=>family.matches(product.slug))})),
    {name:'Other rice',products:remaining},
  ]:[{name:category.slug==='chillies'?'Chilli varieties':'Available products',products}]
  return <section className="catalog-items">
    {products.length===0&&<p>Contact our export team for current availability.</p>}
    {groups.filter(group=>group.products.length).map(group=><section key={group.name} className="offering-group">
      <div className="catalog-heading"><h2>{group.name}</h2><span>{group.products.length} {group.products.length===1?'offering':'offerings'}</span></div>
      <div className="offering-grid">{group.products.map(product=><ProductCard key={product.id} product={product}/>)}</div>
    </section>)}
  </section>
}

export function Catalog({data,category,product}:{data:Data,category?:Category,product?:Product}) {
  if(product) {
    const images=Array.isArray(product.images)?product.images.filter((x):x is string=>typeof x==='string'):[]
    const specifications = [
      ['Origin',product.origin],['Grade',product.grade],['Packaging',product.packaging],['Minimum order',product.minimum],['Shelf life',product.shelfLife],
      ...Object.entries(product.specs&&typeof product.specs==='object'&&!Array.isArray(product.specs)?product.specs:{}).filter(([,value])=>typeof value==='string'),
    ].filter(([,value])=>typeof value==='string'&&value)
    const family=product.category.slug==='rice'?riceFamilies.find(item=>item.matches(product.slug)):undefined
    const related=data.products.filter(item=>item.id!==product.id&&item.categoryId===product.categoryId&&(!family||family.matches(item.slug)))
    return <>
      <Breadcrumb category={product.category} product={product}/>
      <section className="product-feature">
        <CatalogGallery name={product.name} images={images} reference={categoryPhoto(product.category)}/>
        <div className="product-copy">
          <a className="label" href={categoryPath(product.category.slug)}>{product.category.name}</a>
          <h1>{product.name}</h1>
          <p className="catalog-lead">{product.description}</p>
          <a className="button" href={quotePath(product.slug)}>Request a Quote</a>
          {specifications.length>0&&<dl className="product-specs">{specifications.map(([key,value],index)=><div key={key+'-'+index}><dt>{key}</dt><dd>{String(value)}</dd></div>)}</dl>}
          {(!product.packaging||!product.minimum||!product.shelfLife)&&<p className="buyer-note">Ask our export team to confirm the available pack sizes, minimum order and shelf life for your shipment.</p>}
        </div>
      </section>
      {related.length>0&&<section className="catalog-items">
        <div className="catalog-heading"><h2>{family?'More '+family.name+' formats':'More from '+product.category.name}</h2></div>
        <div className="offering-grid">{related.map(item=><ProductCard key={item.id} product={item}/>)}</div>
      </section>}
    </>
  }

  if(category) {
    const info=catalogCategories[category.slug]
    const products=data.products.filter(product=>product.categoryId===category.id)
    return <>
      <Breadcrumb category={category}/>
      <section className="catalog-category-head">
        <div className="category-copy">
          <div className="label">Vishvanta collection</div>
          <h1>{categoryName(category)}</h1>
          {info&&<p className="category-subtitle">{info.subtitle}</p>}
          <p className="catalog-lead">{category.description}</p>
          {products.length>0&&<a className="line" href="#offerings">Browse products</a>}
        </div>
        <div className="category-photo"><Image src={categoryPhoto(category)} alt={category.name+' from the Vishvanta catalog'} fill sizes="100vw" preload/></div>
      </section>
      <CatalogNav categories={data.categories} active={category.slug}/>
      <div id="offerings"><ProductGroups products={products} category={category}/></div>
    </>
  }

  return <>
    <Breadcrumb/>
    <section className="catalog-index-head">
      <div className="label">Vishvanta collection</div>
      <h1>The export <i>catalog</i></h1>
      <p className="catalog-lead">Browse varieties and formats across the Vishvanta range. Compare the details that matter for your market and request a quote for a specific product.</p>
    </section>
    <section className="category-grid" aria-label="Product categories">
      {data.categories.map(category=>{
        const count=data.products.filter(product=>product.categoryId===category.id).length
        return <a className="category-tile" key={category.id} href={categoryPath(category.slug)}>
          <div className="tile-photo"><Image src={categoryPhoto(category)} alt="" fill sizes="(max-width: 760px) 90vw, (max-width: 1050px) 44vw, 30vw"/></div>
          <div className="tile-copy"><div><h2>{categoryName(category)}</h2><p>{count} {count===1?'offering':'offerings'}</p></div></div>
        </a>
      })}
    </section>
  </>
}
