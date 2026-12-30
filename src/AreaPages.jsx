import { Topbar, Footer, VisitUs } from './App.jsx'
import { useTitle } from './useTitle.js'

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

// Preise pro Stück in CHF inkl. Textil und Druck auf einer Seite.
// `ab6` leer lassen, wenn es keinen Mengenpreis gibt.
const PREISE = [
  { was: 'Babybody', stk: '24.90', ab6: '22.40' },
  { was: 'Kindershirt', stk: '27.90', trikko: true },
  { was: 'Shirt für Erwachsene', stk: '29.90', trikko: true },
  { was: 'Pullover', stk: '44.90', ab6: '40.40' },
  { was: 'Hoodie', stk: '49.90', ab6: '44.90' },
  { was: 'Mütze', stk: '24.90', ab6: '22.40' },
  { was: 'Jacke, Tasse', stk: 'auf Anfrage', ab6: 'auf Anfrage' },
]

const ZUSCHLAEGE = [
  ['Vorname auf ein bestehendes Motiv', 'inklusive'],
  ['Zweite Druckseite', '+ CHF 8.–'],
  ['Neues Motiv gestalten', '+ CHF 15.– einmalig'],
  ['Dein eigenes Textil bedrucken', 'CHF 15.–'],
]

const PARTY = [
  { icon: '🎈', titel: 'Ballone', text: 'Zahlenballone und Folienballone, auf Wunsch mit Helium gefüllt.' },
  { icon: '🍽️', titel: 'Tischdeko nach Motto', text: 'Zum Beispiel Einhorn, Fussball oder Gaming.' },
  { icon: '🪅', titel: 'Piñatas', text: 'Verschiedene Figuren, dazu Stock und Augenbinde.' },
  { icon: '🎂', titel: 'Kerzen und Konfetti', text: 'Zahlenkerzen, Wunderkerzen und Konfettikanonen.' },
]

export function PartyPage() {
  useTitle('Partyartikel und Ballone')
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
      <main className="container area-body">
        <div className="party-grid">
          {PARTY.map(x => (
            <div key={x.titel} className="visit-card">
              <div className="party-icon" aria-hidden="true">{x.icon}</div>
              <h2 className="visit-card-title party-title">{x.titel}</h2>
              <p className="visit-intro">{x.text}</p>
            </div>
          ))}
        </div>
        <p className="price-note ui">Frag kurz nach, ob dein Motto gerade an Lager ist, bevor du vorbeikommst.</p>
      </main>
      <VisitUs />
      <Footer />
    </>
  )
}

export function PrintPage() {
  useTitle('Textildruck')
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
        <h2 className="section-title work-title">Preise</h2>
        <div className="visit-card price-card">
          <table className="hours-table price-table ui">
            <thead>
              <tr><th scope="col">Pro Stück in CHF</th><th scope="col">1 bis 5</th><th scope="col">ab 6</th></tr>
            </thead>
            <tbody>
              {PREISE.map(x => (
                <tr key={x.was}>
                  <th scope="row">{x.was}</th>
                  <td>{x.stk}</td>
                  <td>{x.trikko ? <a href="https://trikko.ch" target="_blank" rel="noopener noreferrer" className="terms-link">über Trikko</a> : x.ab6}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <dl className="price-extras ui">
            {ZUSCHLAEGE.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
          </dl>
          <p className="price-note ui">Inklusive Textil und Druck auf einer Seite. Für mitgebrachte Textilien leisten wir bei Schäden keinen Ersatz.</p>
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
