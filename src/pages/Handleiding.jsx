import { useEffect, useMemo, useRef, useState } from 'react'
import Icoon from '../components/Icoon.jsx'
import { maakCodeblokken } from '../arduino.js'
import { vindItem } from '../catalogus.js'
import { klaarVan, opVerandering, zetKlaar, zetLaatst } from '../voortgang.js'
import { isNaslag, zonderNummer } from '../hoofdstukken.js'

function voegKopieerknopToe(pre) {
  const box = pre.parentElement
  if (box.querySelector('.code-bar')) return
  const bar = document.createElement('div')
  bar.className = 'code-bar'
  bar.innerHTML = '<span>Code</span><button type="button" class="code-copy">📋 Kopieer code</button>'
  bar.querySelector('button').addEventListener('click', async (e) => {
    const b = e.currentTarget
    try { await navigator.clipboard.writeText(pre.textContent) } catch {
      const r = document.createRange(); r.selectNodeContents(pre)
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); document.execCommand('copy')
    }
    b.textContent = '✓ Gekopieerd!'
    setTimeout(() => { b.textContent = '📋 Kopieer code' }, 1800)
  })
  box.prepend(bar)
}

// Kort filmpje dat zich gedraagt als een gifje ("lus": true in de catalogus): speelt vanzelf, zonder geluid,
// zolang het in beeld is. Klikken zet het stil of weer aan. Wie in Windows animaties uit heeft staan, start het zelf.
function Lusfilm({ x }) {
  const ref = useRef(null)
  const [speelt, setSpeelt] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !el.dataset.stil) el.play().catch(() => {})
      else el.pause()
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const wissel = () => {
    const el = ref.current
    if (el.paused) { delete el.dataset.stil; el.play().catch(() => {}) } else { el.dataset.stil = '1'; el.pause() }
  }
  return (
    <figure className="anim video lus">
      <button type="button" className="lus-knop" onClick={wissel} aria-label={`${speelt ? 'Filmpje stilzetten' : 'Filmpje afspelen'}: ${x.titel}`}>
        <video ref={ref} src={x.video} poster={x.poster} muted loop playsInline preload="none" onPlay={() => setSpeelt(true)} onPause={() => setSpeelt(false)} />
        {!speelt && <span className="lus-play" aria-hidden="true">▶</span>}
      </button>
      <figcaption>{x.titel}</figcaption>
    </figure>
  )
}

function Extra({ x }) {
  if (x.video && x.lus) return <Lusfilm x={x} />
  if (x.video) {
    // filmpje zonder geluid (bijv. een timelapse): speelt pas als de leerling op afspelen klikt
    return (
      <figure className="anim video">
        <video src={x.video} poster={x.poster} controls muted loop playsInline preload="none" />
        <figcaption>{x.titel}</figcaption>
      </figure>
    )
  }
  return (
    <figure className="anim">
      <iframe src={x.src} title={x.titel} loading="lazy" allow="clipboard-write" />
      <figcaption>
        Probeer het zelf: {x.titel} · <a className="anim-open" href={x.src} target="_blank" rel="noopener">Open in een groot venster</a>
      </figcaption>
    </figure>
  )
}

// Extra's met "na" komen onder het hoofdstuk waarvan de id dat stukje bevat; de rest in een eigen hoofdstuk "Uitproberen"
function verdeelExtras(extras = [], secties) {
  const perSectie = {}, los = []
  for (const x of extras) {
    const s = x.na && secties.find((s) => s.id.includes(x.na))
    if (s) (perSectie[s.id] ||= []).push(x)
    else los.push(x)
  }
  return { perSectie, los }
}

// Hoofdstuk-HTML in stukken: een extra met "bij" komt direct na de alinea met die tekst
// (bijv. "Op de website kun je het filmpje … bekijken."), een extra met "voor" vlak vóór de tussenkop of het blok
// met die tekst, en anders aan het eind van het hoofdstuk. Filmpjes op dezelfde plek komen naast elkaar.
function Hoofdstuk({ html, extras = [] }) {
  const plek = (x) => {
    if (x.voor) {
      const i = html.indexOf(x.voor)
      const begin = i >= 0 ? Math.max(html.lastIndexOf('<h3', i), html.lastIndexOf('<aside', i)) : -1
      if (begin >= 0) return begin
    }
    const i = x.bij ? html.indexOf(x.bij) : -1
    const eind = i >= 0 ? html.indexOf('</p>', i) : -1
    return eind >= 0 ? eind + 4 : html.length
  }
  const plekken = []
  for (const x of extras) {
    const pos = plek(x)
    const zelfde = plekken.find((p) => p.pos === pos)
    if (zelfde) zelfde.xs.push(x)
    else plekken.push({ pos, xs: [x] })
  }
  plekken.sort((a, b) => a.pos - b.pos)
  const delen = []
  let vorige = 0
  plekken.forEach(({ xs, pos }, n) => {
    if (pos > vorige) delen.push(<div key={`t${n}`} dangerouslySetInnerHTML={{ __html: html.slice(vorige, pos) }} />)
    const films = xs.map((x) => <Extra key={x.src || x.video} x={x} />)
    delen.push(xs.length > 1 && xs.every((x) => x.lus) ? <div className="film-rij" key={`f${n}`}>{films}</div> : films)
    vorige = pos
  })
  if (vorige < html.length) delen.push(<div key="rest" dangerouslySetInnerHTML={{ __html: html.slice(vorige) }} />)
  return delen
}

