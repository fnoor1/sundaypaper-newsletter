'use strict'
const $=id=>document.getElementById(id)
const endpoint='https://sunday-paper-desk.fnoor1business.workers.dev/desk'
let data,catalog,key,expiry,expanded=false,version=0
const count=(n,word)=>n+' '+word+(n===1?'':'s')
const dayName=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{timeZone:'America/New_York',weekday:'short',month:'short',day:'numeric'})
const make=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el}
function row(label,value,root){
  const line=make('div','')
  line.className='row'
  line.append(make('div',label),make('b',value))
  root.append(line)
}
function draw(){
  const length=+$('period').value
  const days=data.days.slice(0,length)
  const total=list=>list.reduce((v,d)=>v+d.visits,0)
  const visits=total(days)
  const sums={}
  for(const day of days)for(const [path,events] of Object.entries(day.counts)){
    const line=sums[path]??={}
    for(const [name,n] of Object.entries(events))line[name]=(line[name]||0)+n
  }
  const all=name=>Object.values(sums).reduce((n,r)=>n+(r[name]||0),0)
  $('visits').textContent=count(visits,'visit')
  const prior=total(data.days.slice(length,length*2))
  let compare=count(all('view'),'page view')+' across the site.'
  if(length===7 && prior && data.days[13].day>=catalog.launch){
    const delta=visits-prior
    compare+=' '+(delta?Math.abs(delta)+(delta>0?' more':' fewer')+' visits than':'Same number of visits as')+' the previous week.'
  }else if(days.at(-1).day<catalog.launch) compare+=' Counting started '+dayName(catalog.launch)+'.'
  $('compare').textContent=compare
  $('plot').replaceChildren()
  $('chartTitle').textContent=length===1?'Today so far':'Daily visits · select a day'
  const high=Math.max(1,...days.map(d=>d.visits))
  for(const d of days.slice().reverse()){
    const btn=make('button',''),bar=make('i','')
    const text=dayName(d.day)+' · '+(d.day<catalog.launch?'Before launch':count(d.visits,'visit'))
    btn.setAttribute('aria-label',text)
    btn.title=text
    btn.onclick=()=>{
      for(const b of $('plot').children)b.setAttribute('aria-pressed',String(b===btn))
      $('detail').textContent=text
    }
    bar.style.height=(d.visits/high*100)+'%'
    if(!d.visits)bar.style.background=d.day<catalog.launch?'transparent':'#817a72'
    btn.append(bar)
    $('plot').append(btn)
  }
  $('plot').lastChild.click()
  const id=$('week').value,issue=catalog.issues[id],r=sums[id]||{}
  const opens=r.view||0,engaged=r.engaged||0,last=r.last||0
  $('cover').href='/'+id+'/'
  $('art').src=issue.image
  $('headline').textContent=issue.title
  $('take').textContent=!opens?'No opens recorded for this edition yet.':!engaged?'The paper was opened, but no one logged 30 active seconds yet.':
    engaged+' of '+opens+' opens included at least 30 seconds of active reading.'
  $('reach').replaceChildren()
  for(const [name,n] of [['Paper opens',opens],['Active for 30 seconds',engaged],['Reached the last story',last]]){
    row(name,n,$('reach'))
    const bar=make('div',''),fill=make('i','')
    bar.className='bar'
    fill.style.width=Math.min(100,n/Math.max(1,opens)*100)+'%'
    if(!n)fill.className='zero'
    bar.append(fill)
    $('reach').append(bar)
  }
  const seconds=opens?Math.round(30*(r.time||0)/opens):0
  $('time').textContent=(seconds?'About '+Math.floor(seconds/60)+'m '+seconds%60+'s of measured reading per open. ':'')+
    (opens<10?'Small sample. Wait for more opens before drawing conclusions.':'Reaching the last story can include skips.')
  const items=issue.stories.map((story,i)=>({...story,n:r['p'+(i+1)]||0})).sort((a,b)=>b.n-a.n)
  $('explain').textContent=items[0]?.n?'Views count after three seconds on screen. Tap a headline to revisit it.':'No story has registered three seconds on screen yet.'
  $('stories').replaceChildren()
  for(const story of items.slice(0,expanded?items.length:5)){
    const li=make('li',''),a=make('a',story.title)
    li.className='row'
    a.href='/'+id+'/#'+story.anchor
    li.append(a,make('b',story.n))
    $('stories').append(li)
  }
  $('more').hidden=items.length<=5
  $('more').textContent=expanded?'Show top five':'Show all '+items.length+' stories'
  const labels={home:'Front page',archive:'Issue library',season:'Season desk','six-seats':'Six Seats',playoffs:'Playoffs',methodology:'Methodology',other:'Other pages'}
  $('routes').replaceChildren()
  for(const [path,v] of Object.entries(sums).filter(([,v])=>v.view).sort((a,b)=>b[1].view-a[1].view))
    row(labels[path]||path.replace('/week-',' · Week '),count(v.view,'view'),$('routes'))
  $('extras').textContent=count(all('pdf'),'PDF click')+' · '+count(all('film'),'film play')
  $('stamp').textContent='Updated '+new Date(data.asOf).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZone:'America/New_York'})+' ET'
}
function exitDesk(){
  version++
  clearTimeout(expiry)
  key=data=undefined
  location.replace(location.pathname)
}
async function load(password){
  const request=++version
  $('message').textContent=$('notice').textContent=''
  $('enter').disabled=$('refresh').disabled=true
  $('enter').textContent='Signing in…'
  try{
    const result=await fetch(endpoint,{method:'POST',headers:{Authorization:'Bearer '+password},credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)})
    if(result.status===401){$('message').textContent='Password didn’t match. Please try again.';return}
    if(!result.ok)throw Error()
    const fresh=await result.json()
    if(!catalog){
      catalog=await fetch('issues.json',{cache:'no-store'}).then(r=>r.json())
      for(const id of Object.keys(catalog.issues))$('week').add(new Option(id.replace('/week-',' · Week '),id))
      $('week').value=catalog.current
    }
    if(request!==version)return
    data=fresh
    draw()
    key=password
    $('password').value=''
    $('lock').hidden=true
    $('desk').hidden=$('logout').hidden=false
    $('hello').focus()
    clearTimeout(expiry)
    expiry=setTimeout(exitDesk,1800000)
  }catch{
    $(key?'notice':'message').textContent=key?'Refresh failed. The last report is still shown.':'Couldn’t reach the report. Check your connection and try again.'
  }finally{
    $('enter').disabled=$('refresh').disabled=false
    $('enter').textContent='Sign in →'
  }
}
$('login').onsubmit=e=>{e.preventDefault();load($('password').value.trim())}
$('show').onclick=()=>{const hide=$('password').type==='text';$('password').type=hide?'password':'text';$('show').textContent=hide?'Show':'Hide'}
$('period').onchange=$('week').onchange=()=>{expanded=false;draw()}
$('more').onclick=()=>{expanded=!expanded;draw()}
$('refresh').onclick=()=>load(key)
$('logout').onclick=exitDesk
window.addEventListener('pageshow',e=>{if(e.persisted)exitDesk()})
