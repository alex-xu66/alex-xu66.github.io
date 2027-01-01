(()=>{
 const field=document.querySelector('#field'),ctx=field.getContext('2d'),halo=document.querySelector('#halo')
 const enabled=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)')
 let x=-500,y=-500,hx=x,hy=y,frame=0,active=null,grid=false,w,h
 function dots(px=-500,py=-500){
  ctx.clearRect(0,0,w,h)
  for(let i=12;i<w;i+=23)for(let j=12;j<h;j+=23){
   const dx=i-px,dy=j-py,d=Math.hypot(dx,dy),f=Math.max(0,1-d/140)**2
   const a=40*f/Math.max(d,1)
   ctx.fillStyle=f>.05?'rgba(49,87,250,'+(.22+f*.75)+')':'#cdd1d6'
   ctx.beginPath();ctx.arc(i+dx*a,j+dy*a,1+f*1.65,0,Math.PI*2);ctx.fill()
  }
 }
 new ResizeObserver(()=>{
  w=field.clientWidth;h=field.clientHeight
  let ratio=Math.min(devicePixelRatio,2)
  field.width=w*ratio;field.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);dots()
 }).observe(field)
 function clear(){
  if(active)for(let name of ['--mx','--my','--rx','--ry'])active.style.removeProperty(name)
  active=null
 }
 function reset(){
  clear();document.body.classList.remove('tracking');cancelAnimationFrame(frame);frame=0
  if(grid)dots();grid=false
 }
 function animate(){
  hx+=(x-hx)*.32;hy+=(y-hy)*.32
  halo.style.transform='translate3d('+hx+'px,'+hy+'px,0)'
  frame=Math.abs(x-hx)+Math.abs(y-hy)>.2?requestAnimationFrame(animate):0
 }
 let pending=0
 document.addEventListener('pointermove',e=>{
  if(!enabled.matches||e.pointerType!=='mouse'||e.target.closest('dialog,canvas')){reset();return}
  x=e.clientX;y=e.clientY
  if(!document.body.classList.contains('tracking')){hx=x;hy=y;document.body.classList.add('tracking')}
  halo.classList.toggle('hot',!!e.target.closest('button,a,summary,.key'))
  if(!frame)animate()
  if(pending)return
  pending=requestAnimationFrame(()=>{
   pending=0
   if(!document.body.classList.contains('tracking'))return
   let target=document.elementFromPoint(x,y)
   let b=field.getBoundingClientRect()
   if(y>=b.top&&y<b.bottom){dots(x-b.left,y-b.top);grid=true}
   else if(grid){dots();grid=false}
   let next=target?.closest('figure,.visual,#work details')
   if(next!==active){clear();active=next}
   if(!active)return
   const r=active.getBoundingClientRect(),u=x-r.left,v=y-r.top
   active.style.setProperty('--mx',u+'px');active.style.setProperty('--my',v+'px')
   if(!active.matches('#baja figure,article:last-child figure')){
    active.style.setProperty('--rx',(0.5-v/r.height)*8+'deg')
    active.style.setProperty('--ry',(u/r.width-0.5)*10+'deg')
   }
  })
 },{passive:true})
 document.documentElement.addEventListener('pointerleave',reset)
 for(const event of ['blur','scroll','keydown'])window.addEventListener(event,reset,{passive:true})
 enabled.addEventListener('change',reset)
 document.addEventListener('click',()=>{if(document.querySelector('dialog[open]'))reset()})
})()
