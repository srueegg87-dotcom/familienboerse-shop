import { Link } from 'react-router-dom'
import { Topbar, Footer, VisitUs } from './App.jsx'
import { useTitle } from './useTitle.js'

// Einstieg: zuerst wählen, was man möchte.
export default function Home() {
  useTitle('')
  return (
    <>
      <Topbar home />
      <main className="container start">
        <h1 className="start-title">Was suchst du?</h1>
        <div className="start-grid">
          <Link to="/secondhand" className="start-tile start-tile-secondhand">
            <span className="start-icon" aria-hidden="true">🧸</span>
            <span className="start-copy">
              <span className="start-name">Secondhand-Shop</span>
              <span className="start-text ui">Kleider, Schuhe, Spielzeug und Babysachen</span>
            </span>
            <span className="start-go ui">Stöbern →</span>
          </Link>
          <Link to="/partyartikel" className="start-tile start-tile-party">
            <span className="start-icon" aria-hidden="true">🎈</span>
            <span className="start-copy">
              <span className="start-name">Partyartikel</span>
              <span className="start-text ui">Ballone und Deko für euer Fest</span>
            </span>
            <span className="start-go ui">Ansehen →</span>
          </Link>
          <a href="https://trikko.ch" target="_blank" rel="noopener noreferrer" className="start-tile start-tile-trikko">
            <span className="start-icon" aria-hidden="true">⚽</span>
            <span className="start-copy">
              <img src="/trikko.svg" alt="Trikko" className="start-logo" />
              <span className="start-text ui">Teamshirts mit Logo, Name und Nummer</span>
            </span>
            <span className="start-go ui">Zu trikko.ch →</span>
          </a>
          <Link to="/textildruck" className="start-tile start-tile-druck">
            <span className="start-icon" aria-hidden="true">👕</span>
            <span className="start-copy">
              <span className="start-name">Textildruck</span>
              <span className="start-text ui">Shirts, Pullover und Bodys mit deinem Motiv</span>
            </span>
            <span className="start-go ui">Preise ansehen →</span>
          </Link>
        </div>
        <p className="start-sell ui">
          Du möchtest Kindersachen abgeben? <Link to="/secondhand#verkaufen" className="terms-link">So verkaufst du bei uns</Link>
        </p>
      </main>
      <VisitUs />
      <section className="info-section">
        <div className="container">
          <a href="https://loveyourneighbour.ch" target="_blank" rel="noopener noreferrer" className="partner-card partner-lyn">
            <img src="/lyn-logo.svg" alt="Love Your Neighbour" className="partner-logo" />
            <span className="partner-lead">Die Kraft hinter Love Your Neighbour</span>
            <span className="partner-sub ui">Wir produzieren die Kleider des sozialen Modelabels hier in Gommiswald.</span>
            <span className="partner-cta ui">loveyourneighbour.ch →</span>
          </a>
        </div>
      </section>
      <Footer />
    </>
  )
}
