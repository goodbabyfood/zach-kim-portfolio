const finder=document.querySelector('.finder')
const pieces=finder.querySelector('#pieces')
const models=finder.querySelector('#models')
const note=finder.querySelector('.of-foot p')
const hint=note.textContent
const photo=pieces.querySelector('.of-photo')
const layers=photo.querySelectorAll('img')
const dots=[...photo.querySelectorAll('[data-to]')]
const switches=finder.querySelectorAll('.of-switch button')
function showMap(id){
  pieces.hidden=id==='models'
  models.hidden=!pieces.hidden
  note.textContent=pieces.hidden?'Select a model to follow its inputs and outputs.':hint
  for(const button of switches) button.setAttribute('aria-pressed',button.getAttribute('aria-controls')===id)
}
for(const button of switches) button.onclick=()=>{
  closeInspector()
  const to=button.getAttribute('aria-controls')
  showMap(to)
  const url=new URL(location.href)
  if(to==='models') url.searchParams.set('map','models')
  else url.searchParams.delete('map')
  history.replaceState(history.state,'',url)
}
if(new URL(location.href).searchParams.get('map')==='models') showMap('models')

// Route each branch between its actual endpoints, including after the layout stacks on phones.
function connect(map){
  if(map.hidden) return
  const bounds=map.getBoundingClientRect()
  const vertical=map===models && getComputedStyle(map).flexDirection==='column'
  const paths=[map===pieces?
    '<defs><linearGradient id="of-trace" gradientUnits="userSpaceOnUse" x1="27%" x2="31%"><stop stop-color="white"/><stop offset="1" stop-color="#8794a4"/></linearGradient></defs>':
    '<defs><marker id="of-end" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 8 4 0 8Z" fill="#8794a4"/></marker></defs>']
  for(const start of map.querySelectorAll('[data-to]')){
    const a=start.getBoundingClientRect()
    if(!a.width || !start.dataset.to) continue
    for(const id of start.dataset.to.split(' ')){
      const end=document.getElementById(id)
      if(end.matches('.of-product') && getComputedStyle(end.parentElement).display==='grid') continue
      const b=end.getBoundingClientRect()
      const sameBranch=map===models && start.parentElement===end.parentElement
      const down=vertical||sameBranch
      const dot=start.parentElement.classList.contains('of-photo')
      const up=sameBranch && a.top>b.top
      const x=a.left-bounds.left+(dot?a.width/2+7:down?a.width/2:a.width)
      const y=a.top-bounds.top+(up?0:down?a.height:a.height/2)
      const u=b.left-bounds.left+(down?b.width/2:0)
      const v=b.top-bounds.top+(up?b.height:down?0:b.height/2)
      const mid=down?(y+v)/2:(x+u)/2
      const curve=down?`${x} ${mid} ${u} ${mid}`:`${mid} ${y} ${mid} ${v}`
      const item=start.closest('[data-item]')?.dataset.item
      let route=`M${x} ${y} C${curve} ${u} ${v}`
      // Route the text fallback and visual ranking around the intervening nodes.
      if(start.id==='model-terms' && end.id==='model-shop'){
        route=vertical?`M${x} ${y} Q${bounds.width} ${y+12} ${bounds.width} ${y+32} V${v-24} Q${bounds.width} ${v-10} ${u+b.width/2} ${v+b.height/2}`:
          `M${x} ${y} Q${x+18} ${bounds.height} ${x+46} ${bounds.height} H${u-38} Q${u-14} ${bounds.height} ${u+b.width/2} ${v+b.height/2}`
      }
      if(vertical && start.id==='model-classify'){
        route=`M${x} ${y} Q${x} ${mid} 8 ${mid} V${v} Q8 ${v+b.height/2} ${u-b.width/2} ${v+b.height/2}`
      }
      paths.push(`<path pathLength="1" ${dot?'stroke="url(#of-trace)"':''} data-from="${start.id}" data-end="${id}" data-item="${item||''}" d="${route}"/>`)
    }
  }
  map.querySelector('.of-wires').innerHTML=paths.join('')
}
const resize=new ResizeObserver(entries=>entries.forEach(entry=>connect(entry.target)))
for(const map of [pieces,models]){
  resize.observe(map)
  let active
  function highlight(target){
    if(target?.closest('.of-inspect')) return
    const node=target?.closest('a,button')
    if(node===active) return
    active=node
    const item=node?.closest('[data-item]')?.dataset.item
    for(const el of map.querySelectorAll('.lit')) el.classList.remove('lit')
    if(!node) return
    if(map===pieces){
      const index=dots.findIndex(dot=>dot.dataset.item===item)
      layers[index+1].classList.add('lit')
      for(const el of map.querySelectorAll(`[data-item="${item}"]`)) el.classList.add('lit')
    }else{
      for(const path of map.querySelectorAll(`[data-from="${node.id}"],[data-end="${node.id}"]`)){
        path.classList.add('lit')
        document.getElementById(path.dataset.from).classList.add('lit')
        document.getElementById(path.dataset.end).classList.add('lit')
      }
    }
  }
  map.onpointerover=e=>highlight(e.target)
  map.onfocusin=e=>highlight(e.target)
  map.onpointerleave=map.onfocusout=()=>highlight(null)
  if(map===pieces) activatePhoto(highlight)
}

