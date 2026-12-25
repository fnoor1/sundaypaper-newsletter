const EDITION={"edition":"week-15","week":15,"nextWeek":16,"issuePath":"/2026/week-15/","teams":[{"id":1,"manager":"Farhan","name":"Cold Rome","record":"10–4","pf":"1,932.68","allplay":"77–49","playoff":"Semifinal","score":"129.14","oppScore":"","opponent":"","result":"Bye","nextOpponent":"Rob","chapter":4,"game":"story-04","intro":"Semifinal against Rob."},{"id":8,"manager":"Ameed","name":"Glock Purdy","record":"9–5","pf":"2,121.26","allplay":"93–33","playoff":"Semifinal","score":"176.78","oppScore":"","opponent":"","result":"Bye","nextOpponent":"Gianni","chapter":4,"game":"story-04","intro":"Semifinal against Gianni."},{"id":3,"manager":"Ivan","name":"ivan1265","record":"9–5","pf":"2,056.76","allplay":"79–47","playoff":"Fifth place","score":"105.78","oppScore":"147.10","opponent":"Gianni","result":"Loss","nextOpponent":"Kamar","chapter":3,"game":"story-03","intro":"Fifth place against Kamar."},{"id":4,"manager":"Rob","name":"AsianPersuasion","record":"9–5","pf":"1,850.56","allplay":"65–61","playoff":"Semifinal","score":"123.64","oppScore":"122.46","opponent":"Kamar","result":"Win","nextOpponent":"Farhan","chapter":2,"game":"story-02","intro":"Semifinal against Farhan."},{"id":6,"manager":"Kamar","name":"Glen Burnie Goons","record":"8–6","pf":"1,933.56","allplay":"72–54","playoff":"Fifth place","score":"122.46","oppScore":"123.64","opponent":"Rob","result":"Loss","nextOpponent":"Ivan","chapter":2,"game":"story-02","intro":"Fifth place against Ivan."},{"id":7,"manager":"Gianni","name":"Last Hope","record":"7–7","pf":"1,848.58","allplay":"56–70","playoff":"Semifinal","score":"147.10","oppScore":"105.78","opponent":"Ivan","result":"Win","nextOpponent":"Ameed","chapter":3,"game":"story-03","intro":"Semifinal against Ameed."},{"id":5,"manager":"Vi","name":"Voltron Fc","record":"6–8","pf":"1,803.22","allplay":"58–68","playoff":"Lower bracket","score":"87.86","oppScore":"124.28","opponent":"Ibrahim","result":"Loss","nextOpponent":"Cho","chapter":4,"game":"story-04","intro":"Lower bracket against Cho."},{"id":10,"manager":"Cho","name":"COKEHEADS","record":"5–9","pf":"1,755.44","allplay":"53–73","playoff":"Lower bracket","score":"131.02","oppScore":"168.94","opponent":"Raif","result":"Loss","nextOpponent":"Vi","chapter":4,"game":"story-04","intro":"Lower bracket against Vi."},{"id":2,"manager":"Raif","name":"WITERALLY GWIDDYIN ON EM🫨","record":"4–10","pf":"1,718.52","allplay":"45–81","playoff":"Lower bracket","score":"168.94","oppScore":"131.02","opponent":"Cho","result":"Win","nextOpponent":"Ibrahim","chapter":4,"game":"story-04","intro":"Lower bracket against Ibrahim."},{"id":9,"manager":"Ibrahim","name":"imalik","record":"3–11","pf":"1,601.62","allplay":"32–94","playoff":"Lower bracket","score":"124.28","oppScore":"87.86","opponent":"Vi","result":"Win","nextOpponent":"Raif","chapter":4,"game":"story-04","intro":"Lower bracket against Raif."}],"chapters":["1.18","Both defenses win","The return on Love","We picked both losers","The Semifinals","Farhan vs. Rob","Ameed vs. Gianni","Twelve yards"]};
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
