import { useEffect, useRef } from 'react'

export default function Background() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: -999, y: -999 }
    let dots = [], frame
    const size = () => {
      c.width = innerWidth; c.height = innerHeight
      dots = Array.from({ length: Math.min(90, innerWidth / 16) }, () => ({
        x: Math.random() * c.width, y: Math.random() * c.height,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
      }))
      if (still) draw()
    }
    const line = (a, b, range, rgb) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y)
      if (d > range) return
      ctx.strokeStyle = `rgba(${rgb},${(1 - d / range) * .45})`
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
    }
    function draw() {
      ctx.clearRect(0, 0, c.width, c.height)
      dots.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > c.width) p.vx *= -1
        if (p.y < 0 || p.y > c.height) p.vy *= -1
        ctx.fillStyle = '#6fe7ff99'; ctx.fillRect(p.x - 1, p.y - 1, 2.5, 2.5)
        for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 130, '139,108,255')
        line(p, mouse, 190, '184,242,63')
      })
      if (!still) frame = requestAnimationFrame(draw)
    }
    const move = e => {
      mouse.x = e.clientX; mouse.y = e.clientY
      const card = e.target.closest?.('.card')
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--x', `${e.clientX - r.left}px`)
        card.style.setProperty('--y', `${e.clientY - r.top}px`)
      }
    }
    size()
    if (!still) draw()
    addEventListener('resize', size)
    addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', size); removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} className="net" aria-hidden="true" />
}