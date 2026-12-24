import { useEffect } from 'react'
import '../styles/animations.css'

const roles = ['Aspiring AI/ML Engineer', 'Computer Vision Enthusiast', 'Future Tech Entrepreneur']

export default function Effects() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Typing effect
    const role = document.querySelector('.role')
    let word = 0, n = 0, step = 1, timer
    const type = () => {
      n += step
      role.textContent = roles[word].slice(0, n) || '\u00a0'
      let wait = step > 0 ? 70 : 35
      if (n === roles[word].length) { step = -1; wait = 1600 }
      else if (n === 0) { step = 1; word = (word + 1) % roles.length }
      timer = setTimeout(type, wait)
    }
    if (role) type()

    // Reveal on scroll
    const items = document.querySelectorAll('main section:not(.hero) h2, main section:not(.hero) p, .card, .timeline li, .socials, form')
    const seen = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((e, i) => {
        seen.unobserve(e.target)
        e.target.style.opacity = ''
        e.target.animate(
          [{ opacity: 0, translate: '0 40px', filter: 'blur(8px)' }, { opacity: 1, translate: '0 0', filter: 'blur(0)' }],
          { duration: 700, delay: i * 90, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })
      })
    })
    items.forEach(el => { el.style.opacity = 0; seen.observe(el) })

    // 3D card tilt (mouse only) and scroll progress
    let tilted
    const move = e => {
      const card = e.pointerType === 'mouse' ? e.target.closest?.('.card') : null
      if (tilted && tilted !== card) tilted.style.transform = ''
      tilted = card
      if (!card) return
      const r = card.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5
      card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`
    }
    const scroll = () => document.documentElement.style.setProperty('--progress', scrollY / (document.documentElement.scrollHeight - innerHeight || 1))
    addEventListener('pointermove', move)
    addEventListener('scroll', scroll, { passive: true })
    return () => {
      clearTimeout(timer); seen.disconnect()
      items.forEach(el => (el.style.opacity = ''))
      removeEventListener('pointermove', move); removeEventListener('scroll', scroll)
    }
  }, [])
  return <div className="progress" aria-hidden="true" />
}
