(() => {
  const edition = document.currentScript.dataset.edition
  if (!['sundaypaper.me','www.sundaypaper.me'].includes(location.hostname) ||
      navigator.webdriver || navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return
  const script = document.createElement('script')
  script.src = 'https://cloud.umami.is/script.js'
  script.referrerPolicy = 'no-referrer'
  Object.assign(script.dataset, {
    websiteId: '1c307fbe-cda2-4749-99b7-4846a271041c',
    autoTrack: 'false', excludeSearch: 'true', excludeHash: 'true',
    beforeSend: 'paperMetrics'
  })
  window.paperMetrics = (type, payload) => ({
    ...payload, referrer: '', url: edition ? '/' + edition + '/' : location.pathname
  })
  const route = location.pathname.replace(/index\.html$/, '').replace(/^\/|\/$/g, '')
  const page = edition || (['archive','season','six-seats','playoffs','methodology.html'].includes(route)
    ? route.replace('.html','') : route ? 'other' : 'home')
  let visit = crypto.randomUUID()
  try {
    const key = 'paper-visit'
    const last = JSON.parse(sessionStorage.getItem(key))
    if (last && Date.now()-last.at < 1800000 && last.id) visit=last.id
    sessionStorage.setItem(key, JSON.stringify({at:Date.now(),id:visit}))
  } catch {}
  const report = (action,position) => {
    fetch('https://sunday-paper-desk.fnoor1business.workers.dev/desk', {
      method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,
      body:JSON.stringify({visit,page,action,position})
    }).catch(()=>{})
  }
  const names = {'Story viewed':'story','Reading time':'time','Last story reached':'last',
    'Engaged reader':'engaged','PDF click':'pdf','Film play':'film'}
  let pending=[]
  const send = (...args) => {
    if (pending) { if(pending.length<80) pending.push(args) }
    else window.umami?.track(...args)
  }
  script.onload = () => {
    const queue=pending
    pending=null
    queue.forEach(args=>send(...args))
  }
  script.onerror=()=>{pending=null}
  const track = (event,data={}) => {
    if (names[event]) report(names[event],data.position)
    send(event,{...(edition ? {edition} : {}), ...data})
  }
  function start() {
    report('view')
    send()
    document.head.append(script)
    document.addEventListener('click', e => {
      const link = e.target.closest('a')
      if (link && /\.pdf$/i.test(link.pathname)) track('PDF click')
    }, true)
    document.addEventListener('play', e => {
      if (e.target.tagName === 'VIDEO') track('Film play')
    }, true)
    if (!edition) return
    track('Paper open')
    const articles = [...document.querySelectorAll('article[id^="p"]')].filter(a => /^p\d+$/.test(a.id))
    if (!articles.length) articles.push(...document.querySelectorAll('.page'))
    const seconds = new Map()
    let active = 0, lastInput = -Infinity, tick = performance.now()
    const touch = () => {lastInput = performance.now()}
    for (const event of ['pointerdown','keydown','wheel','touchstart','scroll'])
      window.addEventListener(event, touch, {passive:true})
    document.addEventListener('visibilitychange', () => {lastInput = -Infinity})
    setInterval(() => {
      const now = performance.now(), gap = now - tick
      tick = now
      if (document.hidden || gap > 2000) return
      const article = articles.find(a => {
        const rect = a.getBoundingClientRect()
        return rect.top <= innerHeight / 2 && rect.bottom > innerHeight / 2
      })
      if (!article) return
      const count = (seconds.get(article) || 0) + 1
      seconds.set(article, count)
      if (count === 3) {
        const story = article.querySelector('h1,h2')?.textContent.trim().slice(0,100) || article.id
        track('Story viewed', {story, position: articles.indexOf(article)+1})
        if (article === articles.at(-1)) track('Last story reached')
      }
      if (now - lastInput > 20000) return
      const previous = active
      active += gap
      if (previous < 30000 && active >= 30000) track('Engaged reader')
      if (Math.floor(previous/30000) !== Math.floor(active/30000))
        track('Reading time', {seconds:30})
    }, 1000)
  }
  if (document.prerendering) document.addEventListener('prerenderingchange',start,{once:true})
  else start()
})()
