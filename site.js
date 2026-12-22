const lenis=window.Lenis?new Lenis({lerp:.2,autoRaf:true,anchors:true,smoothKeyboard:true,stopInertiaOnNavigate:true}):null
const header=document.querySelector('header')
const links=[...document.querySelectorAll('nav a')]
const sections=links.map(a=>document.querySelector(a.hash))
function trackSection(){
  header.classList.toggle('scrolled',scrollY>10)
  const current=sections[0] ? sections.findLastIndex(el=>el.getBoundingClientRect().top<=innerHeight*.35) : 0
  links.forEach((a,i)=>{
    if(a.hasAttribute('aria-current')===(i===current)) return
    if(i===current) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
trackSection()
addEventListener('scroll',trackSection,{passive:true})

const motion=matchMedia('(prefers-reduced-motion: no-preference)')
const clamp=value=>Math.max(0,Math.min(1,value))

// Keep velocity on retarget. Short integration steps give the same damping at 60 and 120 Hz.
function spring(value,paint,speed=22,damping=1.68){
  let target=value,velocity=0,frame,last
  function tick(now){
    let remaining=Math.min((now-last)/1000,.064)
    last=now
    while(remaining>0){
      const dt=Math.min(remaining,1/240)
      velocity+=((target-value)*speed*speed-damping*speed*velocity)*dt
      value+=velocity*dt
      remaining-=dt
    }
    if(!motion.matches || (Math.abs(value-target)<.0005 && Math.abs(velocity)<.01)){
      value=target
      velocity=0
      frame=null
    }else frame=requestAnimationFrame(tick)
    paint(value)
  }
  return (next,instant=false)=>{
    target=next
    if(instant || !motion.matches){
      cancelAnimationFrame(frame)
      frame=null
      velocity=0
      value=next
      paint(value)
    }else if(!frame && value!==target){
      last=performance.now()
      frame=requestAnimationFrame(tick)
    }
  }
}

const gallery=document.querySelector('.projects')
if(gallery){
  const cards=[...gallery.querySelectorAll('.project')]
  const build=gallery.querySelector('.build')
  const story=build.querySelector('details')
  const club=build.previousElementSibling
  const expand=cards.map(card=>spring(0,value=>{
    card.style.setProperty('--open',clamp(value))
    card.style.setProperty('--track',clamp(value)+'fr')
    if(card===club) build.style.setProperty('--track',clamp(value)+'fr')
  },11,2))
  function select(current,instant=false){
    cards.forEach((card,i)=>{
      card.classList.toggle('active',card===current)
      if(card!==current) card.classList.remove('picked')
      expand[i](card===current || card===club && story.open?1:0,instant)
    })
  }
  const initial=history.state?.project || new URL(location.href).searchParams.get('project')
  select(cards.find(card=>card.dataset.project===initial),true)
  if(initial && !history.state?.project && location.hash==='#work'){
    gallery.closest('section').scrollIntoView({behavior:'instant'})
  }
  cards.forEach((card,i)=>{
    card.onpointermove=event=>{
      if(event.pointerType==='mouse' && !card.classList.contains('active')) select(card)
    }
    card.onfocus=()=>{
      if(card.matches(':focus-visible')) select(card)
    }
    card.onclick=event=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if(event.detail && !card.classList.contains('active')){
        event.preventDefault()
        select(card)
        card.classList.add('picked')
      }else{
        // Restore the same card before the browser snapshots Back, even without bfcache.
        history.replaceState({...history.state,project:card.dataset.project},'')
      }
    }
    card.onkeydown=event=>{
      if(event.altKey || event.metaKey || event.ctrlKey) return
      if(event.key==='Escape') select(null)
      if(!['ArrowLeft','ArrowRight'].includes(event.key)) return
      event.preventDefault()
      cards[i+(event.key==='ArrowLeft'?-1:1)]?.focus()
    }
  })
  story.addEventListener('toggle',()=>{
    if(!story.open) select(club.parentElement.matches(':hover,:focus-within')?club:null)
  })
  gallery.onpointerleave=event=>{
    if(event.pointerType==='mouse') select(gallery.querySelector(':focus-visible'))
  }
  gallery.onfocusout=event=>{
    if(!gallery.contains(event.relatedTarget)) select(null)
  }
  document.addEventListener('click',event=>{
    if(!gallery.contains(event.target)) select(null)
  })
}

for(const area of document.querySelectorAll('.hero,.project,.case-head>:last-child,.study>img,.gallery img,.meetings img')){
  const x=spring(0,value=>area.style.setProperty('--x',value))
  const y=spring(0,value=>area.style.setProperty('--y',value))
  area.addEventListener('pointermove',event=>{
    if(!motion.matches || event.pointerType!=='mouse') return
    const rect=area.getBoundingClientRect()
    x((event.clientX-rect.left)/rect.width*2-1)
    y((event.clientY-rect.top)/rect.height*2-1)
  })
  area.addEventListener('pointerleave',()=>{x(0);y(0)})
}

for(const control of document.querySelectorAll('a,button,summary')){
  if(control.closest('.finder') || control.matches('.skip')) continue
  const card=control.matches('.project')
  const large=control.matches('summary,.concert-cover,.resume-page')
  const hover=card ? 0 : large ? .004 : .018
  const press=card || large ? -.012 : -.04
  const scale=spring(0,value=>control.style.scale=motion.matches && value?1+value:'',34)
  const release=()=>scale(control.matches(':hover:not([aria-disabled=true])') && matchMedia('(hover:hover)').matches?hover:0)
  control.addEventListener('pointerenter',event=>{
    if(event.pointerType==='mouse' && !event.buttons && !control.matches('[aria-disabled=true]')) scale(hover)
  })
  control.addEventListener('pointerdown',event=>{
    if(!event.button && !control.matches('[aria-disabled=true]')) scale(press)
  })
  control.addEventListener('pointerup',release)
  control.addEventListener('pointerleave',()=>scale(0))
  control.addEventListener('pointercancel',()=>scale(0))
  control.addEventListener('keydown',event=>{
    if(event.key==='Enter' || event.key===' ' && !control.matches('a')) scale(press)
  })
  control.addEventListener('keyup',release)
  control.addEventListener('blur',()=>scale(0))
  motion.addEventListener('change',()=>scale(0,true))
}

for(const row of document.querySelectorAll('details')){
  const summary=row.querySelector('summary')
  let opening=row.open,closed,full
  const resize=spring(opening?1:0,value=>{
    const done=value===(opening?1:0)
    row.style.height=done?'':closed+(full-closed)*clamp(value)+'px'
    row.style.overflow=done?'':'clip'
    if(done) row.style.removeProperty('--turn')
    else row.style.setProperty('--turn',value*45+'deg')
    if(done) row.open=opening
  },21)
  summary.addEventListener('click',event=>{
    if(!motion.matches) return
    event.preventDefault()
    if(!row.style.height){
      opening=row.open
      resize(opening?1:0,true)
      row.open=false
      closed=row.getBoundingClientRect().height
      row.open=true
      full=row.getBoundingClientRect().height
      row.style.height=(opening?full:closed)+'px'
      row.style.overflow='clip'
    }
    opening=!opening
    resize(opening?1:0)
  })
}

const photos=document.querySelector('.photos')
if(photos){
  const controls=document.querySelector('.music .controls')
  const [previous,next]=controls.querySelectorAll('button')
  const cover=photos.querySelector('.concert-cover')
  function move(direction){
    const offset=item=>item.offsetLeft-cover.offsetLeft
    const items=[...photos.children]
    const target=(direction>0?items:items.reverse()).find(item=>direction*(offset(item)-photos.scrollLeft)>2)
    if(target) photos.scrollTo({left:offset(target),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }
  function limits(){
    previous.setAttribute('aria-disabled',photos.scrollLeft<1)
    next.setAttribute('aria-disabled',photos.scrollWidth-photos.clientWidth-photos.scrollLeft<2)
  }
  controls.hidden=false
  cover.onclick=()=>{photos.focus({preventScroll:true});move(1)}
  previous.onclick=()=>move(-1)
  next.onclick=()=>move(1)
  photos.onkeydown=event=>{
    if(!['ArrowLeft','ArrowRight'].includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return
    event.preventDefault()
    move(event.key==='ArrowLeft'?-1:1)
  }
  photos.addEventListener('scroll',limits,{passive:true})
  new ResizeObserver(limits).observe(photos)
}

const page=document.querySelector('.resume-page')
if(page){
  const dialog=document.querySelector('.resume-dialog')
  const scroller=dialog.querySelector('.resume-scroll')
  const sheet=scroller.querySelector('img')
  page.onclick=event=>{
    if(event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    const from=page.getBoundingClientRect()
    dialog.showModal()
    lenis?.stop()
    scroller.scrollTo(0,0)
    scroller.focus({focusVisible:false})
    if(!motion.matches) return
    const to=sheet.getBoundingClientRect()
    sheet.animate([{transform:`translate(${from.left-to.left}px,${from.top-to.top}px) scale(${from.width/to.width})`},{transform:'none'}],{duration:380,easing:'cubic-bezier(.22,.75,.2,1)'})
  }
  dialog.onclose=()=>lenis?.start()
  dialog.onclick=event=>{
    if(event.target!==sheet && !event.target.closest('a')) dialog.close()
  }
}

for(const image of document.querySelectorAll('img[alt=""]')){
  const hide=()=>{image.style.visibility='hidden'}
  if(image.complete && !image.naturalWidth) hide()
  image.addEventListener('error',hide)
}

// Safari paints these below the fold mid-intro and drops frames. Hold them until it ends.
const intro=document.querySelector('.explore')
if(intro && motion.matches && !location.hash && performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
  const held=[...document.querySelectorAll('.projects,.of-board')].filter(el=>el.getBoundingClientRect().top>innerHeight)
  const show=()=>held.forEach(el=>el.style.visibility='')
  held.forEach(el=>el.style.visibility='hidden')
  addEventListener('scroll',show,{once:true,passive:true})
  Promise.allSettled(intro.getAnimations().map(animation=>animation.finished)).then(show)
}

const clip=document.querySelector('video[data-autoplay]')
if(clip && motion.matches && 'IntersectionObserver' in window){
  let resume=true
  new IntersectionObserver(entries=>{
    if(entries.at(-1).isIntersecting){
      if(resume) clip.play().catch(()=>{})
    }else{
      if(clip.played.length) resume=!clip.paused
      clip.pause()
    }
  },{threshold:.5}).observe(clip)
}

// Start just below the viewport. Never re-blur content on exit, Back or a fast jump.
if(motion.matches && 'IntersectionObserver' in window){
  const targets='.projects,.photos,.spain img,.about-pair,.bio,.story>:not(h2),.study>img,.gallery>*,.meetings img'
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting,boundingClientRect} of entries){
      if(!isIntersecting) continue
      observer.unobserve(target)
      if(!motion.matches || boundingClientRect.top<innerHeight*.85 || target.matches(':focus-within')) continue
      const photo=target.matches('img,.photos,.projects,.about-pair')
      const animation=target.animate([
        {opacity:.35,translate:photo?'0 15px':'0 10px',filter:'blur(3px)'},
        {opacity:1,translate:'none',filter:'none'}
      ],{duration:(photo?440:350)+(target.matches(':nth-child(even)')?40:0),easing:'cubic-bezier(.18,.76,.28,1)'})
      const cancel=()=>animation.cancel()
      motion.addEventListener('change',cancel)
      target.addEventListener('focusin',cancel)
      animation.onfinish=animation.oncancel=()=>{
        motion.removeEventListener('change',cancel)
        target.removeEventListener('focusin',cancel)
      }
    }
  },{rootMargin:'0px 0px 64px'})
  for(const target of document.querySelectorAll(targets)){
    if(target===gallery && CSS.supports('animation-timeline:view()')) continue
    observer.observe(target)
  }
}

function heldEntrance(item,distance,duration,delay=0){
  const animation=item.animate([
    {opacity:0,translate:`0 ${distance}px`,filter:'blur(6px)'},
    {opacity:1,translate:'none',filter:'none'}
  ],{duration,delay,easing:'cubic-bezier(.22,.7,.2,1)',fill:'backwards'})
  animation.pause()
  return animation
}

if(motion.matches && 'IntersectionObserver' in window){
  const titles=new Map([...document.querySelectorAll('main h2,.of-head :is(h3,p),.music>p:not(.credits)')].map(title=>[title,heldEntrance(title,32,800)]))
  let restored=performance.getEntriesByType('navigation')[0]?.type==='back_forward'
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting,boundingClientRect} of entries){
      if(!isIntersecting) continue
      observer.unobserve(target)
      if(restored || boundingClientRect.bottom<0) titles.get(target).cancel()
      else titles.get(target).play()
    }
    restored=false
  },{rootMargin:'99999px 0px -10%'})
  titles.forEach((_,title)=>observer.observe(title))
  motion.addEventListener('change',()=>{
    observer.disconnect()
    titles.forEach(animation=>animation.cancel())
  },{once:true})
}

const contact=document.querySelector('footer')
if(contact && motion.matches && 'IntersectionObserver' in window){
  const entrance=[...contact.children].map((item,i)=>heldEntrance(item,48,900,i*130))
  const observer=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting) return
    observer.disconnect()
    entrance.forEach(animation=>animation.play())
  },{rootMargin:'0px 0px -20%'})
  observer.observe(contact.querySelector('h2'))
  const finish=()=>{
    observer.disconnect()
    entrance.forEach(animation=>animation.cancel())
  }
  contact.addEventListener('focusin',finish,{once:true})
  motion.addEventListener('change',finish,{once:true})
}
