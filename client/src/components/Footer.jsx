import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { company, products } from '../data/products.js'

export default function Footer() {
  const { pathname } = useLocation()
  const [show, setShow] = useState(false)
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  useEffect(() => {
    const f = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <footer>
      <div className="wrap foot">
        <div><h3>{company.name}</h3><p>{company.address}</p><a href={company.map} target="_blank" rel="noreferrer">Get directions</a></div>
        <div><h4>Quick links</h4><Link to="/">Home</Link><Link to="/about">About</Link><Link to="/gallery">Gallery</Link><Link to="/contact">Contact</Link></div>
        <div><h4>Products</h4>{products.map(p => <Link key={p.slug} to={`/products/${p.slug}`}>{p.name}</Link>)}</div>
        <div><h4>Talk to us</h4>{company.phones.map(n => <a key={n} href={`tel:${n}`}>{n}</a>)}<a href={company.wa} target="_blank" rel="noreferrer">WhatsApp</a></div>
      </div>
      {show && <button className="top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp /></button>}
    </footer>
  )
}
