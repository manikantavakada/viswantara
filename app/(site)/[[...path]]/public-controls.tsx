'use client'

import { useEffect, useRef, useState } from 'react'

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
    document.querySelectorAll<HTMLButtonElement>('[data-mark]').forEach(button=>button.addEventListener('click',()=>{
      setMark(Number(button.dataset.mark))
      dialog.current?.showModal()
    },options))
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
    const certificateTrack = document.querySelector<HTMLElement>('#certificate-slides')
    const certificateControls = document.querySelector<HTMLElement>('.certificate-controls')
    const pauseCertificates = certificateControls?.querySelector<HTMLButtonElement>('[data-certificate-pause]')
    let certificatesPaused = false
    let lastCertificateInteraction = 0

    function moveCertificate(direction: number) {
      if (!certificateTrack) return
      const [first, second] = certificateTrack.children
      if (!first || !second) return
      const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left
      const limit = certificateTrack.scrollWidth - certificateTrack.clientWidth
      const position = certificateTrack.scrollLeft
      const target = direction > 0 && position >= limit - 2 ? 0
        : direction < 0 && position <= 2 ? limit
        : position + step * direction
      certificateTrack.scrollTo({left: target, behavior: reduced.matches ? 'instant' : 'smooth'})
    }

    certificateControls?.querySelectorAll<HTMLButtonElement>('[data-certificate-step]').forEach(button=>{
      button.addEventListener('click', ()=>{
        lastCertificateInteraction = Date.now()
        moveCertificate(Number(button.dataset.certificateStep))
      }, options)
    })
    pauseCertificates?.addEventListener('click', ()=>{
      certificatesPaused = !certificatesPaused
      pauseCertificates.textContent = certificatesPaused ? 'Play slideshow' : 'Pause slideshow'
    }, options)
    certificateTrack?.addEventListener('pointerdown', ()=>{
      lastCertificateInteraction = Date.now()
    }, options)
    const certificateTimer = certificateTrack ? window.setInterval(()=>{
      const bounds = certificateTrack.getBoundingClientRect()
      if (certificatesPaused || reduced.matches || document.hidden || bounds.top >= innerHeight || bounds.bottom <= 0 ||
          Date.now() - lastCertificateInteraction < 6000 ||
          certificateTrack.closest('#certifications')?.matches(':hover, :focus-within') || dialog.current?.open) return
      moveCertificate(1)
    }, 4200) : undefined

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
      window.clearInterval(certificateTimer)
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
    <img src={decode(selected[0])} alt={decode(selected[1])}/><h3>{decode(selected[1])}</h3><p>{decode(selected[2])}</p><a className="line" href="/contact?topic=documentation#write">Request documentation</a>
  </div>}</dialog>
}
