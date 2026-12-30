import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'

export default function Products() {
  const [type, setType] = useState('All')
  return (
    <>
      <Navbar />
      <div className="banner"><div className="wrap"><h1>Products</h1><p>Contact us for specifications and pricing.</p></div></div>
      <section className="wrap">
        <div className="tabs">{['All', ...new Set(products.map(p => p.type))].map(t => <button key={t} className={t === type ? 'on' : ''} onClick={() => setType(t)}>{t}</button>)}</div>
        <div className="grid">{products.filter(p => type === 'All' || p.type === type).map(p => <ProductCard key={p.slug} item={p} />)}</div>
      </section>
      <Footer />
    </>
  )
}
