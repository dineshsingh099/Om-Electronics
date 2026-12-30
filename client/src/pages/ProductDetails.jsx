import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Img from '../components/Img.jsx'
import NotFound from './NotFound.jsx'
import { products } from '../data/products.js'

export default function ProductDetails() {
  const { slug } = useParams()
  const item = products.find(p => p.slug === slug)
  if (!item) return <NotFound />
  return (
    <>
      <Navbar />
      <section className="wrap split">
        <Img src={item.image} alt={item.name} />
        <div>
          <h1>{item.name}</h1>
          <p>{item.short}</p>
          <h3>Applications</h3><ul>{item.uses.map(x => <li key={x}>{x}</li>)}</ul>
          <h3>Key features</h3><ul>{item.features.map(x => <li key={x}>{x}</li>)}</ul>
          <h3>Specifications</h3><p>Contact us for details</p>
          <Link to={`/contact?product=${item.slug}`} className="btn">Enquire Now</Link>
        </div>
      </section>
      <section className="tint"><div className="wrap"><h2>Related products</h2><div className="grid">{products.filter(p => p !== item).slice(0, 3).map(p => <ProductCard key={p.slug} item={p} />)}</div></div></section>
      <Footer />
    </>
  )
}
