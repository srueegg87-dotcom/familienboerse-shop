import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase, SUPABASE_BASE_URL } from './supabaseClient'
import NewsletterModal from './NewsletterModal'
import NewsletterPopup from './NewsletterPopup'
import { useCart } from './CartContext'

// Saubere Hauptkategorien für den Filter. Die einzelnen Artikel haben sehr
// granulare Roh-Kategorien (T-Shirt, Sommer-Hose, Sneaker …) – mainCategory()
// fasst sie zu diesen Gruppen zusammen.
const FILTER_CATS = [
  'Alle',
  'Oberteile',
  'Pullover & Hoodies',
  'Hosen',
  'Kleider & Röcke',
  'Jacken & Mäntel',
  'Schlafen',
  'Baby-Body & Strampler',
  'Schuhe',
  'Mützen & Accessoires',
  'Taschen & Rucksäcke',
  'Spielzeug & Spiele',
  'Bücher',
  'Babyausstattung',
  'Autositze & Sicherheit',
  'Sport & Freizeit',
  'Sonstiges',
]

// Ordnet eine granulare Roh-Kategorie einer Hauptkategorie zu (Reihenfolge zählt).
export function mainCategory(raw) {
  const c = (raw || '').toLowerCase().trim()
  if (!c) return 'Sonstiges'
  const has = (...ws) => ws.some(w => c.includes(w))
  if (has('sneaker', 'sandal', 'stiefel', 'hausschuh', 'babyschuh', 'turntäppeli', 'turnschuh', 'finken', 'ballerina', 'schuh', 'boots', 'gummistiefel', 'pantoffel', 'halbschuh', 'lauflern', 'flip', 'espadrille', 'slipper', 'crocs')) return 'Schuhe'
  if (has('jacke', 'mantel', 'weste', 'anorak', 'parka', 'fleece', 'blazer', 'daunen', 'windjacke', 'softshell', 'gilet', 'bolero', 'poncho', 'cape')) return 'Jacken & Mäntel'
  if (has('kleid', 'jupe', 'rock', 'tutu')) return 'Kleider & Röcke'
  if (has('pullover', 'hoodie', 'sweatshirt', 'sweater', 'strickjacke', 'cardigan', 'pulli', 'sweat')) return 'Pullover & Hoodies'
  if (has('pyjama', 'schlafsack', 'schlafanzug', 'nachthemd', 'schlafoverall', 'bademantel')) return 'Schlafen'
  if (has('body', 'strampler', 'spielanzug', 'wickelbody', 'overall')) return 'Baby-Body & Strampler'
  if (has('hose', 'jeans', 'short', 'leggin', 'jegging', 'jogg', 'cargo', 'latzhose', 'trainerhose', 'pumphose', 'caprihose', 'treggings', 'bermuda')) return 'Hosen'
  if (has('shirt', 'bluse', 'hemd', 'polo', 'tanktop', 'tunika', 'longsleeve', 'langarm', 'top')) return 'Oberteile'
  if (has('mütze', 'kappe', 'schal', 'handschuh', 'stirnband', 'gürtel', 'cap', 'krawatte', 'sonnenbrille', 'haarband', 'fäustlinge', 'beanie', 'hut', 'halstuch', 'schirmmütze', 'stulpen', 'socken', 'strumpf')) return 'Mützen & Accessoires'
  if (has('tasche', 'rucksack', 'beutel', 'etui', 'mäppli', 'täschli', 'sack')) return 'Taschen & Rucksäcke'
  if (has('puzzle', 'lego', 'playmobil', 'brettspiel', 'spielzeug', 'puppe', 'figur', 'bauklotz', 'kuscheltier', 'plüsch', 'holzspielzeug', 'steckspiel', 'malset', 'bastel', 'knet', 'spiel', 'ball', 'rassel', 'greifling')) return 'Spielzeug & Spiele'
  if (has('buch', 'bücher', 'comic', 'heft', 'bilderbuch')) return 'Bücher'
  if (has('kinderwagen', 'buggy', 'hochstuhl', 'wickel', 'laufgitter', 'babytrage', 'trage', 'babyphone', 'flasche', 'lätzchen', 'schoppen', 'nuggi', 'beistellbett', 'reisebett', 'wippe', 'türhopser', 'badewanne', 'töpfchen', 'lauflernhilfe', 'gehfrei', 'mobile', 'stillkissen', 'bettwäsche', 'fixleintuch', 'leintuch', 'molton', 'babydecke', 'nuscheli', 'windel')) return 'Babyausstattung'
  if (has('autositz', 'kindersitz', 'helm', 'sicherheit')) return 'Autositze & Sicherheit'
  if (has('ski', 'schwimm', 'bade', 'bikini', 'velo', 'trottinett', 'scooter', 'schlittschuh', 'sport', 'wander', 'schlitten', 'snowboard')) return 'Sport & Freizeit'
  return 'Sonstiges'
}

