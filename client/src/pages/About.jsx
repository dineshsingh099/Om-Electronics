import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ContactCTA from '../components/ContactCTA.jsx'
import Img from '../components/Img.jsx'

const rows = [
  ['About the workshop', 'Shree Om Engineering Works is located at Thikrana, Sendra Road, Beawar.', 'signboard.jpg'],
  ['What we work on', '30/80 ball mills, jaw crushers, silos, conveyor belts and tin sheds.', 'conveyor.jpg'],
  ['Welding', 'All types of welding work are done at the workshop.', 'welding.jpg']
]

export default function About() {
  return (
    <>
      <Navbar />
      <div className="banner"><div className="wrap"><h1>About us</h1><p>Engineering workshop in Beawar, Rajasthan.</p></div></div>
      {rows.map(([t, d, i]) => <section key={t} className="wrap split"><div><h2>{t}</h2><p>{d}</p></div><Img src={`/images/${i}`} alt={`${t} (illustrative)`} /></section>)}
      <ContactCTA />
      <Footer />
    </>
  )
}
