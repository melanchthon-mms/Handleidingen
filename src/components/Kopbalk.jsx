import { useEffect, useRef, useState } from 'react'
import Portals from './Portals.jsx'
import { MenuKnop } from './Zijbalk.jsx'

// Witte balk bovenaan, in de stijl van het Schoolbord: links het schoollogo (paars vlak met schuine kant),
// daarnaast de menuknop en de naam van de handleiding, rechts Portals als uitklapmenu.
export default function Kopbalk({ open, wissel, item }) {
  const [portals, setPortals] = useState(false)
  const vak = useRef(null)
  useEffect(() => {
    if (!portals) return
    const weg = (e) => { if (!vak.current?.contains(e.target)) setPortals(false) }
    const esc = (e) => { if (e.key === 'Escape') setPortals(false) }
    document.addEventListener('click', weg)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('click', weg); document.removeEventListener('keydown', esc) }
  }, [portals])

  return (
    <header className="kop">
      <a className="kop-logo" href="#/" aria-label="Melanchthon Mavo Schiebroek, naar alle handleidingen">
        <img src="img/logo-school.png" alt="" width="1163" height="275" />
      </a>
      <MenuKnop open={open} onClick={wissel} className="kop-chip" />
      <a className="kop-t" href={item ? `#/${item.slug}` : '#/'}>{item ? item.titel : 'Handleidingen'}</a>
      <div className="kop-rechts" ref={vak}>
        <button type="button" className="kop-chip kop-portals" aria-expanded={portals} aria-controls="portals-vak"
          onClick={() => setPortals(!portals)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="5" r="2" /><circle cx="12" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="12" cy="19" r="2" /><circle cx="19" cy="19" r="2" /></svg>
          <span>Portals</span>
        </button>
        {portals && <div id="portals-vak" className="kop-vak" onClick={(e) => { if (e.target.closest('a')) setPortals(false) }}><Portals variant="menu" /></div>}
      </div>
    </header>
  )
}
