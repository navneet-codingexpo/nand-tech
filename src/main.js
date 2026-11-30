import './style.css'

const menuToggle = document.querySelector('.menu-toggle')
const navbar = document.querySelector('.navbar')

menuToggle?.addEventListener('click', () => {
  const open = navbar.classList.toggle('is-open')
  menuToggle.setAttribute('aria-expanded', String(open))
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
})

document.querySelectorAll('.has-submenu > button').forEach((button) => {
  button.addEventListener('click', () => {
    const parent = button.parentElement
    const open = parent.classList.toggle('is-open')
    button.setAttribute('aria-expanded', String(open))
  })
})

function createDots(container, count, onSelect, activeClass = 'is-active') {
  container.innerHTML = ''
  const buttons = []
  for (let i = 0; i < count; i += 1) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.setAttribute('aria-label', `Go to slide ${i + 1}`)
    if (i === 0) btn.classList.add(activeClass)
    btn.addEventListener('click', () => onSelect(i))
    container.appendChild(btn)
    buttons.push(btn)
  }
  return {
    setActive(index) {
      buttons.forEach((btn, i) => btn.classList.toggle(activeClass, i === index))
    },
  }
}

function initHeroSlider() {
  const root = document.querySelector('[data-slider="hero"]')
  if (!root) return

  const slides = [...root.querySelectorAll('.hero-slide')]
  const dotsWrap = root.querySelector('.slider-dots')
  let index = 0
  let timer

  const dots = createDots(dotsWrap, slides.length, (i) => {
    index = i
    render()
    restart()
  })

  function render() {
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index))
    dots.setActive(index)
  }

  function next(step = 1) {
    index = (index + step + slides.length) % slides.length
    render()
  }

  function restart() {
    clearInterval(timer)
    timer = setInterval(() => next(1), 5000)
  }

  root.querySelector('.prev')?.addEventListener('click', () => {
    next(-1)
    restart()
  })
  root.querySelector('.next')?.addEventListener('click', () => {
    next(1)
    restart()
  })

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  restart()
}

function initProductSlider() {
  const root = document.querySelector('[data-slider="products"]')
  if (!root) return

  const track = root.querySelector('.product-track')
  const cards = [...root.querySelectorAll('.product-card')]
  const dotsWrap = root.querySelector('.slider-dots')
  let index = 0
  let timer

  function perView() {
    if (window.innerWidth >= 1024) return 4
    if (window.innerWidth >= 720) return 2
    return 1
  }

  function maxIndex() {
    return Math.max(0, cards.length - perView())
  }

  const dots = createDots(dotsWrap, cards.length, (i) => {
    index = Math.min(i, maxIndex())
    render()
    restart()
  })

  function render() {
    const card = cards[0]
    if (!card) return
    const gap = 16
    const width = card.getBoundingClientRect().width + gap
    track.style.transform = `translateX(-${index * width}px)`
    dots.setActive(index)
  }

  function next(step = 1) {
    index += step
    if (index > maxIndex()) index = 0
    if (index < 0) index = maxIndex()
    render()
  }

  function restart() {
    clearInterval(timer)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timer = setInterval(() => next(1), 3500)
  }

  root.querySelector('.prev')?.addEventListener('click', () => {
    next(-1)
    restart()
  })
  root.querySelector('.next')?.addEventListener('click', () => {
    next(1)
    restart()
  })

  window.addEventListener('resize', () => {
    index = Math.min(index, maxIndex())
    render()
  })

  render()
  restart()
}

initHeroSlider()
initProductSlider()
