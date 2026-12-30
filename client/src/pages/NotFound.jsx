import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

export default function NotFound() {
  return <><Navbar /><section className="wrap"><h1>Page not found</h1><p>This page does not exist.</p><Link to="/" className="btn">Go to Home</Link></section><Footer /></>
}
