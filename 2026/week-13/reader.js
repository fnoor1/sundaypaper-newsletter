const EDITION={"edition": "week-13", "week": 13, "nextWeek": 14, "issuePath": "/2026/week-13/", "teams": [{"id": 8, "manager": "Ameed", "name": "Glock Purdy", "record": "9–4", "pf": "2,015.18", "allplay": "92–25", "playoff": "Clinched", "score": "149.72", "oppScore": "134.04", "opponent": "Ivan", "result": "Win", "nextOpponent": "Raif", "chapter": 4, "game": "story-04", "intro": "Seed 1 entering the final week of the regular season."}, {"id": 3, "manager": "Ivan", "name": "ivan1265", "record": "9–4", "pf": "1,930.28", "allplay": "76–41", "playoff": "Clinched", "score": "134.04", "oppScore": "149.72", "opponent": "Ameed", "result": "Loss", "nextOpponent": "Farhan", "chapter": 4, "game": "story-04", "intro": "Seed 2 entering the final week of the regular season."}, {"id": 1, "manager": "Farhan", "name": "Cold Rome", "record": "9–4", "pf": "1,803.10", "allplay": "72–45", "playoff": "Clinched", "score": "121.66", "oppScore": "118.26", "opponent": "Cho", "result": "Win", "nextOpponent": "Ivan", "chapter": 3, "game": "story-03", "intro": "Seed 3 entering the final week of the regular season."}, {"id": 4, "manager": "Rob", "name": "AsianPersuasion", "record": "8–5", "pf": "1,710.40", "allplay": "59–58", "playoff": "Clinched", "score": "105.68", "oppScore": "139.30", "opponent": "Kamar", "result": "Loss", "nextOpponent": "Ibrahim", "chapter": 5, "game": "story-05", "intro": "Seed 4 entering the final week of the regular season."}, {"id": 6, "manager": "Kamar", "name": "Glen Burnie Goons", "record": "7–6", "pf": "1,776.62", "allplay": "64–53", "playoff": "Alive", "score": "139.30", "oppScore": "105.68", "opponent": "Rob", "result": "Win", "nextOpponent": "Vi", "chapter": 5, "game": "story-05", "intro": "Seed 5 entering the final week of the regular season."}, {"id": 7, "manager": "Gianni", "name": "Rock for brains", "record": "7–6", "pf": "1,735.84", "allplay": "54–63", "playoff": "Alive", "score": "90.72", "oppScore": "88.40", "opponent": "Vi", "result": "Win", "nextOpponent": "Cho", "chapter": 2, "game": "story-02", "intro": "Seed 6 entering the final week of the regular season."}, {"id": 5, "manager": "Vi", "name": "Voltron Fc", "record": "6–7", "pf": "1,656.90", "allplay": "51–66", "playoff": "Alive", "score": "88.40", "oppScore": "90.72", "opponent": "Gianni", "result": "Loss", "nextOpponent": "Kamar", "chapter": 2, "game": "story-02", "intro": "Seed 7 entering the final week of the regular season."}, {"id": 10, "manager": "Cho", "name": "COKEHEADS", "record": "4–9", "pf": "1,628.44", "allplay": "49–68", "playoff": "Eliminated", "score": "118.26", "oppScore": "121.66", "opponent": "Farhan", "result": "Loss", "nextOpponent": "Gianni", "chapter": 3, "game": "story-03", "intro": "Seed 8 entering the final week of the regular season."}, {"id": 2, "manager": "Raif", "name": "WITERALLY GWIDDYIN ON EM🫨", "record": "3–10", "pf": "1,528.08", "allplay": "36–81", "playoff": "Eliminated", "score": "141.48", "oppScore": "102.48", "opponent": "Ibrahim", "result": "Win", "nextOpponent": "Ameed", "chapter": 6, "game": "story-06", "intro": "Seed 9 entering the final week of the regular season."}, {"id": 9, "manager": "Ibrahim", "name": "imalik", "record": "3–10", "pf": "1,510.48", "allplay": "32–85", "playoff": "Eliminated", "score": "102.48", "oppScore": "141.48", "opponent": "Raif", "result": "Loss", "nextOpponent": "Rob", "chapter": 6, "game": "story-06", "intro": "Seed 10 entering the final week of the regular season."}], "chapters": ["Gianni by 2.32.", "Barner brought him back", "Charbonnet scores 26.50", "Ameed takes first", "Kamar gets Week 4 back", "Jefferson scores 40.90", "Three teams, two places", "What gets you in"]};
const mode=document.getElementById('mode'),desk=document.getElementById('team-desk'),choices=document.getElementById('team-choices'),ticket=document.getElementById('personal-ticket'),invite=document.getElementById('ticket-invite');
const STORE='sundaypaper:'+EDITION.edition+':';
const storageKey=key=>key==='team'?'sundaypaper:2026:team':STORE+key;
const readStore=(key)=>{try{return localStorage.getItem(storageKey(key))}catch{return null}};
const writeStore=(key,value)=>{try{localStorage.setItem(storageKey(key),value);return true}catch{return false}};
const safe=(value)=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const phone=matchMedia('(max-width:850px)');
const phoneMenu=document.querySelector('.phone-chapters'),phoneTools=document.querySelector('.phone-tools');
const featureNav=document.querySelector('.edition-entry');
const featureHome=document.createComment('Edition links'),deskHome=document.createComment('Team desk');
featureNav.before(featureHome);desk.before(deskHome);
const autoOpened=new Set(),phoneOpened=new Set();
document.querySelectorAll('.story-details').forEach(panel=>panel.open=false);
function setReading(reading){
 reading=reading&&!phone.matches;
 document.body.classList.toggle('reading',reading);
 mode.setAttribute('aria-pressed',String(reading));mode.textContent=reading?'Design view':'Articles';
 if(reading){document.querySelectorAll('.story-details').forEach(panel=>{if(!panel.open)autoOpened.add(panel.id);panel.open=true;});}
 else{for(const id of autoOpened)document.getElementById(id).open=false;autoOpened.clear();}
 if(phone.matches)document.querySelectorAll('.story-details').forEach(panel=>panel.open=true);
}
function syncPhoneLayout(){
 document.body.classList.toggle('immersive',phone.matches);
 if(phone.matches){
  phoneTools.append(featureNav,desk);
  document.querySelectorAll('.story-details').forEach(panel=>{if(!panel.open||autoOpened.has(panel.id))phoneOpened.add(panel.id);panel.open=true;});
 }else{
  featureHome.after(featureNav);deskHome.after(desk);
  for(const id of phoneOpened)if(!document.body.classList.contains('reading'))document.getElementById(id).open=false;
  phoneOpened.clear();phoneMenu.open=false;
 }
}
function closePhoneContents(){if(phone.matches)phoneMenu.open=false;}
function openStory(num,anchor){
 closePhoneContents();
 beginReading(document.getElementById('page-'+String(num).padStart(2,'0')));
 const panel=document.getElementById('story-'+String(num).padStart(2,'0'));panel.open=true;
 const target=(anchor&&document.getElementById(anchor))||panel;
 target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
}
function openPrintedPage(num){
 closePhoneContents();
 beginReading(document.getElementById('page-'+String(num).padStart(2,'0')));
 const page=document.getElementById('page-'+String(num).padStart(2,'0'));
 const figure=page.querySelector('.artwork');
 figure.tabIndex=-1;figure.focus({preventScroll:true});figure.scrollIntoView({block:'start'});
}
document.querySelectorAll('.story-details').forEach(panel=>panel.addEventListener('toggle',()=>{panel.querySelector('.story-action').textContent=panel.open?'Story open':'Full story';panel.querySelector('.story-chevron').textContent=panel.open?'−':'＋';}));
document.querySelectorAll('[data-close-story]').forEach(button=>button.addEventListener('click',()=>{const panel=document.getElementById('story-'+button.dataset.closeStory);panel.open=false;panel.closest('article').scrollIntoView({block:'start'});panel.querySelector('summary').focus({preventScroll:true});}));
syncPhoneLayout();
setReading(false); // Desktop starts with the designed issue; phones read the open paper.
document.querySelector('.edition-primary').addEventListener('click',event=>{if(!phone.matches){event.preventDefault();openStory(2);}});
mode.addEventListener('click',()=>{setReading(!document.body.classList.contains('reading'));const current=document.querySelector('nav a[aria-current="true"]');if(current)document.querySelector(current.getAttribute('href')).scrollIntoView({block:'start'});});
function renderTicket(id){const t=EDITION.teams.find(t=>t.id===Number(id));if(!t)return;ticket.hidden=false;choices.hidden=true;desk.querySelector('.team-notice').hidden=true;invite.innerHTML=`Your Week ${EDITION.week} receipt <span aria-hidden="true">↗</span>`;ticket.innerHTML=`<span class="ticket-owner">${safe(t.manager)} · Week ${EDITION.week} receipt</span><h2>${safe(t.name)}</h2><div class="ticket-record">${safe(t.record)} · ${safe(t.pf)} PF</div><div class="ticket-score">${safe(t.score)} <span>/ ${safe(t.result)}</span></div><p>Opponent: ${safe(t.opponent)}, ${safe(t.oppScore)}.</p><p class="ticket-metrics">ALL-PLAY ${safe(t.allplay)}<br>PLAYOFF STATUS ${typeof t.playoff==="number"?t.playoff+"%":safe(t.playoff)}</p><p><b>Next:</b> ${safe(t.nextOpponent)} · Week ${EDITION.nextWeek}</p><p>${safe(t.intro)}</p><a href="#page-${String(t.chapter).padStart(2,'0')}" data-story="${safe(t.game)}">Read your game story →</a><a href="#page-${String(t.chapter).padStart(2,'0')}" data-design="true">See the designed recap →</a><a data-profile href="/season/?manager=${encodeURIComponent(t.manager)}#managers">${safe(t.manager)}’s season →</a><button type="button" id="change-team">Change or forget team</button><p class="ticket-note">All-play is a hypothetical score comparison. <a href="methodology.html">Scoring and tiebreak rules</a>.</p>`;writeStore('team',String(t.id));ticket.querySelector('[data-story]').addEventListener('click',event=>{event.preventDefault();setReading(false);openStory(t.chapter,t.game);});ticket.querySelector('[data-design]').addEventListener('click',event=>{setReading(false);if(phone.matches){event.preventDefault();openPrintedPage(t.chapter);}});document.getElementById('change-team').addEventListener('click',()=>{try{localStorage.removeItem(storageKey('team'));localStorage.removeItem(STORE+'team')}catch{}
ticket.hidden=true;choices.hidden=false;desk.querySelector('.team-notice').hidden=false;invite.focus();invite.innerHTML="Pull your team's ticket <span aria-hidden='true'>↗</span>";});}
document.querySelectorAll('[data-team]').forEach(button=>button.addEventListener('click',()=>renderTicket(button.dataset.team)));
const savedTeam=EDITION.teams.find(t=>t.id===Number(readStore('team')));if(savedTeam){renderTicket(savedTeam.id);desk.open=false;invite.innerHTML='Back for '+safe(savedTeam.name)+'? <span aria-hidden="true">↗</span>';}
const resume=document.getElementById('resume'),desktopResume=document.getElementById('desktop-resume');
const savedChapter=Number(readStore('chapter'));
const chapterForTarget=target=>target?.closest('.page')||target?.querySelector?.('.page');
const initialTarget=location.hash&&document.getElementById(location.hash.slice(1));
let readingIntent=Boolean(initialTarget),scrollIntent=false;
function hideResume(){resume.hidden=true;desktopResume.hidden=true;}
if(!initialTarget&&savedChapter>1&&savedChapter<=EDITION.chapters.length){
 const hash='#page-'+String(savedChapter).padStart(2,'0');
 for(const link of [resume,desktopResume]){
  link.hidden=false;link.href=hash;link.textContent='Continue at '+EDITION.chapters[savedChapter-1]+' →';
  link.addEventListener('click',event=>{
   if(event.button!==0||event.metaKey||event.shiftKey||event.altKey||event.ctrlKey)return;
   event.preventDefault();
   history.pushState(null,'',hash);
   closePhoneContents();
   const target=document.getElementById(hash.slice(1));
   beginReading(target);target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
  });
 }
}
function beginReading(target){
 readingIntent=true;hideResume();
 const page=chapterForTarget(target);if(page)writeStore('chapter',String(Number(page.id.slice(-2))));
}
function ignoresReadingIntent(target){return target instanceof Element&&Boolean(target.closest('dialog,input,textarea,select,[contenteditable="true"]'));}
// A passive landing must not replace yesterday's checkpoint with the cover.
// Only navigation or an actual reading gesture authorizes subsequent writes.
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#"]');
 if(!link||ignoresReadingIntent(link)||link.hasAttribute('data-open-team'))return;
 const target=document.getElementById(link.hash.slice(1));if(target)beginReading(target);
});
document.addEventListener('wheel',event=>{
 if(!ignoresReadingIntent(event.target)&&!event.target.closest('.phone-chapters,.sidebar')&&event.deltaY!==0)scrollIntent=true;
},{passive:true});
document.addEventListener('touchmove',event=>{
 if(!ignoresReadingIntent(event.target)&&!event.target.closest('.phone-chapters,.sidebar'))scrollIntent=true;
},{passive:true});
document.addEventListener('keydown',event=>{
 if(ignoresReadingIntent(event.target)||event.target.closest('button,summary,a'))return;
 if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(event.key))scrollIntent=true;
});
// Pointer dragging the root scrollbar is also an intentional reading scroll.
document.addEventListener('pointerdown',event=>{
 if(event.target===document.documentElement&&event.clientX>=document.documentElement.clientWidth)scrollIntent=true;
});
addEventListener('scroll',()=>{
 if(scrollIntent){beginReading();scrollIntent=false;}
 syncCurrentChapter();
},{passive:true});
const links=[...document.querySelectorAll('.chapter-links a[data-page]')];
const chapterPages=[...document.querySelectorAll('.page')];
const nativeChapters=CSS.supports('scroll-target-group: auto')&&CSS.supports('selector(:target-current)');
let currentChapter;
function setCurrentChapter(page,fallback=false){
 const num=Number(page.id.slice(-2));
 for(const link of links){const active=link.hash==='#'+page.id;link.classList.toggle('chapter-fallback',fallback&&active);if(active)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');}
 if(readingIntent)writeStore('chapter',String(num));
 if(currentChapter===num)return;
 currentChapter=num;
 document.getElementById('chapter-position').textContent=String(num).padStart(2,'0')+' / 08 · '+EDITION.chapters[num-1];
}
function syncCurrentChapter(){
 // Contents expansion and modal inspection are UI, not a new reading position.
 // In particular, WebKit scroll anchoring can move the page while the menu opens.
 if((phone.matches&&phoneMenu.open)||document.getElementById('page-inspector')?.open)return;
 // Hidden desktop navigation and closed phone details have no rendered native markers.
 const marker=!phone.matches&&nativeChapters&&links.find(link=>link.getClientRects().length&&link.matches(':target-current'));
 if(marker){setCurrentChapter(document.getElementById(marker.hash.slice(1)));return;}
 const padding=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||100;
 const sticky=phoneMenu.querySelector('summary').getBoundingClientRect();
 const readingLine=phone.matches?Math.max(padding,sticky.bottom):padding;
 let page=chapterPages[0];
 for(const candidate of chapterPages){const margin=parseFloat(getComputedStyle(candidate).scrollMarginTop)||0;if(candidate.getBoundingClientRect().top>readingLine+margin+1)break;page=candidate;}
 setCurrentChapter(page,true);
}
// The observer covers unsupported browsers and the closed phone chapter menu.
const observer=new IntersectionObserver(syncCurrentChapter,{rootMargin:'-100px 0px -65% 0px',threshold:[0,.05,.15,.3,.5,.75,1]});
chapterPages.forEach(page=>observer.observe(page));
document.addEventListener('scrollend',syncCurrentChapter);
addEventListener('resize',syncCurrentChapter);
addEventListener('load',syncCurrentChapter);
document.querySelector('.phone-chapters').addEventListener('toggle',()=>requestAnimationFrame(syncCurrentChapter));
document.querySelectorAll('.phone-chapters .chapter-links a').forEach(link=>link.addEventListener('click',()=>{
 closePhoneContents();
 setCurrentChapter(document.getElementById(link.hash.slice(1)),true);
}));
requestAnimationFrame(syncCurrentChapter);
function imageFailed(img){
 const page=img.closest('.page');if(page)page.classList.add('image-failed');
 const msg=document.createElement('p');msg.className='error';msg.textContent='This page image could not load. The story is available below.';
 img.replaceWith(msg);
}
document.querySelectorAll('.artwork img').forEach(img=>{
 img.addEventListener('error',()=>imageFailed(img),{once:true});
 if(img.complete&&img.naturalWidth===0)imageFailed(img);
});
const inspector=document.getElementById('page-inspector');
if(typeof inspector?.showModal==='function'){
 const canvas=inspector.querySelector('.inspector-canvas'),size=document.getElementById('inspector-size');
 const help=document.getElementById('inspector-help'),status=document.getElementById('inspector-status');
 const image=document.createElement('img');image.decoding='async';canvas.append(image);
 function setFullSize(full){
  canvas.classList.toggle('fit-page',!full);size.setAttribute('aria-pressed',String(full));size.textContent=full?'Fit page':'Full size';
  help.textContent=full?'Full size. Scroll to inspect the page in any direction.':'Fit to view. Choose Full size to read the original labels.';
  canvas.scrollTo(0,0);
 }
 image.addEventListener('load',()=>{status.textContent='';image.hidden=false;});
 image.addEventListener('error',()=>{image.hidden=true;status.textContent='The full-resolution page could not load. Close to keep reading, or try the original PNG link.';});
 function inspectPage(event){
  if(event instanceof MouseEvent&&(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey))return;
  const trigger=event.currentTarget,num=Number(trigger.dataset.inspectPage);
  const original=document.querySelector('#page-'+String(num).padStart(2,'0')+' .artwork > a');
  event.preventDefault();
  document.getElementById('inspector-title').textContent='Page '+String(num).padStart(2,'0')+' · '+EDITION.chapters[num-1];
  document.getElementById('inspector-original').href=original.href;
  image.hidden=true;status.textContent='Loading the original page…';image.alt='Full-resolution page '+num+' · '+EDITION.chapters[num-1];
  setFullSize(true);image.src=original.href;
  // Safari pointer activation need not focus a button. Establish the visible
  // invoker first so the native dialog can return focus to that exact control.
  trigger.focus({preventScroll:true});inspector.showModal();canvas.scrollTo(0,0);
 }
 document.querySelectorAll('[data-inspect-page]').forEach(trigger=>{
  trigger.addEventListener('click',inspectPage);trigger.setAttribute('aria-haspopup','dialog');
  if(trigger.tagName==='BUTTON')trigger.hidden=false;
 });
 document.querySelectorAll('.inspect-fallback').forEach(link=>link.hidden=true);
 size.addEventListener('click',()=>setFullSize(canvas.classList.contains('fit-page')));
 if(!('closedBy' in HTMLDialogElement.prototype)){
  const outside=event=>{const r=inspector.getBoundingClientRect();return event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom;};
  let pressedOutside=false;
  inspector.addEventListener('pointerdown',event=>{pressedOutside=outside(event);});
  inspector.addEventListener('pointerup',event=>{if(pressedOutside&&outside(event))inspector.close();pressedOutside=false;});
 }
 inspector.addEventListener('close',()=>{inspector.returnValue='';});
}
phone.addEventListener('change',()=>{syncPhoneLayout();setReading(false);requestAnimationFrame(syncCurrentChapter);});
const receiptIssuePath=EDITION.issuePath;
const receiptIssueLabel=`Sunday Paper · First Take $2026 · Week ${EDITION.week}`;

// Receipt links preserve the artwork and open only the related native story.
document.querySelectorAll('[data-receipt-story]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();setReading(false);openStory(Number(link.dataset.receiptChapter),link.dataset.receiptStory);}));
document.querySelectorAll('[data-copy-receipt]').forEach(button=>{button.hidden=false;button.addEventListener('click',async()=>{
 const card=button.closest('.receipt'),status=card.querySelector('.receipt-copy-status'),fallback=card.querySelector('.receipt-copy-fallback');
 const quote=card.querySelector('blockquote').innerText;
 const permanent=new URL(receiptIssuePath,'https://sundaypaper.me/');permanent.hash=card.id;
 const text=receiptIssueLabel+'\n'+card.querySelector('h3').textContent+':\n“'+quote+'”\n'+card.querySelector('.receipt-status').textContent+'\n'+card.querySelector('.receipt-result').textContent+'\n'+card.querySelector('.receipt-response').textContent+'\n'+card.querySelector('.receipt-date').textContent+'\n'+permanent.href;
 button.disabled=true;
 try{if(!navigator.clipboard)throw new Error('Clipboard unavailable');await navigator.clipboard.writeText(text);fallback.hidden=true;status.textContent='Receipt copied. You choose where to share it.';}
 catch{fallback.hidden=false;const field=fallback.querySelector('textarea');field.value=text;field.focus();field.select();status.textContent='Copy the receipt from the field below.';}
 finally{button.disabled=false;}
});});

document.body.classList.add('section-index-ready');
document.querySelector('[data-open-team]').addEventListener('click',event=>{event.preventDefault();if(phone.matches)phoneMenu.open=true;desk.open=true;invite.scrollIntoView({block:'nearest'});invite.focus({preventScroll:true});});
document.querySelector('[data-open-playoffs]').addEventListener('click',event=>{event.preventDefault();setReading(false);openStory(7);});

phoneMenu.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#"]');
 if(link&&!link.hasAttribute('data-open-team'))closePhoneContents();
});



// Keep shared stories attached to their dated edition after the homepage changes.
function revealStory(){
 const panel=document.getElementById(location.hash.slice(1));
 if(!panel?.matches('.story-details'))return;
 panel.open=true;
 const article=panel.closest('article');
 article.tabIndex=-1;
 article.focus({preventScroll:true});
 article.scrollIntoView({block:'start',behavior:'instant'});
}
addEventListener('hashchange',revealStory);
revealStory();
document.querySelectorAll('[data-copy-story]').forEach(button=>{
 const permanent=button.previousElementSibling,status=button.nextElementSibling;
 if(!navigator.clipboard?.writeText)return;
 permanent.hidden=true;
 button.hidden=false;
 button.addEventListener('click',async()=>{
  try{
   await navigator.clipboard.writeText(new URL(permanent.getAttribute('href'),'https://sundaypaper.me').href);
   status.textContent='Copied';
  }catch{
   permanent.hidden=false;
   button.hidden=true;
   status.textContent='Use the story link to share.';
   permanent.focus();
  }
 });
});
