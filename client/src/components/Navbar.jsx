import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, ChevronRight, Menu, Phone, X } from 'lucide-react'
import { company } from '../data/products.js'

const links = [['/', 'Home'], ['/about', 'About'], ['/products', 'Products'], ['/gallery', 'Gallery'], ['/contact', 'Contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const key = e => e.key === 'Escape' && close()
    const wide = () => window.innerWidth >= 900 && close()
    window.addEventListener('keydown', key)
    window.addEventListener('resize', wide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', key)
      window.removeEventListener('resize', wide)
    }
  }, [open])

  return (
    <header className="nav">
      <div className="nav-in">
        <Link to="/" className="logo"><img src="/logo.svg" alt="" /><span>Shree Om<small>Engineering Works</small></span></Link>
        <div className={open ? 'shade open' : 'shade'} onClick={close} />
        <nav className={open ? 'menu open' : 'menu'}>
          <button className="icon close" aria-label="Close menu" onClick={close}><X /></button>
          {links.map(([to, t]) => <NavLink key={to} to={to} end={to === '/'} onClick={close}>{t}<ChevronRight size={18} /></NavLink>)}
          <a className="call" href={`tel:${company.phone}`}><Phone size={18} />{company.phone}</a>
        </nav>
        <div className="actions">
          <Link to="/contact" className="btn quote" onClick={close}>Send Enquiry<ArrowRight size={18} /></Link>
          <button className="icon burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Menu /></button>
        </div>
      </div>
    </header>
  )
}