function useKlaar(slug) {
  const [klaar, set] = useState(() => klaarVan(slug))
  useEffect(() => opVerandering(() => set(klaarVan(slug))), [slug])
  return klaar
}

// Handleidingen waarvan de leerling al heeft gezien hoe je begint (programma openen, inloggen)
const startGezien = new Set()

// Eén hoofdstuk per pagina. De startpagina (#/slug) laat eerst zien wat je gaat maken en welke taken er zijn.
export default function Handleiding({ item, anker, actief, pagina, fout, hoofdstukken }) {
  const mainRef = useRef(null)
  const klaar = useKlaar(item.slug)

  // Kom je via zoeken of een link midden in een handleiding? Dan kun je op die eerste pagina openklappen hoe je begint.
  const [startOp, setStartOp] = useState(null)
  useEffect(() => {
    if (!pagina || actief === null) return
    if (actief && !startGezien.has(item.slug)) setStartOp(actief)
    startGezien.add(item.slug)
  }, [pagina, actief, item.slug])

  useEffect(() => {
    if (!pagina) { document.title = 'Handleidingen'; return }
    const h = hoofdstukken.find((x) => x.id === actief)
    document.title = `${h ? `${zonderNummer(h.titel)} · ` : ''}${item.titel} · Handleidingen`
  }, [pagina, actief, item.titel])

  // naar een tussenkop, anders naar boven; onthouden waar je was
  useEffect(() => {
    if (!pagina) return
    const el = anker && anker !== actief && document.getElementById(anker)
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0)
    if (actief) zetLaatst(item.slug, actief)
  }, [pagina, anker, actief])

  // filmpjes uit de tekstbestanden (figure.lus): spelen als gifje zolang ze in beeld zijn, klikken = stil of verder
  useEffect(() => {
    const main = mainRef.current
    if (!pagina || !main) return
    const films = [...main.querySelectorAll('figure.lus video')]
    const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = 'IntersectionObserver' in window && !rustig && new IntersectionObserver((es) => {
      for (const en of es) { const v = en.target; if (en.isIntersecting && !v.dataset.stil) v.play().catch(() => {}); else v.pause() }
    }, { threshold: 0.5 })
    const weg = films.map((v) => {
      const knop = v.closest('.lus-knop'); const play = knop?.querySelector('.lus-play')
      const toon = () => { if (play) play.hidden = !v.paused }
      const klik = () => { if (v.paused) { delete v.dataset.stil; v.play().catch(() => {}) } else { v.dataset.stil = '1'; v.pause() } }
      v.addEventListener('play', toon); v.addEventListener('pause', toon); knop?.addEventListener('click', klik)
      if (io) io.observe(v)
      return () => { v.removeEventListener('play', toon); v.removeEventListener('pause', toon); knop?.removeEventListener('click', klik) }
    })
    return () => { io && io.disconnect(); weg.forEach((f) => f()) }
  }, [pagina, actief])

  useEffect(() => {
    if (!pagina || !mainRef.current) return
    if (item.slug === 'arduino') maakCodeblokken(mainRef.current)
    mainRef.current.querySelectorAll('.code > pre').forEach(voegKopieerknopToe)
  }, [pagina, item.slug, actief])

  if (fout) {
    return (
      <main id="main" className="pag">
        <h1>{item.titel}</h1>
        <p>Deze handleiding staat nog niet online. Probeer het later nog eens.</p>
      </main>
    )
  }
  if (!pagina) return <main id="main" className="pag"><p className="laden">Handleiding laden…</p></main>

  const { perSectie, los } = verdeelExtras(item.extras, pagina.secties)
  const taken = hoofdstukken.filter((h) => !isNaslag(h.titel))
  const uitleg = item.slug.startsWith('wat-is-')   // informatiedocument: lezen, geen taken
  const keuze = !!item.keuze                       // de taken zijn een keuze (één per apparaat), geen volgorde
  const volgendeHl = item.vervolg && vindItem(item.vervolg)
  const mis = hoofdstukken.find((h) => /er gaat iets mis/i.test(h.titel))
  const start = pagina.start && <div className="inhoud" dangerouslySetInnerHTML={{ __html: pagina.start }} />

  // startpagina
  if (!actief) {
    const eerste = taken.find((t) => !klaar.includes(t.id)) || taken[0]
    const begonnen = taken.some((t) => klaar.includes(t.id))
    return (
      <main id="main" className="pag" ref={mainRef}>
        <div className="pag-kop">
          <Icoon naam={item.icoon} maat={56} />
          <div>
            <h1>{pagina.titel} {item.beta && <span className="beta">Beta</span>}</h1>
            {pagina.sub && <p className="sub" dangerouslySetInnerHTML={{ __html: pagina.sub }} />}
          </div>
        </div>
        {item.beta && <aside className="beta-note"><b>Beta</b>Aan deze handleiding wordt nog gewerkt. Klopt er iets niet? Zeg het tegen je docent.</aside>}
        {start}
        {eerste && !keuze && <a className="grote-knop" href={`#/${item.slug}/${eerste.id}`}>{begonnen ? 'Ga verder' : 'Begin'}: {zonderNummer(eerste.titel)} →</a>}
        <div className="inhoud" dangerouslySetInnerHTML={{ __html: pagina.intro }} />
        <h2 className="pag-h">{uitleg ? 'Wat je leest' : keuze ? 'Kies je apparaat' : 'De taken'}</h2>
        <ol className="takenlijst">
          {taken.map((t, i) => (
            <li key={t.id}><a href={`#/${item.slug}/${t.id}`} className={klaar.includes(t.id) ? 'af' : undefined}>
              <span className="zb-nr" aria-hidden="true">{klaar.includes(t.id) ? '✓' : keuze ? '›' : i + 1}</span>{zonderNummer(t.titel)}</a></li>
          ))}
        </ol>
        <footer className="foot">Handleidingen · Melanchthon Mavo Schiebroek · versie {pagina.versie}</footer>
      </main>
    )
  }

  const i = hoofdstukken.findIndex((h) => h.id === actief)
  const h = hoofdstukken[i]
  const sectie = pagina.secties.find((s) => s.id === actief)
  const vorige = keuze ? null : hoofdstukken[i - 1]
  const taakNr = taken.findIndex((t) => t.id === actief)
  // na de laatste taak niet door naar Opzoeken, maar klaar
  const volgende = keuze && taakNr >= 0 ? null : taakNr >= 0 ? taken[taakNr + 1] : hoofdstukken[i + 1]
  const isAf = klaar.includes(actief)

  return (
    <main id="main" className="pag" ref={mainRef}>
      <p className="pag-boven">{keuze && taakNr >= 0 ? 'Jouw apparaat' : taakNr >= 0 ? `${uitleg ? 'Deel' : 'Taak'} ${taakNr + 1} van ${taken.length}` : 'Opzoeken'}</p>
      <h1>{zonderNummer(h.titel)}</h1>
      {startOp === actief && taakNr >= 0 && start && <details className="meer"><summary>Programma nog niet open?</summary>{start}</details>}
      <div className="inhoud">
        {sectie ? <Hoofdstuk html={sectie.html} extras={perSectie[sectie.id]} />
          : los.map((x) => <Extra key={x.src || x.video} x={x} />)}
      </div>
      <div className="pag-eind">
        {taakNr >= 0 && (
          <button type="button" className={`vink${isAf ? ' aan' : ''}`} aria-pressed={isAf}
            onClick={() => { zetKlaar(item.slug, actief, !isAf); if (!isAf && volgende) location.hash = `#/${item.slug}/${volgende.id}` }}>
            {uitleg ? (isAf ? (volgende ? '✓ Gelezen' : '✓ Klaar! Je hebt alles gelezen') : volgende ? 'Gelezen? Ga verder' : 'Gelezen? Vink af')
              : isAf ? (volgende || keuze ? '✓ Gelukt' : '✓ Klaar! Je hebt alle taken gedaan') : volgende ? 'Gelukt? Vink af en ga verder' : 'Gelukt? Vink af'}
          </button>
        )}
        {mis && taakNr >= 0 && !uitleg && <p className="hulp">Lukt het niet? <a href={`#/${item.slug}/${mis.id}`}>Kijk bij Er gaat iets mis</a></p>}
        <div className="pag-nav">
          {vorige ? <a href={`#/${item.slug}/${vorige.id}`}>← {zonderNummer(vorige.titel)}</a> : <a href={`#/${item.slug}`}>← Start</a>}
          {volgende ? <a className="r" href={`#/${item.slug}/${volgende.id}`}>{zonderNummer(volgende.titel)} →</a>
            : volgendeHl ? <a className="r" href={`#/${volgendeHl.slug}`}>Verder met {volgendeHl.titel} →</a> : <a className="r" href="#/">Alle handleidingen →</a>}
        </div>
      </div>
      <footer className="foot">{item.titel} · versie {pagina.versie}</footer>
    </main>
  )
}
