import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { company } from '../data/products.js'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>{company.name}</h1>
        <h2>Industrial Engineering &amp; Machinery Solutions</h2>
        <p>Engineering equipment and machinery solutions for industrial and mineral processing applications.</p>
        <div className="row"><Link to="/products" className="btn">Explore Products</Link><Link to="/contact" className="btn line">Contact Us</Link></div>
        <p className="place"><MapPin size={18} />{company.address}</p>
      </div>
    </section>
  )
}
