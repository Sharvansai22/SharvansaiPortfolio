import { useState } from 'react'
import { Menu, X } from 'lucide-react'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header><nav className="wrap">
    <a href="#home" className="logo">Sharvansai</a>
    <button className="toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <div className={open ? 'links open' : 'links'} onClick={() => setOpen(false)}>
      {['Home', 'About', 'Skills', 'Projects', 'Education', 'Achievements', 'Contact'].map(l => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}
      <a href="#contact" className="btn primary">Let's Connect</a>
    </div>
  </nav></header>
}
