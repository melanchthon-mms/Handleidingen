import { useEffect, useState } from 'react'
import { groepen, vindItem } from '../catalogus.js'
import { klaarVan, opVerandering, recent } from '../voortgang.js'
import { isNaslag, zonderNummer } from '../hoofdstukken.js'
import Icoon from './Icoon.jsx'
import Portals from './Portals.jsx'
import Zoek from './Zoek.jsx'

const PaneelIcoon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M9.5 4v16" /></svg>
)
export function MenuKnop({ open, onClick, className = '' }) {
  return (
    <button type="button" className={`zb-knop ${className}`} onClick={onClick} aria-controls="zijbalk" aria-expanded={open}
      aria-label={open ? 'Menu dichtklappen' : 'Menu openen'} title={open ? 'Menu dichtklappen' : 'Menu openen'}>
      <PaneelIcoon />
    </button>
  )
}

function useVoortgang() {
  const [, set] = useState(0)
  useEffect(() => opVerandering(() => set((n) => n + 1)), [])
}

// Menu links, zoals ChatGPT en Copilot: zoeken, alle handleidingen, de taken van deze handleiding (met vinkjes)
export default function Zijbalk({ open, sluit, wissel, item, hoofdstukken, actief }) {
  useVoortgang()
  const klaar = item ? klaarVan(item.slug) : []
  const taken = (hoofdstukken || []).filter((h) => !isNaslag(h.titel))
  const naslag = (hoofdstukken || []).filter((h) => isNaslag(h.titel))
  const recenten = recent(5).map((r) => vindItem(r.slug)).filter(Boolean)
  const klik = () => { if (matchMedia('(max-width: 899px)').matches) sluit() }

  return (
    <nav id="zijbalk" className="zb" aria-label="Menu" hidden={!open}>
      <div className="zb-kop">
        <MenuKnop open={open} onClick={wissel} />
        <a className="zb-merk" href="#/" onClick={klik}><img src="img/logo-school.png" alt="Melanchthon Mavo Schiebroek, naar alle handleidingen" width="1163" height="275" /></a>
      </div>
      <div className="zb-zoek"><Zoek /></div>
      <a className={`zb-link${!item ? ' nu' : ''}`} href="#/" onClick={klik}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></svg>
        Alle handleidingen
      </a>

      <div className="zb-scroll">
        {item && hoofdstukken && (
          <>
            <a className={`zb-hl${actief === '' ? ' nu' : ''}`} href={`#/${item.slug}`} onClick={klik}>
              <Icoon naam={item.icoon} maat={32} />
              <span><b>{item.titel}</b><small>{taken.filter((t) => klaar.includes(t.id)).length} van {taken.length} taken klaar</small></span>
            </a>
            <ol className="zb-taken">
              {taken.map((h, i) => {
                const af = klaar.includes(h.id)
                return (
                  <li key={h.id}>
                    <a href={`#/${item.slug}/${h.id}`} aria-current={actief === h.id ? 'page' : undefined} className={af ? 'af' : undefined} onClick={klik}>
                      <span className="zb-nr" aria-hidden="true">{af ? '✓' : i + 1}</span>
                      <span>{zonderNummer(h.titel)}{af && <span className="sr"> (klaar)</span>}</span>
                    </a>
                  </li>
                )
              })}
            </ol>
            {naslag.length > 0 && (
              <>
                <p className="zb-h">Opzoeken</p>
                <ul className="zb-taken zb-naslag">
                  {naslag.map((h) => (
                    <li key={h.id}><a href={`#/${item.slug}/${h.id}`} aria-current={actief === h.id ? 'page' : undefined} onClick={klik}>
                      <span className="zb-nr" aria-hidden="true">›</span><span>{zonderNummer(h.titel)}</span></a></li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
        {!item && recenten.length > 0 && (
          <>
            <p className="zb-h">Recent</p>
            <ul className="zb-lijst">{recenten.map((it) => <li key={it.slug}><a href={`#/${it.slug}`} onClick={klik}>{it.titel}</a></li>)}</ul>
          </>
        )}
        {!item && groepen.map((g) => (
          <details key={g.titel} className="zb-groep">
            <summary>{g.titel}</summary>
            <ul className="zb-lijst">{g.items.map((it) => <li key={it.slug}><a href={`#/${it.slug}`} onClick={klik}>{it.titel}</a></li>)}</ul>
          </details>
        ))}
      </div>

      <details className="zb-portals">
        <summary>Portals: Somtoday, Teams …</summary>
        <Portals variant="menu" />
      </details>
    </nav>
  )
}
