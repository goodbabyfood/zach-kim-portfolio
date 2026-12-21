const byId=id=>document.getElementById(id)
const modal=byId('modal-backdrop')
const card=byId('modal-card')
const matrix=byId('summary-toggle')
const background=['header','map-container','summary-panel','summary-expand-pill','legend'].map(byId).concat(document.querySelector('.portfolio-back'))
let opener

function activate(el,run){
  el.setAttribute('role','button')
  el.setAttribute('tabindex','0')
  el.addEventListener('keydown',event=>{
    if(event.key!=='Enter' && event.key!==' ') return
    event.preventDefault()
    run()
  })
}

new MutationObserver((_,observer)=>{
  const markers=document.querySelectorAll('.marker-group')
  if(!markers.length) return
  observer.disconnect()
  markers.forEach((marker,i)=>{
    marker.setAttribute('aria-label',`${MARKETS[i].name}, tier ${MARKETS[i].tier}, open report`)
    activate(marker,()=>marker.dispatchEvent(new MouseEvent('click',{bubbles:true})))
  })
}).observe(byId('map-svg'),{childList:true,subtree:true})

byId('map-svg').addEventListener('click',event=>{opener=event.target.closest('.marker-group')},true)

modal.setAttribute('role','dialog')
modal.setAttribute('aria-modal','true')
modal.setAttribute('aria-labelledby','modal-city')
new MutationObserver(()=>{
  const open=modal.classList.contains('open')
  background.forEach(el=>{el.inert=open})
  if(!open) opener?.focus()
}).observe(modal,{attributeFilter:['class']})

const panel=byId('summary-panel')
const body=byId('summary-body')
function syncPanel(){
  const expanded=panel.classList.contains('expanded')
  matrix.setAttribute('aria-expanded',expanded)
  body.inert=!expanded
}
activate(matrix,()=>matrix.click())
body.tabIndex=0
syncPanel()
new MutationObserver(syncPanel).observe(panel,{attributeFilter:['class']})
const hint=byId('onboard-hint')
const syncHint=()=>{hint.inert=!hint.classList.contains('visible') || hint.classList.contains('dismissing')}
hint.setAttribute('role','region')
syncHint()
new MutationObserver(syncHint).observe(hint,{attributeFilter:['class']})
byId('map-container').setAttribute('role','main')
const title=document.querySelector('.header-title')
title.setAttribute('role','heading')
title.setAttribute('aria-level','1')
byId('legend').setAttribute('role','region')
byId('legend').setAttribute('aria-label','Map legend')
byId('tooltip').setAttribute('aria-hidden','true')
panel.setAttribute('role','region')
panel.setAttribute('aria-label','Expansion Priority Matrix')
byId('summary-expand-pill').setAttribute('aria-label','Click to expand priority matrix')
