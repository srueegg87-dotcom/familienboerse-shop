import { Topbar, Footer, VisitUs } from './App.jsx'
import { useTitle } from './useTitle.js'
import Balloons from './Balloons.jsx'

const MAIL = 'info@familienboerse.ch'

function Contact({ betreff }) {
  return (
    <div className="area-actions ui">
      <a className="hero-link hero-link-main" href={`mailto:${MAIL}?subject=${encodeURIComponent(betreff)}`}>Per E-Mail anfragen</a>
      <a className="hero-link" href="tel:+41762009004">076 200 90 04</a>
    </div>
  )
}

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
  { titel: 'Ballone', text: 'Zahlenballone und Folienballone, auf Wunsch mit Helium gefüllt.' },
  { titel: 'Tischdeko nach Motto', text: 'Zum Beispiel Einhorn, Fussball oder Gaming.' },
  { titel: 'Piñatas', text: 'Verschiedene Figuren, dazu Stock und Augenbinde.' },
  { titel: 'Kerzen und Konfetti', text: 'Zahlenkerzen, Wunderkerzen und Konfettikanonen.' },
]

export function PartyPage() {
  useTitle('Partyartikel und Ballone')
  return (
    <>
      <Topbar />
      <section className="stage stage-pink stage-solo">
        <Balloons className="stage-balloons" />
        <div className="container">
          <h1>Alles für euer Fest</h1>
          <p>Sag uns Anlass, Motto und Datum. Wir schauen, was wir im Laden in Gommiswald für dich haben.</p>
          <Contact betreff="Anfrage Partyartikel" />
        </div>
      </section>
      <main className="container area-body">
        <div className="party-list">
          {PARTY.map(x => (
            <div key={x.titel}>
              <h2>{x.titel}</h2>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
        <p className="price-note">Frag kurz nach, ob dein Motto gerade an Lager ist, bevor du vorbeikommst.</p>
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
      <section className="stage stage-yellow">
        <div className="container stage-in">
          <div className="stage-copy">
            <h1>Dein Motiv, dein Name, dein Shirt</h1>
            <p>Wir bedrucken Shirts, Pullover, Jacken, Mützen und Babybodys in Gommiswald, schon ab einem Stück.</p>
            <Contact betreff="Anfrage Textildruck" />
          </div>
          <img src="/bilder/shirt-bagger.webp" width="1100" height="1060" className="stage-shirt" alt="Schwarzes Kindershirt mit gelbem Bagger, dem Namen Carlo und dem Schriftzug Bagger-Chef" />
        </div>
      </section>
      <div className="split">
        <section className="stage stage-pink split-half split-body">
          <img src="/bilder/body-panda.webp" width="817" height="1100" loading="lazy" className="stage-body" alt="Schwarzer Babybody mit einem Panda, der eine Hantel stemmt" />
          <p className="split-label"><strong>Babybody</strong> CHF 24.90</p>
        </section>
        <section className="split-half split-steps">
          <h2>Das brauchen wir von dir</h2>
          <ul>
            <li>Was bedruckt werden soll und wie viele Stück</li>
            <li>Grössen und Farben</li>
            <li>Dein Logo, Bild oder Text</li>
            <li>Bis wann du es brauchst</li>
          </ul>
        </section>
      </div>
      <main className="container area-body">
        <h2 className="big-title">Preise</h2>
        <table className="price-table">
          <thead>
            <tr><th scope="col">Pro Stück in CHF</th><th scope="col">1 bis 5</th><th scope="col">ab 6</th></tr>
          </thead>
          <tbody>
            {PREISE.map(x => (
              <tr key={x.was}>
                <th scope="row">{x.was}</th>
                <td>{x.stk}</td>
                <td>{x.trikko ? <a href="https://trikko.ch" target="_blank" rel="noopener noreferrer">über Trikko</a> : x.ab6}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <dl className="price-extras">
          {ZUSCHLAEGE.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
        </dl>
        <p className="price-note">Inklusive Textil und Druck auf einer Seite. Für mitgebrachte Textilien leisten wir bei Schäden keinen Ersatz.</p>
      </main>
      <a href="https://trikko.ch" target="_blank" rel="noopener noreferrer" className="trikko-line">
        <span className="container lyn-line-in">
          <img src="/trikko.svg" alt="Trikko" />
          <span>Shirts für ein ganzes Team? Ab 6 Stück gestaltest und bestellst du sie direkt online.</span>
        </span>
      </a>
      <VisitUs />
      <Footer />
    </>
  )
}
