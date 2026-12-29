const book=document.querySelector('#flipbook'),wheel=document.querySelector('#wheel')
const reader=book.querySelector('iframe'),menuLink=document.querySelector('#fullmenu'),root=menuLink.href
document.querySelector('#jump').onsubmit=e=>{
 e.preventDefault()
 const n=document.querySelector('#number').valueAsNumber
 if(Number.isInteger(n)&&n>=1&&n<=31){reader.src=menuLink.href=n===1?root:root+n+'/';reader.focus()}
}
function route(){
 const target=location.hash==='#flipbook'?book:location.hash==='#wheel'?wheel:null
 for(const d of [book,wheel])if(d.open&&d!==target)d.close()
 if(!target||target.open)return
 if(target===book){if(!reader.src)reader.src=root}
 else {const f=wheel.querySelector('iframe');if(!f.src)f.src=document.querySelector('#external').href}
 target.showModal()
}
for(const d of [book,wheel]){
 d.querySelector('button').onclick=()=>d.close()
 d.onclose=()=>{if(location.hash==='#'+d.id){const hash=d===book?'#menu':'#offers';history.replaceState(null,'',hash);document.querySelector(hash).scrollIntoView()}}
}
window.addEventListener('hashchange',route)
route()
