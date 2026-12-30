import { Topbar, Footer, VisitUs } from './App.jsx'

const MAIL = 'info@familienboerse.ch'

function Contact({ betreff }) {
  return (
    <div className="area-actions ui">
      <a className="hero-link hero-link-main" href={`mailto:${MAIL}?subject=${encodeURIComponent(betreff)}`}>Per E-Mail anfragen</a>
      <a className="hero-link" href="tel:+41762009004">076 200 90 04</a>
    </div>
  )
}

const ARBEITEN = [
  { bild: 'kindershirt-bagger', titel: 'Kindershirts mit Namen', alt: 'Schwarzes Kindershirt mit gelbem Bagger, Vorname und Schriftzug Bagger-Chef' },
  { bild: 'babybody-panda', titel: 'Babybodys', alt: 'Schwarzer Babybody mit farbigem Panda, der eine Hantel stemmt' },
]

export function PartyPage() {
  return (
    <>
      <Topbar />
      <section className="page-head page-head-party">
        <div className="container">
          <h1>Partyartikel und Ballone</h1>
          <p className="sub ui">Für Geburtstage und Feste. Du findest sie bei uns im Laden in Gommiswald.</p>
          <p className="sub ui">Sag uns Anlass, Motto und Datum. Wir schauen, was wir für dich haben.</p>
          <Contact betreff="Anfrage Partyartikel" />
        </div>
      </section>
      <VisitUs />
      <Footer />
    </>
  )
}

export function PrintPage() {
  return (
    <>
      <Topbar />
      <section className="page-head page-head-druck">
        <div className="container">
          <h1>Textildruck</h1>
          <p className="sub ui">Wir bedrucken T-Shirts, Pullover, Jacken, Mützen und Babybodys in Gommiswald. Tassen auf Anfrage.</p>
          <Contact betreff="Anfrage Textildruck" />
        </div>
      </section>
      <main className="container area-body">
        <h2 className="section-title work-title">Aus unserer Werkstatt</h2>
        <div className="work-grid">
          {ARBEITEN.map(a => (
            <figure key={a.bild} className="work">
              <img src={`/druck/${a.bild}.jpg`} alt={a.alt} width="900" height="900" loading="lazy" />
              <figcaption className="ui">{a.titel}</figcaption>
            </figure>
          ))}
        </div>
        <div className="visit-grid">
          <div className="visit-card">
            <h2 className="visit-card-title">Das brauchen wir von dir</h2>
            <ul className="rules-list ui">
              <li>Was bedruckt werden soll und wie viele Stück</li>
              <li>Grössen und Farben</li>
              <li>Dein Logo, Bild oder Text</li>
              <li>Bis wann du es brauchst</li>
            </ul>
            <Contact betreff="Anfrage Textildruck" />
          </div>
          <a href="https://trikko.ch" target="_blank" rel="noopener noreferrer" className="partner-card partner-trikko">
            <img src="/trikko.svg" alt="Trikko" className="partner-logo" />
            <span className="partner-lead">Shirts für ein ganzes Team?</span>
            <span className="partner-sub ui">Ab 6 Shirts gestaltest und bestellst du sie direkt online bei Trikko, mit Logo, Name und Nummer.</span>
            <span className="partner-cta ui">Zu trikko.ch →</span>
          </a>
        </div>
      </main>
      <VisitUs />
      <Footer />
    </>
  )
}