// The fixture stores the segment number in red and leaves the background transparent.
async function activatePhoto(highlight){
  const regions=new Image()
  regions.src=new URL('regions.webp',layers[0].src)
  await regions.decode()
  const canvas=document.createElement('canvas')
  canvas.width=regions.width
  canvas.height=regions.height
  const ctx=canvas.getContext('2d')
  ctx.drawImage(regions,0,0)
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data
  const items=['shoes','tee',null,'pants','long']
  function hit(event){
    const x=Math.floor(event.offsetX*canvas.width/photo.clientWidth)
    const y=Math.floor(event.offsetY*canvas.height/photo.clientHeight)
    const i=4*(y*canvas.width+x)
    if(pixels[i+3]) return dots.find(dot=>dot.dataset.item===items[pixels[i]])
  }
  photo.onpointermove=event=>{
    if(event.target!==photo || event.pointerType!=='mouse') return
    const dot=hit(event)
    photo.style.cursor=dot?'pointer':''
    highlight(dot||null)
  }
  photo.onclick=event=>{
    if(event.target===photo) hit(event)?.click()
  }
}

const inspector=pieces.querySelector('.of-inspect')
const display=inspector.querySelector('.of-display')
const [play,previous,next]=inspector.querySelectorAll('.of-controls button')
const seek=inspector.querySelector('.of-controls input')
const info=finder.querySelector('.of-info')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let origin, timer
function autoplay(on){
  clearTimeout(timer)
  play.setAttribute('aria-label',on?'Pause steps':'Play steps')
  if(on) timer=setTimeout(()=>selectStep(seek.valueAsNumber+1,true),2600)
}
function selectStep(index,run=false){
  const frames=display.children
  const i=(index+frames.length)%frames.length
  const frame=frames[i]
  for(const step of frames) step.inert=step!==frame
  seek.value=i
  seek.style.setProperty('--progress',100*i/seek.max+'%')
  seek.setAttribute('aria-valuetext',`${frame.dataset.stage}, ${i+1} of ${frames.length}`)
  inspector.querySelector('.of-controls span').textContent=`${i+1} / ${frames.length}`
  autoplay(run && i<frames.length-1)
}
function closeInspector(){
  if(!origin) return
  autoplay(false)
  info.hidden=inspector.hidden=true
  pieces.removeAttribute('data-selected')
  pieces.querySelector('.of-results').inert=false
  origin.removeAttribute('aria-expanded')
  origin.focus({preventScroll:true})
  origin=null
}
inspector.querySelector('.of-links button').onclick=closeInspector
previous.onclick=()=>selectStep(seek.valueAsNumber-1)
next.onclick=()=>selectStep(seek.valueAsNumber+1)
play.onclick=()=>{
  if(play.getAttribute('aria-label')==='Pause steps') autoplay(false)
  else selectStep(seek.valueAsNumber+1,true)
}
seek.oninput=()=>selectStep(seek.valueAsNumber)
finder.addEventListener('keydown',event=>{if(event.key==='Escape') closeInspector()})
reduced.onchange=()=>autoplay(false)
document.addEventListener('visibilitychange',()=>{if(document.hidden) autoplay(false)})
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting) autoplay(false)}).observe(pieces)

function inspectPiece(button){
  if(origin===button) return closeInspector()
  origin?.removeAttribute('aria-expanded')
  origin=button
  button.setAttribute('aria-expanded','true')
  const item=button.closest('[data-item]').dataset.item
  const row=pieces.querySelector('.of-row[data-item="'+item+'"]')
  display.replaceChildren(row.querySelector('template').content.cloneNode(true))
  pieces.dataset.selected=item
  pieces.querySelector('.of-results').inert=true
  inspector.hidden=false
  const slider=display.querySelector('input')
  if(slider){
    slider.oninput=()=>{
      autoplay(false)
      slider.parentNode.classList.add('manual')
      slider.parentNode.style.setProperty('--split',slider.value+'%')
    }
    slider.onpointerdown=slider.onfocus=()=>autoplay(false)
  }
  const listing=document.getElementById('match-'+item)
  inspector.querySelector('.of-links a').href=listing.href
  seek.max=display.children.length-1
  selectStep([...display.children].findIndex(step=>step.dataset.stage===button.dataset.open))
  if(button.matches(':focus-visible')) seek.focus({preventScroll:true})
  inspector.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})
}

function inspectModel(button){
  if(origin===button) return closeInspector()
  origin?.removeAttribute('aria-expanded')
  origin=button
  button.setAttribute('aria-expanded','true')
  const content=button.querySelector('template').content.cloneNode(true)
  const detail=info.querySelector('.of-detail')
  info.querySelector('.of-example').replaceChildren(content.querySelector('figure'))
  detail.replaceChildren(content)
  detail.querySelector('h4').id='of-title'
  const choices=document.createElement('div')
  choices.className='of-choices'
  for(const id of (button.dataset.to||'model-input').split(' ')){
    const target=document.getElementById(id)
    const follow=document.createElement('button')
    follow.textContent=button.dataset.to?target.querySelector('strong').nextSibling.textContent:'Start over'
    follow.onclick=()=>inspectModel(target)
    choices.append(follow)
  }
  detail.append(choices)
  info.hidden=false
  if(button.matches(':focus-visible')) info.querySelector('.of-close').focus({preventScroll:true})
  info.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})
}
info.querySelector('.of-close').onclick=closeInspector
for(const button of models.querySelectorAll('.of-model')) button.onclick=()=>inspectModel(button)
for(const button of pieces.querySelectorAll('[data-open]')) button.onclick=()=>inspectPiece(button)
