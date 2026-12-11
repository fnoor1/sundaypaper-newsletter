// Preserve pre-Season Desk bookmarks without overriding native Desk sections.
function openReaderBookmark() {
  const fragment = location.hash.slice(1)
  if (/^(?:rafters(?:-|$)|(?:page|story|title)-0[1-8]$|team-desk$|receipt-)/.test(fragment)) {
    const url = new URL('/latest/', location.origin)
    url.search = location.search
    url.hash = fragment
    location.replace(url)
    return true
  }
}
// Only start Desk requests when this visit actually belongs to the Desk.
if (!openReaderBookmark()) {
  addEventListener('hashchange', openReaderBookmark)
  const script = document.createElement('script')
  script.src = document.currentScript.dataset.desk
  document.head.append(script)
}
