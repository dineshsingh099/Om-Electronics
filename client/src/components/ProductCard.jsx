import { Link } from 'react-router-dom'
import Img from './Img.jsx'

export default function ProductCard({ item }) {
  return (
    <article className="card">
      <Img src={item.image} alt={item.name} />
      <div>
        <h3>{item.name}</h3>
        <p>{item.short}</p>
        <div className="row"><Link to={`/products/${item.slug}`} className="btn">View Details</Link><Link to={`/contact?product=${item.slug}`} className="text">Enquire Now</Link></div>
      </div>
    </article>
  )
}
