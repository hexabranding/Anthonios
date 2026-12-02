import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects-contact', label: 'Projects & Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur shadow-sm' : 'bg-white/90 backdrop-blur-sm'}`}>
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-24 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="ANTHONIOS home">
          <img src="/logo.png" alt="ANTHONIOS – Builders & Interiors" className="h-18 md:h-20 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}
              className={({ isActive }) => `text-sm tracking-wide transition-colors duration-200 ${isActive ? 'text-gold-dark' : 'text-charcoal hover:text-gold-dark'}`}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/projects-contact" className="ml-2 inline-flex items-center px-5 py-2.5 bg-gold text-white text-sm tracking-wide hover:bg-gold-dark transition-colors duration-200">
            Enquire Now
          </Link>
        </div>

        <button className="md:hidden p-2 text-charcoal" aria-label="Toggle menu" onClick={() => setOpen(v => !v)}>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M6 6l12 12M18 6l-12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      <div className={`md:hidden overflow-hidden transition-all duration-300 bg-white border-t border-champagne/60 ${open ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-6 py-5 flex flex-col gap-4">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}
              className={({ isActive }) => `text-sm tracking-wide ${isActive ? 'text-gold-dark' : 'text-charcoal'}`}>
              {l.label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  )
}
