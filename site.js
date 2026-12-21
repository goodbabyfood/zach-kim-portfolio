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

const gallery=document.querySelector('.projects')
if(gallery){
  const cards=[...gallery.children]
  function select(current){
    for(const card of cards) card.classList.toggle('active',card===current)
  }
  const initial=new URL(location.href).searchParams.get('project')
  select(cards.find(card=>card.dataset.project===initial))
  cards.forEach((card,i)=>{
    card.onpointermove=event=>{
      if(event.pointerType==='mouse' && !card.classList.contains('active')) select(card)
    }
    card.onfocus=()=>{
      if(card.matches(':focus-visible')) select(card)
    }
    card.onclick=event=>{
      if(event.detail && !card.classList.contains('active') && !event.metaKey && !event.ctrlKey){
        event.preventDefault()
        select(card)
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
  gallery.onpointerleave=event=>{
    if(event.pointerType==='mouse') select(gallery.querySelector(':focus-visible'))
  }
  gallery.onfocusout=event=>{
    if(!gallery.contains(event.relatedTarget)) select(null)
  }
  document.addEventListener('pointerdown',event=>{
    if(!gallery.contains(event.target)) select(null)
  })
}

const motion=matchMedia('(prefers-reduced-motion: no-preference)')
for(const area of document.querySelectorAll('.hero,.projects')){
  area.addEventListener('pointermove',event=>{
    if(!motion.matches || event.pointerType!=='mouse') return
    const rect=area.getBoundingClientRect()
    const x=((event.clientX-rect.left)/rect.width-.5)*16
    const y=((event.clientY-rect.top)/rect.height-.5)*10
    area.style.setProperty('--shift',`translate(${x}px,${y}px)`)
  })
  area.addEventListener('pointerleave',()=>area.style.removeProperty('--shift'))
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
    scroller.scrollTo(0,0)
    scroller.focus({focusVisible:false})
    if(!motion.matches) return
    const to=sheet.getBoundingClientRect()
    sheet.animate([{transform:`translate(${from.left-to.left}px,${from.top-to.top}px) scale(${from.width/to.width})`},{transform:'none'}],{duration:380,easing:'cubic-bezier(.22,.75,.2,1)'})
  }
  dialog.onclick=event=>{
    if(event.target!==sheet && !event.target.closest('a')) dialog.close()
  }
}

for(const image of document.querySelectorAll('img[alt=""]')){
  const hide=()=>{image.style.visibility='hidden'}
  if(image.complete && !image.naturalWidth) hide()
  image.addEventListener('error',hide)
}

const media='.case-head>:last-child,.study>img,.gallery>*,.meetings img,.photos>div img,.concert-cover img,.spain img,.campus img'
const assets=document.querySelectorAll(media)
for(const asset of assets) asset.classList.add('job-media')
if(!CSS.supports('animation-timeline: view()')){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries) entry.target.classList.toggle('outside',!entry.isIntersecting)
  },{rootMargin:'-5% 0px',threshold:0})
  for(const asset of assets) observer.observe(asset)
}
