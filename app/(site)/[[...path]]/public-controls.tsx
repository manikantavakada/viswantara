'use client'

import { useEffect, useRef, useState } from 'react'

function startCertificateLoop(
  reduced: MediaQueryList,
  options: AddEventListenerOptions,
  hasOpenDialog: () => boolean,
) {
  const rail = document.querySelector<HTMLElement>('#certificate-slides')
  if (!rail) return
  const track = rail

  const originals = Array.from(track.children) as HTMLElement[]
  if (originals.length < 2) return

  const copies = originals.map(card => {
    const copy = card.cloneNode(true) as HTMLElement
    copy.tabIndex = -1
    copy.setAttribute('aria-hidden', 'true')
    return copy
  })
  let frame = 0
  let visible = false
  let previousTime = 0
  let position = 0
  let lastScroll = 0
  let resumeAt = 0

  function tick(time: number) {
    frame = requestAnimationFrame(tick)
    const elapsed = previousTime ? Math.min(time - previousTime, 50) : 0
    previousTime = time
    if (Math.abs(track.scrollLeft - lastScroll) > 1) {
      position = track.scrollLeft
      lastScroll = position
      resumeAt = time + 1400
    }
    if (time < resumeAt || document.hidden || hasOpenDialog() || track.matches(':focus-visible, :has(:focus-visible)')) return

    const repeatAt = copies[0].offsetLeft - originals[0].offsetLeft
    if (repeatAt <= 0) return
    // Keep the fractional position so the speed stays consistent across displays.
    position = (position + elapsed * 0.018) % repeatAt
    track.scrollLeft = position
    lastScroll = track.scrollLeft
  }

  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
    previousTime = 0
  }

  function update() {
    if (reduced.matches) {
      stop()
      copies.forEach(copy => copy.remove())
      delete track.dataset.looping
      return
    }
    if (!track.hasAttribute('data-looping')) {
      track.append(...copies)
      track.dataset.looping = ''
    }
    if (visible && !frame) {
      position = track.scrollLeft
      lastScroll = position
      frame = requestAnimationFrame(tick)
    } else if (!visible) stop()
  }

  const observer = new IntersectionObserver(([entry])=>{
    visible = entry.isIntersecting
    update()
  })
  observer.observe(track)
  reduced.addEventListener('change', update, options)
  track.addEventListener('pointerdown', ()=>{
    resumeAt = performance.now() + 2000
  }, options)
  update()

  return ()=>{
    stop()
    observer.disconnect()
    copies.forEach(copy => copy.remove())
    delete track.dataset.looping
  }
}

