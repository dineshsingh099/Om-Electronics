export default function Img(props) {
  return <img loading="lazy" {...props} onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/plant.jpg' }} />
}