const PRICE_RANGES = [
  { label: 'Alle Preise', min: 0, max: Infinity },
  { label: 'Bis CHF 10', min: 0, max: 10 },
  { label: 'CHF 10 – 30', min: 10, max: 30 },
  { label: 'CHF 30 – 80', min: 30, max: 80 },
  { label: 'Über CHF 80', min: 80, max: Infinity },
]

export default function App() {
  const navigate = useNavigate()
  const cart = useCart()
  const [items, setItems] = useState([])
  const [photos, setPhotos] = useState({}) // item_id -> first photo url
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('Alle')
  const [priceIdx, setPriceIdx] = useState(0)
  const [sort, setSort] = useState('neueste')
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const load = async () => {
      // Verfügbare Items chunked laden (Supabase REST liefert max 1000 pro Request).
      let itemsData = []
      let pageFrom = 0
      while (true) {
        const { data, error } = await supabase
          .from('items')
          .select('id, name, category, price, brand, size, added, sku, vendor_id, vendor_name')
          .eq('status', 'verfügbar')
          .order('added', { ascending: false })
          .range(pageFrom, pageFrom + 999)
        if (error || !data) break
        itemsData = itemsData.concat(data)
        if (data.length < 1000) break
        pageFrom += 1000
      }
      setItems(itemsData)
      setLoading(false) // Seite sofort anzeigen – Bilder kommen danach nach

      // Fotos im Hintergrund laden (erstes Foto je Item), parallel + als Thumbnail
      if (itemsData.length > 0) {
        const ids = itemsData.map(i => i.id)
        const chunks = []
        for (let i = 0; i < ids.length; i += 300) chunks.push(ids.slice(i, i + 300))
        const results = await Promise.all(chunks.map(chunk =>
          supabase.from('item_photos')
            .select('item_id, storage_path, reihenfolge')
            .in('item_id', chunk)
            .order('reihenfolge', { ascending: true })
        ))
        const photoMap = {}
        for (const { data: photoData } of results) {
          for (const p of (photoData || [])) {
            if (!photoMap[p.item_id]) {
              photoMap[p.item_id] = `${SUPABASE_BASE_URL}/storage/v1/object/public/item-fotos/${p.storage_path}`
            }
          }
        }
        setPhotos(photoMap)
      }
    }
    load()
  }, [])

  // Filter + Sort
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    let r = items.filter(i => {
      if (cat !== 'Alle' && mainCategory(i.category) !== cat) return false
      const p = Number(i.price || 0)
      const range = PRICE_RANGES[priceIdx]
      if (p < range.min || p > range.max) return false
      if (q) {
        const haystack = `${i.name} ${i.brand || ''} ${i.size || ''} ${i.category || ''}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })

    if (sort === 'preis-aufsteigend') r = r.sort((a, b) => Number(a.price) - Number(b.price))
    else if (sort === 'preis-absteigend') r = r.sort((a, b) => Number(b.price) - Number(a.price))
    // Default 'neueste' = bereits sortiert

    return r
  }, [items, search, cat, priceIdx, sort])

  // Wie viele Items haben Fotos?
  const itemsWithPhotos = useMemo(() => {
    return items.filter(i => photos[i.id]).length
  }, [items, photos])

  return (
    <>
      <Topbar />

      <section className="hero">
        <div className="hero-decoration hero-decoration-left" aria-hidden="true">✦</div>
        <div className="hero-decoration hero-decoration-right" aria-hidden="true">✦</div>
        <div className="container">
          <div className="hero-tagline ui">♡ Mit Liebe seit 2025</div>
          <h1>Familien-Schätze für <em>Familien</em></h1>
          <p className="sub">
            Secondhand & Neuware · Konsignation in Gommiswald
          </p>
          {!loading && items.length > 0 && (
            <div className="stats">
              <div className="stat">
                <strong>{items.length}</strong>
                Artikel verfügbar
              </div>
              <div className="stat">
                <strong>{new Set(items.map(i => mainCategory(i.category)).filter(Boolean)).size}</strong>
                Kategorien
              </div>
            </div>
          )}
        </div>
      </section>

      <a href="https://loveyourneighbour.ch" target="_blank" rel="noopener noreferrer" className="lyn-band">
        <div className="container lyn-inner">
          <img src="/lyn-logo.svg" alt="Love Your Neighbour" className="lyn-logo" />
          <div className="lyn-text">
            <span className="lyn-lead">Die Kraft hinter Love Your Neighbour</span>
            <span className="lyn-sub">Wir produzieren die Kleider des sozialen Modelabels hier in Gommiswald.</span>
          </div>
          <span className="lyn-cta ui">loveyourneighbour.ch →</span>
        </div>
      </a>

      <main className="container">
        {/* Filter-Leiste — immer sichtbar */}
        <div className="filterbar ui">
          <input
            type="search"
            placeholder="Suche nach Marke, Größe, Artikel..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
          <select value={cat} onChange={e => setCat(e.target.value)} className="filter-select">
            {FILTER_CATS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={priceIdx} onChange={e => setPriceIdx(Number(e.target.value))} className="filter-select">
            {PRICE_RANGES.map((p, i) => <option key={i} value={i}>{p.label}</option>)}
          </select>
          <select value={sort} onChange={e => setSort(e.target.value)} className="filter-select">
            <option value="neueste">Neueste zuerst</option>
            <option value="preis-aufsteigend">Preis aufsteigend</option>
            <option value="preis-absteigend">Preis absteigend</option>
          </select>
        </div>

        {/* Wenn gefiltert/gesucht wird, automatisch alle Treffer zeigen */}
        {(() => {
          const filtersActive = search.trim() !== '' || cat !== 'Alle' || priceIdx !== 0 || sort !== 'neueste'
          const showFull = expanded || filtersActive
          const shownItems = showFull ? filtered : items.slice(0, 4)

          if (loading) {
            return (
              <div className="loading">
                <div className="loading-spinner"></div>
                <div>Schaufenster wird vorbereitet…</div>
              </div>
            )
          }

          if (showFull && filtered.length === 0) {
            return (
              <div className="empty">
                <p style={{ fontSize: 18, fontFamily: 'Cormorant Garamond, serif' }}>
                  Keine Artikel mit diesen Filtern gefunden.
                </p>
                <button className="btn btn-secondary" onClick={() => { setSearch(''); setCat('Alle'); setPriceIdx(0); setSort('neueste'); }} style={{ marginTop: 12 }}>
                  Filter zurücksetzen
                </button>
              </div>
            )
          }

          return (
            <>
              {!showFull ? (
                <div className="preview-head">
                  <span className="section-eyebrow">✨ Neu im Schaufenster</span>
                  <h2 className="section-title">Frisch eingetroffen</h2>
                  <p className="section-sub">Ein kleiner Vorgeschmack — der ganze Laden wartet weiter unten.</p>
                </div>
              ) : (
                <div style={{ marginBottom: 16, fontSize: 14, color: 'var(--text-soft)', fontFamily: 'Inter' }}>
                  {filtered.length} {filtered.length === 1 ? 'Treffer' : 'Treffer'}
                </div>
              )}
              <div className="grid">
                {shownItems.map(item => {
                  const inCart = cart.has(item.id)
                  const addToCart = (e) => {
                    e.stopPropagation()
                    cart.add({
                      id: item.id, name: item.name, price: item.price,
                      category: item.category, size: item.size, brand: item.brand,
                      photo: photos[item.id] || null, sku: item.sku, vendor_id: item.vendor_id, vendor_name: item.vendor_name,
                    })
                  }
                  return (
                  <div key={item.id} className="card" onClick={() => navigate(`/artikel/${item.id}`)}>
                    <div className="card-img">
                      {photos[item.id] ? (
                        <img src={photos[item.id]} alt={item.name} loading="lazy" />
                      ) : (
                        <span className="card-img-placeholder">·· ·</span>
                      )}
                      {item.brand && item.brand !== 'Unbekannt' && item.brand !== 'Unknown' && item.brand !== 'Nicht bekannt' && (
                        <div className="card-img-badges">
                          <span className="badge brand">{item.brand}</span>
                        </div>
                      )}
                    </div>
                    <div className="card-info">
                      <div className="card-cat">{item.category}{item.size && ` · ${item.size}`}</div>
                      <div className="card-name">{item.name}</div>
                      <div className="card-price-row">
                        <div className="card-price">CHF {Number(item.price).toFixed(2)}</div>
                        <button
                          className={`card-add ${inCart ? 'in-cart' : ''}`}
                          onClick={addToCart}
                          disabled={inCart}
                          aria-label={inCart ? 'Im Warenkorb' : 'In den Warenkorb'}
                        >
                          {inCart ? '✓' : '+'}
                        </button>
                      </div>
                    </div>
                  </div>
                  )
                })}
              </div>
              {!showFull && items.length > 4 && (
                <div className="preview-cta">
                  <button className="btn-show-all ui" onClick={() => setExpanded(true)}>
                    Alle {items.length} Artikel anzeigen →
                  </button>
                </div>
              )}
            </>
          )
        })()}
      </main>

      <HowItWorks />
      <WantedNow />
      <VisitUs />
      <Terms />
      <Footer />
      <NewsletterPopup />
    </>
  )
}

function HowItWorks() {
  return (
    <section className="info-section info-section-soft">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">♡ Familienbörse</span>
          <h2 className="section-title">Wie das bei uns funktioniert</h2>
          <p className="section-sub">Ganz unkompliziert, mit viel Liebe und einem grünen Daumen für die Umwelt.</p>
        </div>
        <div className="how-grid">
          <div className="how-card how-card-pink">
            <div className="how-emoji" aria-hidden="true">🧸</div>
            <h3 className="how-title">Du findest Schätze</h3>
            <p>Im Laden in Gommiswald und hier online warten sorgfältig ausgewählte Kindersachen auf ein neues Zuhause — secondhand mit Herz, ergänzt durch kuratierte Neuware.</p>
          </div>
          <div className="how-card how-card-mint">
            <div className="how-emoji" aria-hidden="true">👶</div>
            <h3 className="how-title">Du bringst, was zu klein wurde</h3>
            <p>Deine Kinder wachsen schneller als ihre Hosen? Bring uns, was noch in guter Form ist — wir verkaufen es für dich und du bekommst deinen Anteil ausbezahlt.</p>
          </div>
          <div className="how-card how-card-yellow">
            <div className="how-emoji" aria-hidden="true">💚</div>
            <h3 className="how-title">Familien helfen Familien</h3>
            <p>Lieblingsstücke bekommen ein zweites Zuhause, dein Budget freut sich, und gemeinsam tun wir der Umwelt etwas Gutes — Win-Win-Win für die ganze Familie.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function WantedNow() {
  const items = ['Lego', 'Playmobil', 'Tiptoi-Bücher', 'Grosse Zewidecken', 'Sitzerhöhungen für Kinder', 'Regenkleider, besonders Regenhosen']
  const keineAnnahme = ['Stubenwagen', 'Damenhosen und Damenpullis', 'Babyartikel']
  return (
    <section className="info-section">
      <div className="container">
        <div className="wanted-banner">
          <div className="wanted-stars" aria-hidden="true">✦ ✦ ✦</div>
          <h2 className="section-title wanted-title">Diese Schätze suchen wir gerade besonders</h2>
          <ul className="wanted-list ui">
            {items.map(x => <li key={x}>{x}</li>)}
          </ul>
          <p className="wanted-foot">Du hast etwas davon zuhause? Bring es gerne vorbei — wir freuen uns!</p>
          {keineAnnahme.length > 0 && (
            <p className="wanted-stop ui">
              <strong>Zurzeit keine Annahme:</strong> {keineAnnahme.join(', ')}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

function Terms() {
  const [open, setOpen] = useState(false)
  return (
    <section className="info-section">
      <div className="container">
        <div className="terms-card">
          <button className="terms-toggle ui" onClick={() => setOpen(o => !o)} aria-expanded={open}>
            <div>
              <div className="terms-eyebrow">✦ Für Lieferanten</div>
              <div className="terms-title">Unsere Geschäftsbedingungen</div>
              <div className="terms-hint">Das Wichtigste in Kürze — was bei uns gilt, wenn du Sachen abgibst.</div>
            </div>
            <span className="terms-chevron" aria-hidden="true">{open ? '−' : '+'}</span>
          </button>
          {open && (
            <div className="terms-body">
              <div className="terms-block">
                <h4>🌿 Was wir annehmen</h4>
                <ul>
                  <li>Nur aktuelle, saisonale und saubere Kleidung, Schuhe und Spielzeug, ohne Flecken oder Löcher.</li>
                  <li><b>Maximal 50 Stück</b> pro Anlieferung. Kein Krimskrams und keine grossen Mengen.</li>
                  <li>Spiele und Puzzles bitte nur vollständig und in unbeschädigtem Zustand.</li>
                  <li>Voranmeldung ab 5 Artikeln. Keine Annahme an Samstagen und in den Schulferien.</li>
                  <li>Nach kurzer Kontrolle werden die Artikel in der Börse ausgestellt.</li>
                </ul>
              </div>

              <div className="terms-block">
                <h4>📋 Verkauf &amp; Preise</h4>
                <ul>
                  <li>Der Verkaufspreis wird von Rüegg's Familienbörse festgelegt.</li>
                  <li>Verkauf gegen Barzahlung, TWINT oder Kreditkarte.</li>
                </ul>
              </div>

              <div className="terms-block">
                <h4>💰 Provision &amp; Auszahlung</h4>
                <ul>
                  <li>Wir verkaufen auf Kommission — du erhältst deinen vereinbarten Anteil pro verkauftem Artikel.</li>
                  <li>Verrechnung nach <b>1 Monat</b>.</li>
                  <li>Auszahlung wahlweise per TWINT, Bar oder Banküberweisung.</li>
                </ul>
              </div>

              <div className="terms-block">
                <h4>⏳ Verkaufsfristen</h4>
                <ul>
                  <li>Artikel bleiben <b>3 Monate ab Lieferdatum</b> in Kommission.</li>
                  <li>Für die Abrechnung bitte mindestens <b>5 Tage vor Erscheinen melden</b>.</li>
                  <li>Sämtliche Ansprüche auf Guthaben erlöschen <b>12 Monate</b> nach Lieferdatum.</li>
                </ul>
              </div>

              <div className="terms-block">
                <h4>↩️ Nicht verkaufte Artikel</h4>
                <ul>
                  <li>Nicht verkaufte Artikel gehen <b>6 Monate nach Lieferdatum</b> entschädigungslos in das Eigentum von Rüegg's Familienbörse über.</li>
                  <li>Wir dürfen sie danach frei verkaufen, spenden oder entsorgen. Ansprüche auf Herausgabe, Auszahlung oder Schadenersatz sind ab dann ausgeschlossen.</li>
                  <li>Defekte Sachen dürfen gegen einen Unkostenbeitrag entsorgt werden, wenn du das wünschst.</li>
                </ul>
              </div>

              <div className="terms-block">
                <h4>📦 Sperrige Artikel</h4>
                <ul>
                  <li>Für grosse oder sperrige Artikel verlangen wir ein Depot von <b>CHF 20.–</b>.</li>
                  <li>Bei Nichtabholung wird das Depot zur Entsorgung verwendet; sonst beim Auszahlen verrechnet.</li>
                </ul>
              </div>

              <div className="terms-block terms-block-wide">
                <h4>🛡️ Haftung</h4>
                <ul>
                  <li>Für alle in den Verkauf gegebenen Artikel lehnen wir jegliche Haftung ab — auch bei Brand, Hochwasser, Diebstahl oder Einbruchdiebstahl.</li>
                  <li>Der Artikelbesitzer haftet selber für die gebrachten Artikel; für versteckte Mängel übernehmen wir keine Haftung.</li>
                </ul>
              </div>

              <div className="terms-foot">
                Mit der Übergabe der Verkaufsartikel anerkennst du diese Bedingungen. Beim ersten Einliefern bekommst du sie als Einverständniserklärung zum Unterschreiben — auf Papier im Laden oder direkt digital im <a href="https://vendor-portal-2.vercel.app" target="_blank" rel="noopener noreferrer" className="terms-link">Lieferantenportal</a>.<br />
                <span className="terms-foot-sub">Stand: 01.01.2027 · Gültig für Anlieferungen ab 1. Januar 2027, für frühere gelten die bisherigen Bedingungen · Rüegg's Familienbörse, Gommiswald</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function VisitUs() {
  const hours = [
    { day: 'Montag', time: 'Geschlossen', closed: true },
    { day: 'Dienstag – Freitag', time: '09.00 – 11.30 · 14.00 – 18.00' },
    { day: 'Samstag', time: '10.00 – 16.00' },
  ]
  return (
    <section className="info-section info-section-soft">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">✿ Komm vorbei</span>
          <h2 className="section-title">Besuche uns in Gommiswald</h2>
          <p className="section-sub">Wir freuen uns auf euch — Eltern, Grosseltern und natürlich die Kleinen.</p>
        </div>
        <div className="visit-grid">
          <div className="visit-card">
            <h3 className="visit-card-title">📅 Öffnungszeiten</h3>
            <table className="hours-table ui">
              <tbody>
                {hours.map(h => (
                  <tr key={h.day}>
                    <td>{h.day}</td>
                    <td className={h.closed ? 'hours-closed' : ''}>{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {noticeActive() && NOTICE.datum && (
              <p className="hours-notice ui">⏰ {NOTICE.datum}: nur {NOTICE.zeit} geöffnet.</p>
            )}
            <p className="visit-tip ui">💡 Tipp: Für eine entspannte Stöberzeit kommt am besten unter der Woche vorbei.</p>
          </div>
          <div className="visit-card">
            <h3 className="visit-card-title">🎁 Sachen vorbeibringen</h3>
            <p className="visit-intro">Damit alle Familien Freude daran haben, nehmen wir gerne an:</p>
            <ul className="rules-list ui">
              <li>Saisonale, saubere Kleidung & Schuhe — ohne Flecken oder Löcher</li>
              <li>Spielzeug, das vollzählig und funktionstüchtig ist (Spiele und Puzzles bitte vollständig)</li>
              <li>Bücher in gutem Zustand</li>
            </ul>
            <p className="visit-note ui">Bitte voranmelden ab 5 Artikeln. An Samstagen und in den Schulferien nehmen wir leider keine neuen Sachen entgegen.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Kurzfristiger Öffnungszeiten-Hinweis ───
// `tag` ist der betroffene Tag, `ab` der erste Tag, an dem der Hinweis
// erscheint — so lässt sich eine verkürzte Öffnung schon vorher ankündigen.
// Am Tag selbst steht „Heute", vorher der Wochentag. Nach `tag` verschwindet
// der Hinweis von selbst. Zum Entfernen NOTICE = null setzen.
const NOTICE = {
  tag: '2026-11-07',
  ab: '2026-11-06',
  label: 'Morgen, Samstag 7. November,',
  datum: 'Samstag, 7. November',
  zeit: 'von 10:00 bis 14:00 Uhr',
}

function todayISO() {
  const d = new Date()
  const off = d.getTimezoneOffset()
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10)
}

function noticeActive() {
  if (!NOTICE) return false
  const today = todayISO()
  return today >= (NOTICE.ab || NOTICE.tag) && today <= NOTICE.tag
}

function OpeningNotice() {
  if (!noticeActive()) return null
  const today = todayISO()
  const text = today === NOTICE.tag
    ? `Heute haben wir nur ${NOTICE.zeit} geöffnet.`
    : `${NOTICE.label} haben wir nur ${NOTICE.zeit} geöffnet.`
  return (
    <div className="opening-notice" role="status">
      <div className="container opening-notice-inner">
        <span aria-hidden="true">⏰</span>
        <span className="opening-notice-text">{text}</span>
      </div>
    </div>
  )
}

// ─── Prominenter Schliessungs-Banner ───
// Jeder Eintrag zeigt sich ganztags vom `from`- bis und mit `until`-Datum und
// verschwindet danach von selbst — `until` ist deshalb immer der Schliessungstag
// selbst. Sind mehrere Termine gleichzeitig aktuell, stehen sie untereinander
// im selben Banner. Zum Abschalten die Liste leeren.
const CLOSURES = [
  {
    from: '2026-12-20',
    until: '2026-12-24',
    icon: '🎄',
    title: 'Festtage: 24. und 31. Dezember bis 11.30 Uhr geöffnet',
    text: 'An Heiligabend und Silvester ist der Laden in Gommiswald bis 11.30 Uhr offen. Sonst haben wir wie gewohnt geöffnet.',
  },
  {
    from: '2026-12-25',
    until: '2026-12-31',
    icon: '🎄',
    title: 'Silvester, 31. Dezember: bis 11.30 Uhr geöffnet',
    text: 'An Silvester ist der Laden in Gommiswald bis 11.30 Uhr offen.',
  },
  {
    from: '2026-12-30',
    until: '2027-01-02',
    title: 'Freitag, 1. und Samstag, 2. Januar: geschlossen',
    text: 'Am 1. und 2. Januar 2027 bleibt der Laden in Gommiswald den ganzen Tag zu.',
  },
  {
    from: '2026-12-14',
    until: '2026-12-15',
    title: 'Dienstag, 15. Dezember: ganztags geschlossen',
    text: 'An diesem Dienstag bleibt der Laden in Gommiswald den ganzen Tag zu.',
  },
  {
    from: '2026-09-25',
    until: '2026-09-30',
    title: 'Mittwoch, 30. September: ab 17 Uhr geschlossen',
    text: 'An diesem Mittwoch schliessen wir den Laden in Gommiswald bereits um 17 Uhr.',
  },
  {
    from: '2026-09-25',
    until: '2026-10-08',
    title: 'Donnerstag, 8. Oktober: ganztags geschlossen',
    text: 'An diesem Donnerstag bleibt der Laden in Gommiswald den ganzen Tag zu.',
  },
]

function ClosureBanner() {
  const today = todayISO()
  const aktuell = CLOSURES.filter(c => today >= c.from && today <= c.until)
  if (!aktuell.length) return null
  return (
    <div className="closure-banner" role="alert">
      <div className="container closure-banner-inner">
        <span className="closure-banner-icon" aria-hidden="true">{aktuell[0].icon || '🔒'}</span>
        <div className="closure-banner-list">
          {aktuell.map(c => (
            <span className="closure-banner-copy" key={c.title}>
              <strong className="closure-banner-title">{c.title}</strong>
              <span className="closure-banner-text">{c.text}</span>
            </span>
          ))}
          <span className="closure-banner-note">Der Online-Shop hat wie immer rund um die Uhr für euch offen. 💛</span>
        </div>
      </div>
    </div>
  )
}

export function Topbar() {
  const [showNewsletter, setShowNewsletter] = useState(false)
  const { count, setOpen } = useCart()
  return (
    <>
      <ClosureBanner />
      <OpeningNotice />
      <a href="https://trikko.ch" target="_blank" rel="noopener noreferrer" className="partyladen-strip">
        <div className="container partyladen-inner">
          <span className="partyladen-emoji" aria-hidden="true">👕</span>
          <span className="partyladen-text">
            <span className="partyladen-lead">Teamshirts fürs Turnier?</span>
            <span className="partyladen-sub">Bedruckte Shirts mit Name und Nummer für euer Team, jetzt online bestellen bei</span>
          </span>
          <img src="/trikko.svg" alt="trikko.ch" className="partyladen-logo" />
          <span className="partyladen-cta ui">Zu Trikko →</span>
        </div>
      </a>
      <div className="topbar">
        <div className="container topbar-inner">
          <a href="/" className="topbar-logo">
            <img src="/logo.png" alt="Rüegg's Familienbörse" className="topbar-logo-img" />
          </a>
          <div className="topbar-actions ui">
            <div className="topbar-info">
              <span>📍 Gommiswald</span>
              <span>📞 076 200 90 04</span>
            </div>
            <button
              onClick={() => setShowNewsletter(true)}
              className="btn-topbar btn-topbar-secondary"
            >
              🔔 Benachrichtigen
            </button>
            <button
              onClick={() => setOpen(true)}
              className="btn-topbar btn-topbar-cart"
              aria-label={`Warenkorb (${count})`}
            >
              🛍️
              {count > 0 && <span className="cart-badge">{count}</span>}
            </button>
            <a
              href="https://vendor-portal-2.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-topbar btn-topbar-vendor"
            >
              Lieferanten →
            </a>
          </div>
        </div>
      </div>
      {showNewsletter && (
        <NewsletterModal
          onClose={() => setShowNewsletter(false)}
          quelle="topbar"
          showGutschein={false}
        />
      )}
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid ui">
          <div>
            <h4>Adresse</h4>
            <p style={{ margin: 0 }}>
              Rüegg's Familienbörse<br />
              Ernetschwilerstrasse 21<br />
              8737 Gommiswald
            </p>
          </div>
          <div>
            <h4>Kontakt</h4>
            <p style={{ margin: 0 }}>
              Telefon: 076 200 90 04<br />
              E-Mail: info@familienboerse.ch
            </p>
          </div>
          <div>
            <h4>Öffnungszeiten</h4>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7 }}>
              Mo geschlossen<br />
              Di – Fr 09.00–11.30 · 14.00–18.00<br />
              Sa 10.00–16.00
            </p>
          </div>
          <div>
            <h4>Für Lieferanten</h4>
            <p style={{ margin: 0 }}>
              <a
                href="https://vendor-portal-2.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent)', textDecoration: 'underline' }}
              >
                Lieferanten-Portal →
              </a><br />
              Artikel einliefern + Auszahlungen einsehen.
            </p>
          </div>
          <div>
            <h4>Love Your Neighbour</h4>
            <p style={{ margin: 0 }}>
              <a
                href="https://loveyourneighbour.ch"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent)', textDecoration: 'underline' }}
              >
                loveyourneighbour.ch →
              </a><br />
              Wir produzieren für das soziale Modelabel.
            </p>
          </div>
        </div>
        <div className="footer-bottom ui">
          © 2026 Rüegg's Familienbörse · <a href="https://familienboerse.ch">familienboerse.ch</a>
        </div>
      </div>
    </footer>
  )
}
