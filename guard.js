for(const type of ['copy','cut','dragstart']) document.addEventListener(type,event=>event.preventDefault())
document.addEventListener('contextmenu',event=>{
  if(event.target.closest('img')) event.preventDefault()
})
addEventListener('pointerdown',()=>document.documentElement.setAttribute('data-pointer',''),true)
addEventListener('keydown',event=>{
  if(!['Meta','Control','Alt','Shift'].includes(event.key)) document.documentElement.removeAttribute('data-pointer')
},true)
