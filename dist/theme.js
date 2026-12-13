(()=>{
const root=document.documentElement,key='servieon-theme'
function set(value){
 const light=value==='light'
 root.dataset.theme=light?'light':'dark'
 const b=document.querySelector('#theme')
 if(b){b.title='Switch to '+(light?'dark':'light')+' mode';b.setAttribute('aria-label',b.title)}
}
function restore(){try{set(localStorage.getItem(key))}catch{set(root.dataset.theme)}}
restore()
addEventListener('pageshow',restore)
addEventListener('storage',e=>{if(e.key===key)restore()})
document.addEventListener('DOMContentLoaded',()=>{
 set(root.dataset.theme)
 document.querySelector('#theme').onclick=()=>{
 set(root.dataset.theme==='light'?'dark':'light')
 try{localStorage.setItem(key,root.dataset.theme)}catch{}
 }
})
})()
