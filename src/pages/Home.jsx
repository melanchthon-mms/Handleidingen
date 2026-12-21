import { useEffect, useState } from 'react'
import { groepen, vindItem } from '../catalogus.js'
import { wensen } from '../wensen.js'
import Icoon from '../components/Icoon.jsx'
import { opVerandering, recent } from '../voortgang.js'

// Startpagina als dashboard: kiezen per groep, en verder waar je was
export default function Home({ onbekend }) {
  const [groep, setGroep] = useState('Alles')
  const [, set] = useState(0)
  useEffect(() => opVerandering(() => set((n) => n + 1)), [])
  const verder = recent(3).map((r) => ({ ...r, it: vindItem(r.slug) })).filter((r) => r.it)
  const zichtbaar = groep === 'Alles' ? groepen : groepen.filter((g) => g.titel === groep)

  return (
    <main className="home" id="main">
      {onbekend && <p className="melding" role="status">Deze pagina bestaat niet (meer). Kies hieronder een handleiding of zoek links in het menu.</p>}
      <div className="home-kop">
        <h1>Wat wil je doen?</h1>
        <p className="lead">Kies een handleiding. Zet hem naast je programma en werk taak voor taak.</p>
      </div>

      <div className="home-raster">
        <div className="home-links">
          <details className="wensen">
            <summary>Weet je niet welk programma je nodig hebt?</summary>
            <ul>
              {wensen.map((w) => <li key={w.wil}><a href={`#/${w.naar}`}><b>{w.wil}</b><small>{w.met}</small></a></li>)}
            </ul>
          </details>
          <div className="chips" role="group" aria-label="Kies een groep">
            {['Alles', ...groepen.map((g) => g.titel)].map((t) => (
              <button key={t} type="button" className="chip" aria-pressed={groep === t} onClick={() => setGroep(t)}>{t}</button>
            ))}
          </div>
          {zichtbaar.map((g) => (
            <section className="grp" key={g.titel}>
              <h2>{g.titel}</h2>
              <ul className="tegels">
                {g.items.map((it) => (
                  <li key={it.slug}>
                    <a className="tegel" href={`#/${it.slug}`}>
                      <Icoon naam={it.icoon} />
                      <span className="ct">
                        <b>{it.titel}{it.slot && <span className="beta slot-label">🔒 Code</span>}{it.beta && !it.slot && <span className="beta">Beta</span>}</b>
                        <span>{it.tekst}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <aside className="home-rechts">
          {verder.length > 0 && (
            <section className="kaart">
              <h2>Verder waar je was</h2>
              <ul className="verder">
                {verder.map((r) => (
                  <li key={r.slug}>
                    <a href={`#/${r.slug}${r.laatst ? `/${r.laatst}` : ''}`}>
                      <Icoon naam={r.it.icoon} maat={32} />
                      <span><b>{r.it.titel}</b><small>{r.klaar.length ? `${r.klaar.length} ${r.klaar.length === 1 ? 'taak' : 'taken'} klaar` : 'Net begonnen'}</small></span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="klein">Bewaard in deze browser.</p>
            </section>
          )}
          <section className="kaart">
            <h2>Zo werk je het handigst</h2>
            <div className="naast">
              <span className="naast-plaatje" aria-hidden="true"><i /><i /></span>
              <p>Programma links, handleiding rechts. Klik in dit venster en druk op <kbd>Windows-toets</kbd> + <kbd>→</kbd>.</p>
            </div>
            <p className="toetsen">Zie je <kbd>Ctrl + Z</kbd>? Houd <kbd>Ctrl</kbd> ingedrukt en druk op <kbd>Z</kbd>.</p>
          </section>
        </aside>
      </div>
      <footer className="foot">Handleidingen · Melanchthon Mavo Schiebroek</footer>
    </main>
  )
}
