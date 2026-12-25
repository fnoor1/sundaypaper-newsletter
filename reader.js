const EDITION={"issuePath":"/2026/week-15/"};
;(()=>{
'use strict'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const stage=$('#theater'),film=$('video'),chapter=$('#chapter'),menu=$('#contents'),root=document.documentElement
const cuts=Array.from(chapter.options,o=>Number(o.value))
const returnButton=$('#continue')
const playURL='/2026/week-15/assets/semifinals.mp4'
let origin=null,returnY=0,request=0
function closeMenu(){menu.open=false}
document.addEventListener('click',ev=>{if(!ev.target.closest('#contents')||ev.target.closest('#contents a'))closeMenu()})
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&menu.open){closeMenu();$('summary').focus()}})
function returnToPaper(){
 if(!stage.open)return
 ++request
 film.pause()
 stage.close()
 root.classList.remove('in-film')
 if(origin)origin.focus({preventScroll:true});window.scrollTo(0,returnY)
}
function launch(t){
 const id=++request
 returnButton.hidden=true
 $('.fallback').hidden=true
 if(!film.getAttribute('src')){if(film.dataset.poster)film.poster=film.dataset.poster;film.src=playURL}
 chapter.selectedIndex=Math.max(0,cuts.filter(s=>s<=t+.03).length-1)
 film.currentTime=t
 if(film.readyState===0)film.addEventListener('loadedmetadata',()=>{
   if(request===id&&Math.abs(film.currentTime-t)>.24)film.currentTime=t
 },{once:true})
 const p=film.play()
 if(p)p.catch(err=>{if(id===request&&err.name!=='AbortError')$('.fallback').hidden=false})
}
all('[data-play]').forEach(a=>a.addEventListener('click',e=>{
 if(e.metaKey||e.shiftKey||e.ctrlKey||e.altKey||!stage.showModal)return
 e.preventDefault();closeMenu()
 origin=a;returnY=window.scrollY;stage.showModal();root.classList.add('in-film')
 launch(Number(a.dataset.play))
}))
$('#done').onclick=returnToPaper
stage.addEventListener('cancel',e=>{e.preventDefault();returnToPaper()})
chapter.onchange=()=>launch(Number(chapter.value))
film.addEventListener('error',()=>{$('.fallback').hidden=false})
film.addEventListener('ended',()=>{returnButton.hidden=false})
film.addEventListener('play',()=>{returnButton.hidden=true})
film.addEventListener('timeupdate',()=>{
 if(!stage.open||film.seeking||document.activeElement===chapter)return
 let i=cuts.length-1
 while(i&&cuts[i]>film.currentTime)i--
 chapter.selectedIndex=i
})
returnButton.onclick=()=>{returnToPaper();location.hash='page-06'}
window.addEventListener('pagehide',returnToPaper)
function defense(n){
 all('[data-add]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.add)===n))
 $('#rob').textContent=((11764+n*100)/100).toFixed(2)
 const x=n*100-482
 $('#delta').textContent=(x>0?'+':'−')+(Math.abs(x)/100).toFixed(2)
 $('#def-note').textContent=({0:'Monday night · Rob needs 4.83 to win outright.',5:'What if · Houston puts Rob ahead by 0.18.',6:'Final · Rob advances by 1.18.'})[n]
 const board=$('.board');board.classList.remove('change');void board.offsetWidth;board.classList.add('change')
}
all('[data-add]').forEach(b=>b.onclick=()=>defense(Number(b.dataset.add)))
const field=$('#yards')
function yards(){
 const n=Number(field.value),delta=n*10-118
 $('#newscore').textContent='Kamar '+((12246+10*n)/100).toFixed(2)
 $('#gain').textContent='+'+n+' yd'
 $('#ruling').textContent=(n?'What if':'Actual final')+' · Kamar '+(delta>0?'wins':'loses')+' by '+(Math.abs(delta)/100).toFixed(2)+'.'
 field.style.setProperty('--distance',100*n/12+'%')
 field.setAttribute('aria-valuetext',n+' extra yards')
}
field.addEventListener('input',yards);yards()
let busy=false
const pages=all('section.page'),links=all('.running a')
function mark(){
 busy=false
 const i=pages.filter(p=>p.getBoundingClientRect().top<innerHeight*.42).length-1
 links.forEach((a,j)=>{if(j===i)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 $('.progress').style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,root.scrollHeight-innerHeight)))+')'
}
function update(){if(!busy){busy=true;requestAnimationFrame(mark)}}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);addEventListener('load',update);update()

const mode=$('#textmode')
function setReading(on){
 root.classList.toggle('text',on)
 mode.textContent=on?'Show photos':'Text view'
 mode.setAttribute('aria-pressed',String(on))
}
setReading(false)
mode.hidden=false
mode.onclick=()=>{setReading(!root.classList.contains('text'));closeMenu()}
let toastTimer
for(const btn of all('[data-copy-story],[data-copy-receipt]')){
 btn.hidden=false
 btn.onclick=async()=>{
   const link=location.origin+EDITION.issuePath+'#'+(btn.dataset.copyStory||btn.dataset.copyReceipt)
   try{await navigator.clipboard.writeText(link);$('#copy-status').textContent='Link copied';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#copy-status').textContent='',1800)}
   catch{window.prompt('Copy this link',link)}
 }
}
function expand(){
 const el=document.getElementById(location.hash.slice(1))
 const d=el?.closest('.story-details')||el?.querySelector('.story-details')
 if(d&&!d.open){d.open=true;el.scrollIntoView()}
 if(el?.id==='film')$('#story-05').open=true
}
addEventListener('hashchange',expand)
expand()
document.addEventListener('click',e=>{
 const fragment=e.target.closest('a[href^="#"]')?.hash
 const section=fragment&&document.getElementById(fragment.slice(1))
 if(section?.matches('.page'))section.querySelector('.story-details').open=true
})

})()
