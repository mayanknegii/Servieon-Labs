const $=s=>document.querySelector(s),nav=$('nav'),menu=$('#menu')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>{toggle(!nav.classList.contains('open'));if(nav.classList.contains('open'))nav.querySelector('a').focus()}
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggle(false)})
nav.onclick=e=>{if(e.target.closest('a')){toggle(false);more.open=false}}
document.onkeydown=e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}}
const more=$('details')
document.addEventListener('click',e=>{if(!more.contains(e.target))more.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape')more.open=false})
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
if($('.board')){
const cases=[
['Onboarding','A new hire starts Monday','Maya needs a laptop and an account before her first day.','HR submits Maya’s start date','Manager approves the equipment','IT prepares the laptop and account in parallel','Maya receives pickup instructions','Maya’s equipment is ready and her manager has a confirmation.'],
['IT support','The VPN won’t connect','Alex reports a connection error right before a customer call.','Capture the error message','AI suggests a matching help article','Alex follows the reset instructions','Confirm the VPN is working','Alex is back online. The ticket closes after Alex confirms the fix.'],
['Software access','A designer needs access','Sam needs a design tool for a new project.','Submit a request for a design license','Check stock and route the request','The team lead approves and IT assigns a seat','Notify Sam and log the assignment','Sam has access and the license inventory reflects the new seat.']]
const maps=[
['HR request','Approval','Set up laptop','Create account','Ready for Maya'],
['VPN ticket','AI search','Help article','User test','VPN restored'],
['Access request','Check stock','Team approval','Assign license','Access granted']]
const icons=['M5 3h10l4 4v14H5z M9 11h6m-6 5h4','M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z','M3 4h18v13H3z M7 21h10','M12 12a4 4 0 1 0-.01 0M4 21a8 7 0 0 1 16 0','M4 12l5 5 11-11']
let timer
const paths=['M200 44V128','M200 128H98Q72 128 72 154V197','M200 128H302Q328 128 328 154V197','M72 197V254Q72 278 96 278H200','M328 197V254Q328 278 304 278H200']
function choose(i){
clearInterval(timer)
const c=cases[i],split=i===0
document.querySelectorAll('.tabs button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
$('.copy h3').textContent=c[1]
const routes=split?paths:[paths[0],paths[1],'M72 197H328',paths[4]]
$('.map svg').innerHTML=routes.map(d=>'<path d="'+d+'" pathLength="1"/>').join('')
$('#nodes').innerHTML=maps[i].map((label,j)=>'<div class="node"><svg viewBox="0 0 24 24"><path d="'+icons[j]+'"/></svg>'+label+'</div>').join('')
function paint(k){
$('#story').textContent=k===4?c[7]:c[2]
$('#status').textContent=k===4?'Complete   /   04':k?'Step 0'+k+'   /   04':'Preview   /   04 steps'
$('#caption').textContent=k?c[k+2]:'Run the workflow to trace each step.'
document.querySelectorAll('.node').forEach((el,j)=>el.classList.toggle('lit',(split?[1,2,3,3,4]:[1,2,3,3,4])[j]<=k))
document.querySelectorAll('.map>svg path').forEach((el,j)=>el.classList.toggle('flow',(split?[2,3,3,4,4]:[2,3,3,4])[j]<=k))
}
let k=1
paint(k)
timer=setInterval(()=>{if(!document.hidden){k=k%4+1;paint(k)}},2000)
}
cases.forEach((c,i)=>{let b=document.createElement('button');b.textContent=c[0];b.onclick=()=>choose(i,true);$('.tabs').append(b)})
choose(['onboarding','support','access'].indexOf(new URLSearchParams(location.search).get('demo'))<0?0:['onboarding','support','access'].indexOf(new URLSearchParams(location.search).get('demo')))
}
if($('canvas')){
const canvas=$('canvas')
import('./studio.js').then(m=>m.start(canvas,()=>reduced)).catch(()=>$('.art small').hidden=true)
}
if($('dialog')){
const dialog=$('dialog')
$('#open').onclick=()=>dialog.showModal()
$('#close').onclick=()=>dialog.close()
$('form').onsubmit=e=>{e.preventDefault();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['Servieon Labs — Project brief\nWorkflow: '+$('input').value+'\nChallenge: '+$('textarea').value],{type:'text/plain'}));a.download='workflow-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
}
if($('.sky')){
let stars=[]
for(let i=0;i<310;i++)stars.push(Math.random()*100+'vw '+Math.random()*100+'vh '+Math.random()+'px rgba(192,209,255,'+Math.random()+')')
const spark=document.createElement('div');spark.style='width:1.4px;height:1.4px;border-radius:50%;box-shadow:'+stars.join(',')
$('.sky').append(spark)

}
