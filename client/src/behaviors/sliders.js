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

function initHeroSlider(root) {
  const slider = root.querySelector('[data-slider="hero"]')
  if (!slider) return () => {}
  const slides = [...slider.querySelectorAll('.hero-slide')]
  const dotsWrap = slider.querySelector('.slider-dots')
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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timer = setInterval(() => next(1), 5000)
  }

  const onPrev = () => {
    next(-1)
    restart()
  }
  const onNext = () => {
    next(1)
    restart()
  }
  slider.querySelector('.prev')?.addEventListener('click', onPrev)
  slider.querySelector('.next')?.addEventListener('click', onNext)
  restart()

  return () => {
    clearInterval(timer)
    slider.querySelector('.prev')?.removeEventListener('click', onPrev)
    slider.querySelector('.next')?.removeEventListener('click', onNext)
  }
}

function initProductSlider(root) {
  const slider = root.querySelector('[data-slider="products"]')
  if (!slider) return () => {}
  const track = slider.querySelector('.product-track')
  const cards = [...slider.querySelectorAll('.product-card')]
  const dotsWrap = slider.querySelector('.slider-dots')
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
    const width = card.getBoundingClientRect().width + 16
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

  const onPrev = () => {
    next(-1)
    restart()
  }
  const onNext = () => {
    next(1)
    restart()
  }
  const onResize = () => {
    index = Math.min(index, maxIndex())
    render()
  }
  slider.querySelector('.prev')?.addEventListener('click', onPrev)
  slider.querySelector('.next')?.addEventListener('click', onNext)
  window.addEventListener('resize', onResize)
  render()
  restart()

  return () => {
    clearInterval(timer)
    slider.querySelector('.prev')?.removeEventListener('click', onPrev)
    slider.querySelector('.next')?.removeEventListener('click', onNext)
    window.removeEventListener('resize', onResize)
  }
}

export function bindSliders(root) {
  const stopHero = initHeroSlider(root)
  const stopProducts = initProductSlider(root)
  return () => {
    stopHero()
    stopProducts()
  }
}
