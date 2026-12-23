// The pages work without this file. It adds the theme switch, the copy button and the timing of the animations.
const $ = s => document.querySelector(s)
const root = document.documentElement

const theme = $('#theme')
const dark = matchMedia('(prefers-color-scheme: dark)')
theme.hidden = false
theme.onclick = () => {
  const now = root.dataset.theme || (dark.matches ? 'dark' : 'light')
  root.dataset.theme = now === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('cds-theme', root.dataset.theme) } catch {}
}

const copy = $('#copy')
if (copy && navigator.clipboard) {
  copy.hidden = false
  copy.setAttribute('aria-live', 'polite')
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(copy.previousElementSibling.textContent)
      copy.textContent = 'Copied'
    } catch { copy.textContent = 'Couldn’t copy' }
    setTimeout(() => copy.textContent = 'Copy address', 2000)
  }
}

// Animations play once. Without scripts, or with reduced motion, the finished state shows.
const still = matchMedia('(prefers-reduced-motion: reduce)')
const once = (el, amount, run) => {
  const seen = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    seen.disconnect()
    run()
  }, {threshold: amount})
  seen.observe(el)
  return seen
}
if (!still.matches) {
  for (const figure of document.querySelectorAll('.fig')) {
    figure.classList.add('wait')
    once(figure, .5, () => figure.classList.replace('wait', 'play'))
  }
}

// The demo reads the notes by itself once, unless the visitor gets there first.
const demo = $('.demo')
if (demo) {
  const meaning = demo.querySelector('[value=meaning]')
  let timer
  const seen = once(demo, .6, () => {
    timer = setTimeout(() => { if (!still.matches && !document.hidden) meaning.checked = true }, 3200)
  })
  const takeOver = () => {
    seen.disconnect()
    clearTimeout(timer)
    demo.querySelector('.tally').setAttribute('aria-live', 'polite')
  }
  for (const type of ['pointerdown', 'focusin', 'change']) demo.addEventListener(type, takeOver, {once: true})
}
