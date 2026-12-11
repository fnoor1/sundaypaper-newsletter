const menu = document.querySelector('#sections')
const opener = document.querySelector('.open-sections')
if (menu && opener && typeof menu.showModal === 'function') {
  opener.hidden = false
  opener.addEventListener('click', () => {
    const current = document.querySelector('.rail [aria-current]')?.hash
    for (const a of menu.querySelectorAll('a')) {
      if (a.hash === current) a.setAttribute('aria-current','page')
      else a.removeAttribute('aria-current')
    }
    menu.showModal()
  })
  menu.addEventListener('click',event=>{
    if(event.target.closest('a') || event.target === menu) menu.close()
  })
  window.addEventListener('hashchange',()=> menu.close())
}
