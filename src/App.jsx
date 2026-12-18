import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { vindItem } from './catalogus.js'
import Zijbalk, { MenuKnop } from './components/Zijbalk.jsx'
import Home from './pages/Home.jsx'
import Handleiding from './pages/Handleiding.jsx'
import Codeslot, { isOntgrendeld } from './components/Codeslot.jsx'
import { verfraai } from './opmaak.js'
import { bewaarMenuOpen, menuOpenStandaard } from './voortgang.js'
// Beheer (met Supabase) apart laden, zodat leerlingen die code niet hoeven te downloaden
const Beheer = lazy(() => import('./pages/Beheer.jsx'))

// Adressen zoals op de oude site: #/teams of #/teams/3-je-klas-openen (of een tussenkop: #/teams/3-je-klas-openen--2)
function leesHash() {
  const [slug = '', anker = ''] = location.hash.replace(/^#\/?/, '').split('/')
  return { slug, anker: decodeURIComponent(anker) }
}

const smal = () => matchMedia('(max-width: 899px)').matches

// Handleiding ophalen en klaarmaken; menu en pagina gebruiken dezelfde gegevens
function useHandleiding(item) {
  const [data, setData] = useState(null)
  const [fout, setFout] = useState(false)
  useEffect(() => {
    if (!item) return
    let weg = false
    setData(null); setFout(false)
    fetch(`data/${item.slug}.json?v=${__BOUW__}`)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then((d) => { if (!weg) setData(d) })
      .catch(() => { if (!weg) setFout(true) })
    return () => { weg = true }
  }, [item?.slug])
  const pagina = useMemo(() => data && {
    titel: data.titel, versie: data.versie,
    intro: verfraai(data.intro, { id: 'intro', titel: data.titel }).html,
    sub: (data.sub || '').replace(/\s*·\s*PORT\b/g, ''),
    secties: data.secties.map((s) => ({ ...s, ...verfraai(s.html, s) })),
  }, [data])
  return { pagina: item && pagina?.titel && data?.slug === item.slug ? pagina : null, fout }
}

export default function App() {
  const [route, setRoute] = useState(leesHash)
  const [open, setOpen] = useState(() => !smal() && menuOpenStandaard())
  const [groot, setGroot] = useState(null) // afbeelding in de lightbox
  const [, setOntgrendeld] = useState(0) // na het invullen van een code opnieuw tekenen

  useEffect(() => {
    const f = () => setRoute(leesHash())
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])

  const wissel = () => setOpen((o) => { if (!smal()) bewaarMenuOpen(!o); return !o })
  const sluit = () => setOpen(false)

  // één klik-afhandeling voor zoomen; Escape sluit de vergroting en (op een smal scherm) het menu
  useEffect(() => {
    const klik = (e) => {
      const z = e.target.closest('.zoom')
      if (z) { const im = z.querySelector('img'); if (im) setGroot({ src: im.src, alt: im.alt, knop: z }) }
    }
    const toets = (e) => { if (e.key === 'Escape') { setGroot(null); if (smal()) setOpen(false) } }
    document.addEventListener('click', klik)
    document.addEventListener('keydown', toets)
    return () => { document.removeEventListener('click', klik); document.removeEventListener('keydown', toets) }
  }, [])

  const sluitGroot = () => { groot?.knop?.focus(); setGroot(null) }
  const sluitKnop = useRef(null)
  useEffect(() => { if (groot) sluitKnop.current?.focus() }, [groot])

  const item = vindItem(route.slug)
  const isBeheer = route.slug === 'beheer'
  const vrij = item && isOntgrendeld(item)
  const { pagina, fout } = useHandleiding(vrij ? item : null)
  const hoofdstukken = pagina && [
    ...pagina.secties.map((s) => ({ id: s.id, titel: s.titel })),
    ...((item.extras || []).some((x) => !x.na || !pagina.secties.some((s) => s.id.includes(x.na))) ? [{ id: 'uitproberen', titel: 'Uitproberen' }] : []),
  ]
  // welk hoofdstuk is open: het anker zelf, of het hoofdstuk waar een tussenkop (id--n) bij hoort
  const actief = !pagina ? null : !route.anker ? '' : (hoofdstukken.find((h) => h.id === route.anker || route.anker.startsWith(`${h.id}--`))?.id ?? '')

  useEffect(() => { if (!item && !isBeheer) document.title = 'Handleidingen · Melanchthon Mavo Schiebroek' }, [item, isBeheer])
  useEffect(() => { window.scrollTo(0, 0) }, [route.slug])

  return (
    <div className={`app${open ? ' menu-open' : ''}`}>
      <Zijbalk open={open} sluit={sluit} wissel={wissel} item={vrij ? item : null} hoofdstukken={hoofdstukken} actief={actief} />
      {open && <div className="zb-scherm" onClick={sluit} aria-hidden="true" />}
      <div className="kolom">
        <header className="balk">
          {!open && <MenuKnop open={open} onClick={wissel} />}
          <a className="balk-merk" href="#/">Handleidingen</a>
          {item && <span className="balk-t">{item.titel}</span>}
        </header>
        {isBeheer ? <Suspense fallback={<main className="home"><p>Laden…</p></main>}><Beheer /></Suspense>
          : !item ? <Home onbekend={!!route.slug} />
          : !vrij ? <Codeslot key={item.slug} item={item} onOpen={() => setOntgrendeld((n) => n + 1)} />
          : <Handleiding key={item.slug} item={item} anker={route.anker} actief={actief} pagina={pagina} fout={fout} hoofdstukken={hoofdstukken} />}
      </div>
      <div className="lb" hidden={!groot} role="dialog" aria-modal="true" aria-label="Vergrote afbeelding"
        onClick={(e) => { if (e.target.tagName !== 'IMG') sluitGroot() }}>
        <button className="lb-x" type="button" ref={sluitKnop}>Sluiten</button>
        {groot && <img src={groot.src} alt={groot.alt || ''} />}
      </div>
    </div>
  )
}