export function PublicControls({marks}:{marks:string[][]}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [mark,setMark] = useState<number|null>(null)
  useEffect(()=>{
    let slide = 0
    const controller = new AbortController()
    const options = {signal:controller.signal}
    // Keep the enquiry API and the admin inbox compatible with the new buyer fields.
    const form = document.querySelector<HTMLFormElement>('#enquiry form, #client-home form')
    if (form && 'FormDataEvent' in window) {
      const extras = form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-extra] [name]')
      extras.forEach(field=>{
        field.closest('label')!.hidden = false
        field.required = field.name === 'Business type'
      })
      form.addEventListener('formdata',event=>{
        const values = event.formData
        const lines = Array.from(extras).filter(field=>field.value).map(field=>field.name + ': ' + field.value)
        lines.push(String(values.get('message') || ''))
        values.set('message',lines.join('\n'))
      },options)
    }
    const menu = document.querySelector<HTMLButtonElement>('.menu')
    menu?.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true')),options)
    document.addEventListener('keydown',event=>{
      if (event.key==='Escape' && menu?.getAttribute('aria-expanded')==='true') {
        menu.setAttribute('aria-expanded','false')
        menu.focus()
      }
    },options)
    const prints = document.querySelectorAll<HTMLElement>('.print')
    const selectors = document.querySelectorAll<HTMLButtonElement>('.photo-select button')
    function showPhoto(index:number) {
      slide = (index + prints.length) % prints.length
      prints.forEach((photo,i)=>{
        photo.dataset.rank = String((i-slide+prints.length)%prints.length)
        photo.setAttribute('aria-hidden',String(i!==slide))
        selectors[i].setAttribute('aria-pressed',String(i===slide))
      })
    }
    selectors.forEach((button,index)=>button.addEventListener('click',()=>showPhoto(index),options))
    const stack = document.querySelector<HTMLElement>('.prints')
    let startX=0
    stack?.addEventListener('pointerdown',event=>{
      startX=event.clientX
      stack.setPointerCapture(event.pointerId)
    },options)
    stack?.addEventListener('pointerup',event=>{
      if(stack.hasPointerCapture(event.pointerId)) showPhoto(slide+(event.clientX-startX>35?-1:1))
    },options)
    document.addEventListener('click', event=>{
      const button = (event.target as Element).closest<HTMLButtonElement>('button[data-mark]')
      if (!button) return
      setMark(Number(button.dataset.mark))
      dialog.current?.showModal()
    }, options)
    // Let buyers hold a scene while reading. Closing it restores the seven-scene loop.
    const stages = document.querySelectorAll<HTMLDetailsElement>('.steps details')
    const journey = document.querySelector<HTMLElement>('.journey-film')
    stages.forEach((stage,index)=>stage.querySelector('summary')?.addEventListener('click',()=>{
      if (!journey) return
      // The native summary toggles after the click handler runs.
      if (stage.open) delete journey.dataset.stage
      else journey.dataset.stage=String(index)
    },options))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const stopCertificateLoop = startCertificateLoop(reduced, options, () => Boolean(dialog.current?.open))

    const heroTimer = window.setInterval(()=>{
      if(prints.length && !reduced.matches && !document.hidden && !document.querySelector('.album:hover') && !document.querySelector('.album:focus-within')) showPhoto(slide+1)
    },2000)
    const header=document.querySelector('header')
    function updateScroll() {
      header?.classList.toggle('solid',window.scrollY>36)
    }
    updateScroll()
    window.addEventListener('scroll',updateScroll,{...options,passive:true})
    const films=document.querySelectorAll<HTMLVideoElement>('.motion-frame video')
    const playback = new IntersectionObserver(entries=>{
      for(const entry of entries) {
        const video=entry.target as HTMLVideoElement
        if(entry.isIntersecting && !reduced.matches) void video.play().catch(()=>{})
        else video.pause()
      }
    },{threshold:.15})
    films.forEach(video=>playback.observe(video))
    reduced.addEventListener('change',()=>{
      if(reduced.matches) films.forEach(video=>video.pause())
    },options)
    const animations:{revert():void}[]=[]
    let observer:IntersectionObserver|undefined
    if(!reduced.matches){
      import('@/lib/anime.mjs').then(({animate,stagger})=>{
        if(controller.signal.aborted) return
        observer=new IntersectionObserver(entries=>{
          for(const entry of entries) {
            if(!entry.isIntersecting) continue
            observer?.unobserve(entry.target)
            const elements=Array.from(entry.target.children).filter(child=>child.tagName!=='SCRIPT')
            if(elements.length) animations.push(animate(elements,{
              opacity:[0,1],y:[35,0],ease:'outCubic',duration:800,delay:stagger(68)
            }))
          }
        },{threshold:0,rootMargin:'0px 0px -3% 0px'})
        document.querySelectorAll('.trade-strip,.quality-route ol,.market-views,.campaign,.about-values,.divisions,.commodities,.spread,.invitation,.downloads,.story,.world,.steps,.marks,.category-grid,.offering-grid,.cta,.footgrid,.product-specs').forEach(el=>{
          if(el.getBoundingClientRect().top>window.innerHeight*.75) observer?.observe(el)
        })
      })
    }
    return ()=>{
      window.clearInterval(heroTimer)
      stopCertificateLoop?.()
      controller.abort()
      observer?.disconnect()
      playback.disconnect()
      animations.forEach(animation=>animation.revert())
    }
  },[marks])
  const selected = mark===null?undefined:marks[mark]
  const decode = (value:string) => {
    const entities:Record<string,string>={'&amp;':'&','&quot;':'"','&#39;':"'",'&lt;':'<','&gt;':'>'}
    return value.replace(/&(amp|quot|#39|lt|gt);/g,entity=>entities[entity])
  }
  return <dialog ref={dialog} aria-label="Registration details"><button aria-label="Close" onClick={()=>dialog.current?.close()}>×</button>{selected&&<div>
    <div lang="en" dir="ltr" translate="no">
      <img src={decode(selected[0])} alt={decode(selected[1])}/><h3>{decode(selected[1])}</h3><p>{decode(selected[2])}</p>
    </div>
    <a className="line" href="/contact?topic=documentation#write">Request Documentation →</a>
  </div>}</dialog>
}
