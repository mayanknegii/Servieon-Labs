(()=>{
const all=s=>Array.from(document.querySelectorAll(s))
const slides=all('.slide'),dots=all('.dots button'),show=document.querySelector('.showcase')
if(show){
 let i=0,hold=false,visible=false
 function select(n){
 i=(n+slides.length)%slides.length
 slides.forEach((s,j)=>{s.hidden=j!==i;dots[j].setAttribute('aria-pressed',j===i)})
 }
 select(0)
 dots.forEach((d,j)=>d.onclick=()=>select(j))
 const [prev,next]=all('.controls>button')
 prev.onclick=()=>select(i-1);next.onclick=()=>select(i+1)
 show.onmouseenter=()=>hold=true;show.onmouseleave=()=>hold=false
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(show)
 if(!reduced)setInterval(()=>{if(visible&&!hold&&!document.hidden&&!show.contains(document.activeElement))select(i+1)},8000)
}
const search=document.querySelector('.finder input')
if(search)search.oninput=()=>{const cards=all('.cards a');cards.forEach(a=>a.hidden=!(a.textContent+" "+a.pathname).toLowerCase().includes(search.value.trim().toLowerCase()));document.querySelector('#empty').hidden=cards.some(a=>!a.hidden)}
const progress=document.querySelector('#progress'),sculpt=document.querySelector('.sculpt'),chapters=all('.chapter'),anchors=all('aside a')
function refresh(){
 const top=window.scrollY
 progress.style.transform='scaleX('+Math.min(1,top/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'
 document.body.classList.toggle('scrolled',top>60)
 if(sculpt&&!reduced)sculpt.style.setProperty('--shift',Math.min(top*.14,76)+'px')
 let at=0
 chapters.forEach((el,j)=>{if(el.getBoundingClientRect().top<innerHeight*.5)at=j})
 anchors.forEach((el,j)=>el.classList.toggle('current',j===at))
}
refresh();addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh)
if(!reduced){
 const appear=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');appear.unobserve(e.target)}}),{rootMargin:'0px 0px 40px'})
 all('.chapter,.cards a,.upnext,.showcase,.demo,#about,.word,#contact h2').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal');appear.observe(el)}})
 all('.cards a,.demo').forEach(el=>el.onpointermove=e=>{const b=el.getBoundingClientRect();el.style.setProperty('--x',e.clientX-b.left+'px');el.style.setProperty('--y',e.clientY-b.top+'px')})
}
})()
