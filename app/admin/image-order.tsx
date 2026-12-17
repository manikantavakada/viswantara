'use client'

import { useState } from 'react'

export function ImageOrder({initial,assets}:{initial:string[],assets:{url:string,name:string}[]}) {
  const [images,setImages]=useState(initial)
  function move(from:number,to:number) {
    if (to<0||to>=images.length||from===to) return
    const next=[...images]
    const [item]=next.splice(from,1)
    next.splice(to,0,item)
    setImages(next)
  }
  return <fieldset className="wide">
    <legend>Product images</legend>
    <p>Drag images to reorder, or use the arrow buttons. The first image appears in listings.</p>
    <div className="assets">{images.map((url,index)=><div key={url} draggable onDragStart={e=>e.dataTransfer.setData('text/plain',String(index))}
      onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const from=Number(e.dataTransfer.getData('text/plain'));if(Number.isInteger(from)&&from>=0&&from<images.length)move(from,index)}}>
      <input type="hidden" name="images" value={url}/><img src={url} alt={'Product image '+(index+1)}/>
      <button type="button" aria-label={'Move image '+(index+1)+' earlier'} disabled={index===0} onClick={()=>move(index,index-1)}>←</button>{' '}
      <button type="button" aria-label={'Move image '+(index+1)+' later'} disabled={index===images.length-1} onClick={()=>move(index,index+1)}>→</button>{' '}
      <button type="button" aria-label={'Remove image '+(index+1)} onClick={()=>setImages(images.filter(item=>item!==url))}>×</button>
    </div>)}</div>
    <label>Add image<select value="" onChange={e=>{if(e.target.value&&images.length<12)setImages([...images,e.target.value])}}>
      <option value="">Choose from media library</option>{assets.filter(asset=>!images.includes(asset.url)).map(asset=><option key={asset.url} value={asset.url}>{asset.name}</option>)}
    </select></label>
  </fieldset>
}
