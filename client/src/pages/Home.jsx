import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../components/Hero.jsx'
import ProductCard from '../components/ProductCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ContactCTA from '../components/ContactCTA.jsx'
import Img from '../components/Img.jsx'
import { products } from '../data/products.js'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <section className="wrap split">
        <div>
          <SectionHeading title="About Shree Om Engineering Works" />
          <p>An engineering workshop on Sendra Road, Beawar. We work on 30/80 ball mills, jaw crushers, silos, conveyor belts and tin sheds, along with all types of welding.</p>
          <Link to="/about" className="btn">More about us</Link>
        </div>
        <Img src="/images/conveyor.jpg" alt="Conveyor system (illustrative)" />
      </section>
      <section className="tint"><div className="wrap"><SectionHeading title="Our work" /><div className="grid">{products.map(p => <ProductCard key={p.slug} item={p} />)}</div></div></section>
      <section className="wrap">
        <SectionHeading title="Why choose us" text="What you can contact us for." />
        <div className="why">
          {[['Welding of all types', 'Repair and fabrication jobs at the workshop.'], ['Machines and structures', 'Ball mill, jaw crusher, silo, conveyor belt and tin shed.'], ['Direct contact', 'Call us or send a WhatsApp message.']].map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>
      <section className="wrap">
        <SectionHeading title="Our workshop board" text="The work listed on our signboard in Thikrana, Beawar." />
        <Img className="board" src="/images/signboard.jpg" alt="Shree Om Engineering Works signboard" />
      </section>
      <ContactCTA />
      <Footer />
    </>
  )
}
