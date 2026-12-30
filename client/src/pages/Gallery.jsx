import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Img from '../components/Img.jsx'

const shots = [['signboard.jpg', 'Workshop'], ['welding.jpg', 'Welding'], ['ball-mill.jpg', 'Machinery'], ['crusher.jpg', 'Machinery'], ['silo.jpg', 'Machinery'], ['conveyor.jpg', 'Conveyor Systems']]

export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [view, setView] = useState(null)
  useEffect(() => {
    const f = e => e.key === 'Escape' && setView(null)
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [])
  return (
    <>
      <Navbar />
      <div className="banner"><div className="wrap"><h1>Gallery</h1><p>The signboard photo is from our workshop. Other images are for illustration only.</p></div></div>
      <section className="wrap">
        <div className="tabs">{['All', ...new Set(shots.map(s => s[1]))].map(c => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
        <div className="grid">{shots.filter(s => cat === 'All' || s[1] === cat).map(([i, c]) => <button key={i} className="shot" onClick={() => setView([i, c])}><Img src={`/images/${i}`} alt={c} /><span>{c}</span></button>)}</div>
      </section>
      {view && <div className="box" role="dialog" aria-modal="true" onClick={() => setView(null)}><button autoFocus aria-label="Close"><X /></button><img src={`/images/${view[0]}`} alt={view[1]} /><p>{view[1]}</p></div>}
      <Footer />
    </>
  )
}
