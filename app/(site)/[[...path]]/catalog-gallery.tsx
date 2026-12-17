'use client'

import Image from 'next/image'
import {useState} from 'react'

export function CatalogGallery({name,images,reference}:{name:string,images:string[],reference:string}) {
  const [active,setActive] = useState(0)
  const referencePhoto = ['/images/catalog/vishvanta-cow-ghee-card.webp','/images/catalog/vishvanta-dalda-card.webp','/images/catalog/indian-sona-masoori-card.webp','/images/catalog/ir-64-card.webp'].includes(images[active])
  return <div className="product-gallery">
    <div className="product-stage">
      {images.length ? <Image key={images[active]} src={images[active]} alt={referencePhoto?"Reference image from the Vishvanta catalog":name} fill sizes="(max-width: 760px) 90vw, 48vw" loading={active===0?'eager':undefined} fetchPriority={active===0?'high':undefined}/> :
      <Image src={reference} alt="Category reference photograph" fill sizes="(max-width: 760px) 90vw, 48vw"/>}
    </div>
    {!images.length&&<p className="buyer-note">Category photograph. Ask for a photo of the available lot.</p>}
    {referencePhoto&&<p className="buyer-note">Catalog reference photo. Ask for images of the current lot.</p>}
    {images.length>1&&<div className="gallery-thumbs" aria-label="Product photographs">
      {images.map((image,index)=><button type="button" key={image} aria-pressed={active===index} aria-label={'Show product photo '+(index+1)} onClick={()=>setActive(index)}>
        <Image src={image} alt="" width={76} height={60} sizes="76px"/>
      </button>)}
    </div>}
  </div>
}
