import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ExternalLink, MapPin, MessageCircle, MessageSquare, Package, Phone, Send, User } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { company, products } from '../data/products.js'

export default function Contact() {
  const [params] = useSearchParams()
  const [form, setForm] = useState({ name: '', phone: '', product: products.find(p => p.slug === params.get('product'))?.name || '', message: '' })
  const [errors, setErrors] = useState({})
  const set = e => setForm({ ...form, [e.target.name]: e.target.value })
  const send = e => {
    e.preventDefault()
    const x = {}
    if (form.name.trim().length < 2) x.name = 'Enter your name'
    if (!/^(\+?91)?[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) x.phone = 'Enter a 10 digit mobile number'
    if (!form.product) x.product = 'Choose a product'
    if (form.message.trim().length < 5) x.message = 'Write a short message'
    setErrors(x)
    if (!Object.keys(x).length) window.location.href = `${company.wa}?text=${encodeURIComponent(`Enquiry\nName: ${form.name}\nPhone: ${form.phone}\nProduct: ${form.product}\nMessage: ${form.message}`)}`
  }
  const field = (key, label, Icon, el, wide) => (
    <label className={wide ? 'wide' : ''}>
      {label}
      <span className={errors[key] ? 'input bad' : 'input'}><Icon size={19} />{el}</span>
      {errors[key] && <em>{errors[key]}</em>}
    </label>
  )
  const info = [...company.phones.map(n => [Phone, 'Phone', n, `tel:${n}`]), [MessageCircle, 'WhatsApp', 'Chat with us', company.wa], [MapPin, 'Address', company.address, company.map]]

  return (
    <>
      <Navbar />
      <div className="banner"><div className="wrap"><h1>Contact us</h1><p>Call, message or visit the workshop.</p></div></div>
      <section className="wrap enquiry">
        <aside>
          <h2>{company.workshop}</h2>
          {info.map(([Icon, t, v, href]) => <a key={v} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><i><Icon size={20} /></i><span><small>{t}</small>{v}</span></a>)}
        </aside>
        <form onSubmit={send} noValidate>
          <h2>Send an enquiry</h2>
          <p>Fill in the details and continue on WhatsApp.</p>
          <div className="fields">
            {field('name', 'Name', User, <input name="name" autoComplete="name" placeholder="Your full name" value={form.name} onChange={set} />)}
            {field('phone', 'Phone', Phone, <input name="phone" type="tel" autoComplete="tel" placeholder="10 digit mobile number" value={form.phone} onChange={set} />)}
            {field('product', 'Product interest', Package, <select name="product" value={form.product} onChange={set}><option value="">Select a product</option>{products.map(p => <option key={p.slug}>{p.name}</option>)}</select>, true)}
            {field('message', 'Message', MessageSquare, <textarea name="message" rows="5" placeholder="Tell us what you need" value={form.message} onChange={set} />, true)}
          </div>
          <div className="submit"><button className="btn">Send on WhatsApp<Send size={18} /></button></div>
        </form>
      </section>
      <div className="wrap mapbox">
        <iframe title="Map" loading="lazy" src="https://maps.google.com/maps?cid=18188541255641311564&z=16&output=embed" />
        <a className="btn" href={company.map} target="_blank" rel="noreferrer">Open in Google Maps<ExternalLink size={17} /></a>
      </div>
      <Footer />
    </>
  )
}
