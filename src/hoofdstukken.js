// Hoofdstukken verdelen in taken (afvinken) en naslag (Begrippen, Snelkaart, Extra ...), en titels zonder nummer.
const NASLAG = /^(\d+\.\s*)?(begrippen|snelkaart|extra|test jezelf|er gaat iets mis|bronnen|uitproberen|alle knoppen|alle onderdelen|alle tekens)/i
export const isNaslag = (titel) => NASLAG.test(titel.trim())
export const zonderNummer = (titel) => titel.replace(/^\d+\.\s*/, '')
