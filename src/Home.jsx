import { Link } from 'react-router-dom'
import { Topbar, Footer, VisitUs } from './App.jsx'
import { useTitle } from './useTitle.js'
import Balloons from './Balloons.jsx'

function Jersey() {
  return (
    <svg className="field-art field-art-jersey" viewBox="0 0 300 300" aria-hidden="true">
      <path d="M104 22 40 52 8 122l46 24 16-30v164h160V116l16 30 46-24-32-70-64-30c-10 22-74 22-92 0z" fill="#fff" />
      <path d="M104 22c18 22 82 22 92 0l12 6c-16 32-100 32-116 0z" fill="#141a2b" />
      <text x="150" y="112" textAnchor="middle" fontSize="27" fontWeight="700" fill="#141a2b">DEIN NAME</text>
      <text x="150" y="226" textAnchor="middle" fontSize="122" fontWeight="700" fill="#141a2b">10</text>
    </svg>
  )
}

// Einstieg: zuerst wählen, was man möchte.
export default function Home() {
  useTitle('')
  return (
    <>
      <Topbar home />
      <main>
        <h1 className="visually-hidden">Rüegg's Familienbörse in Gommiswald</h1>
        <div className="fields">
          <Link to="/secondhand" className="field field-blue">
            <img src="/bilder/teddy.webp" alt="" className="field-art field-art-teddy" />
            <span className="field-copy"><span className="field-name">Secondhand</span><span className="field-text">Kleider, Schuhe und Spielzeug mit Vorleben</span></span>
          </Link>
          <Link to="/partyartikel" className="field field-pink">
            <Balloons />
            <span className="field-copy"><span className="field-name">Party</span><span className="field-text">Ballone und Deko für euer Fest</span></span>
          </Link>
          <Link to="/textildruck" className="field field-yellow">
            <img src="/bilder/shirt-bagger.webp" alt="" className="field-art field-art-shirt" />
            <span className="field-copy"><span className="field-name">Textildruck</span><span className="field-text">Dein Motiv auf Shirt, Pullover oder Body</span></span>
          </Link>
          <a href="https://trikko.ch" target="_blank" rel="noopener noreferrer" className="field field-lime">
            <Jersey />
            <span className="field-copy"><img src="/trikko.svg" alt="Trikko" className="field-logo" /><span className="field-text">Teamshirts mit Name und Nummer, ab 6 Stück</span></span>
          </a>
        </div>
        <Link to="/secondhand#verkaufen" className="sell-bar"><span>Zu klein geworden? Wir verkaufen es für dich.</span><span className="sell-bar-cta">So funktioniert es</span></Link>
      </main>
      <VisitUs />
      <Partner />
      <Footer />
    </>
  )
}

function Partner() {
  return (
    <a href="https://loveyourneighbour.ch" target="_blank" rel="noopener noreferrer" className="lyn-line">
      <span className="container lyn-line-in">
        <img src="/lyn-logo.svg" alt="Love Your Neighbour" />
        <span>Wir produzieren die Kleider des sozialen Modelabels hier in Gommiswald.</span>
      </span>
    </a>
  )
}
