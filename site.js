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
  const controls=document.querySelector('.controls')
  const [previous,next]=controls.querySelectorAll('button')
  const cards=[...gallery.children]
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let index=0
  const initial=new URL(location.href).searchParams.get('project')
  function select(i){
    index=i
    controls.querySelector('.current-project').textContent=cards[i].querySelector('h3').textContent+' · '+(i+1)+' of '+cards.length
    controls.querySelectorAll('i').forEach((dot,j)=>dot.classList.toggle('active',j===i))
    previous.setAttribute('aria-disabled',i===0)
    next.setAttribute('aria-disabled',i===cards.length-1)
    cards.forEach((card,j)=>card.inert=j!==i)
    document.querySelector('.process').hidden=i!==0
    const url=new URL(location.href)
    if(i) url.searchParams.set('project',cards[i].dataset.project)
    else url.searchParams.delete('project')
    if(url.href!==location.href) history.replaceState(history.state,'',url)
  }
  function go(i,instant=false){
    if(!cards[i]) return
    const focused=gallery.contains(document.activeElement) && gallery!==document.activeElement
    select(i)
    const left=cards[i].offsetLeft-cards[0].offsetLeft
    gallery.scrollTo({left,behavior:instant || reduced.matches?'instant':'smooth'})
    if(focused) cards[i].querySelector('a').focus({preventScroll:true})
  }
  previous.onclick=()=>go(index-1)
  next.onclick=()=>go(index+1)
  gallery.closest('section').addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight'].includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return
    event.preventDefault()
    go(index+(event.key==='ArrowLeft'?-1:1))
  })
  let settle
  gallery.addEventListener('scroll',()=>{
    clearTimeout(settle)
    settle=setTimeout(()=>{
      const i=Math.round(gallery.scrollLeft/(cards[1].offsetLeft-cards[0].offsetLeft))
      if(cards[i] && i!==index) select(i)
    },90)
  },{passive:true})
  controls.hidden=false
  go(Math.max(0,cards.findIndex(card=>card.dataset.project===initial)),true)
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

for(const image of document.querySelectorAll('img[alt=""]')){
  const hide=()=>{image.style.visibility='hidden'}
  if(image.complete && !image.naturalWidth) hide()
  image.addEventListener('error',hide)
}

const media='.preview,.caption img,.case-head>:last-child,.study>img,.gallery>*,.meetings img,.photos>div img,.concert-cover img,.spain img,.campus img,.garment'
const assets=document.querySelectorAll(media)
for(const asset of assets) asset.classList.add('job-media')
if(!CSS.supports('animation-timeline: view()')){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries) entry.target.classList.toggle('outside',!entry.isIntersecting)
  },{rootMargin:'-5% 0px',threshold:0})
  for(const asset of assets) observer.observe(asset)
}

const pieces=document.querySelectorAll('[name=piece]')
const buttons=document.querySelectorAll('.garment button')
pieces.forEach((piece,i)=>{
  piece.onchange=()=>buttons.forEach((b,j)=>b.classList.toggle('active',pieces[j].checked))
  buttons[i].onclick=()=>piece.click()
})
if(pieces.length) pieces[0].onchange()
