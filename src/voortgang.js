// Voortgang en voorkeuren, alleen bewaard in deze browser (localStorage). Later eventueel met het schoolaccount.
const SLEUTEL = 'hl-voortgang-v1'
const lees = (k, std) => { try { return JSON.parse(localStorage.getItem(k)) ?? std } catch { return std } }
const schrijf = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* privé-venster: niet bewaren */ } }

const luisteraars = new Set()
export const opVerandering = (f) => { luisteraars.add(f); return () => luisteraars.delete(f) }
const meld = () => luisteraars.forEach((f) => f())

// { slug: { klaar: [hoofdstuk-id, ...], laatst: hoofdstuk-id, tijd: ms } }
export const alles = () => lees(SLEUTEL, {})
export const klaarVan = (slug) => alles()[slug]?.klaar || []
export function zetKlaar(slug, id, aan) {
  const a = alles(); const v = a[slug] || { klaar: [] }
  v.klaar = aan ? [...new Set([...v.klaar, id])] : v.klaar.filter((x) => x !== id)
  a[slug] = { ...v, tijd: Date.now() }; schrijf(SLEUTEL, a); meld()
}
export function zetLaatst(slug, id) {
  const a = alles(); const v = a[slug] || { klaar: [] }
  if (v.laatst === id) return
  a[slug] = { ...v, laatst: id, tijd: Date.now() }; schrijf(SLEUTEL, a); meld()
}
// recent geopend, nieuwste eerst
export const recent = (n = 4) => Object.entries(alles()).sort((a, b) => (b[1].tijd || 0) - (a[1].tijd || 0)).slice(0, n).map(([slug, v]) => ({ slug, ...v }))

export const menuOpenStandaard = () => lees('hl-menu-open', true)
export const bewaarMenuOpen = (open) => schrijf('hl-menu-open', open)
