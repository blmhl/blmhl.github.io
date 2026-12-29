const book=document.querySelector('#flipbook'),wheel=document.querySelector('#wheel'),page=document.querySelector('#page'),sheet=document.querySelector('#sheet'),panel=document.querySelector('#panel')
let current=1,startX,startY
function turn(n){
 current=Math.min(31,Math.max(1,n))
 page.src='../pages/p-'+String(current).padStart(2,'0')+'.jpg'
 page.alt='Thực đơn Blue Moon, trang '+current
 sheet.value=current
 panel.classList.remove('zoom')
 panel.scrollTop=panel.scrollLeft=0
 document.querySelector('#prev').disabled=current===1
 document.querySelector('#next').disabled=current===31
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)page.animate([{transform:'perspective(1200px) rotateY(-24deg)',opacity:.6},{transform:'none',opacity:1}],250)
}
for(let i=1;i<=31;i++)sheet.add(new Option('Trang '+i+' / 31',i))
sheet.onchange=()=>turn(+sheet.value)
document.querySelector('#prev').onclick=()=>turn(current-1)
document.querySelector('#next').onclick=()=>turn(current+1)
page.onclick=()=>panel.classList.toggle('zoom')
panel.ontouchstart=e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY}
panel.ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX;if(!panel.classList.contains('zoom')&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-startY))turn(current-Math.sign(dx))}
book.onkeydown=e=>{if(e.target!==sheet&&['ArrowLeft','ArrowRight'].includes(e.key))turn(current+(e.key==='ArrowLeft'?-1:1))}
function route(){
 const target=location.hash==='#flipbook'?book:location.hash==='#wheel'?wheel:null
 for(const d of [book,wheel])if(d.open&&d!==target)d.close()
 if(!target||target.open)return
 if(target===book)turn(current)
 else {const f=wheel.querySelector('iframe');if(!f.src)f.src=document.querySelector('#external').href}
 target.showModal()
}
for(const d of [book,wheel]){
 d.querySelector('button').onclick=()=>d.close()
 d.onclose=()=>{if(location.hash==='#'+d.id){const hash=d===book?'#menu':'#offers';history.replaceState(null,'',hash);document.querySelector(hash).scrollIntoView()}}
}
window.addEventListener('hashchange',route)
route()
