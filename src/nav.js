export function initNav() {
  const menuToggle = document.querySelector('.menu-toggle')
  const navbar = document.querySelector('.navbar')
  if (!menuToggle || !navbar) return () => {}

  const cleanups = []
  const on = (target, type, fn) => {
    target.addEventListener(type, fn)
    cleanups.push(() => target.removeEventListener(type, fn))
  }

  function isMobileNav() {
    return window.matchMedia('(max-width: 719px)').matches
  }

  function closeSiblingMenus(item) {
    const parentList = item.parentElement
    if (!parentList) return
    ;[...parentList.children].forEach((sibling) => {
      if (sibling !== item && sibling.classList.contains('has-submenu')) {
        sibling.classList.remove('is-open')
        const trigger = sibling.querySelector(':scope > button, :scope > a')
        trigger?.setAttribute('aria-expanded', 'false')
      }
    })
  }

  on(menuToggle, 'click', () => {
    const open = navbar.classList.toggle('is-open')
    menuToggle.setAttribute('aria-expanded', String(open))
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    if (!open) {
      navbar.querySelectorAll('.has-submenu.is-open').forEach((item) => {
        item.classList.remove('is-open')
        item.querySelector(':scope > button, :scope > a')?.setAttribute('aria-expanded', 'false')
      })
    }
  })

  navbar.querySelectorAll('.has-submenu > button').forEach((button) => {
    on(button, 'click', (event) => {
      event.preventDefault()
      const parent = button.parentElement
      const open = !parent.classList.contains('is-open')
      closeSiblingMenus(parent)
      parent.classList.toggle('is-open', open)
      button.setAttribute('aria-expanded', String(open))
    })
  })

  navbar.querySelectorAll('.submenu .has-submenu > a').forEach((link) => {
    on(link, 'click', (event) => {
      if (!isMobileNav()) return
      event.preventDefault()
      const parent = link.parentElement
      const open = !parent.classList.contains('is-open')
      closeSiblingMenus(parent)
      parent.classList.toggle('is-open', open)
      link.setAttribute('aria-expanded', String(open))
    })
  })

  on(document, 'click', (event) => {
    if (isMobileNav()) return
    if (event.target.closest('.navbar, .menu-toggle')) return
    navbar.querySelectorAll('.nav-list > .has-submenu.is-open').forEach((item) => {
      item.classList.remove('is-open')
      item.querySelector(':scope > button')?.setAttribute('aria-expanded', 'false')
    })
  })

  return () => cleanups.forEach((fn) => fn())
}
