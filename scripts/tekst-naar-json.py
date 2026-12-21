"""Tekstbestanden (inhoud/<slug>.md) naar de website (public/data/<slug>.json + public/i/<slug>/...).

Sinds december 2026 de bron van de handleidingen (Word is losgelaten). Draai na word-naar-json.py.
Opbouw van een bestand: zie inhoud/LEESMIJ.md.
"""
import glob, html, json, os, re, shutil, sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IN = os.path.join(ROOT, 'inhoud')
OUT_DATA = os.path.join(ROOT, 'public', 'data')
OUT_I = os.path.join(ROOT, 'public', 'i')
KLEUR = {'': 'b', 'b': 'b', 'g': 'g', 'o': 'o', 'r': 'r'}
SCHAAL = 1.5   # {echt}: zoveel beeldpunten van een schermafbeelding per pixel op de site
KADER = {'tip': ('tip', 'Tip'), 'letop': ('warn', 'Let op'), 'veilig': ('danger', 'Veilig'), 'info': ('info', 'Goed om te weten')}


def slugify(t):
    t = t.lower().replace('ë', 'e').replace('é', 'e').replace('ï', 'i')
    return re.sub(r'[^a-z0-9]+', '-', t).strip('-')


ACTIEF = [None]   # de Omzetter die nu bezig is (voor {{Knop}})


def knop(m):
    """{{Weld}} = plaatje van de echte knop uit beeld/<slug>/knoppen/weld.webp, anders de naam als knop.
    {{!Herschrijven}} = rode rand: niet aanklikken."""
    naam = m.group(1).strip()
    rood = naam.startswith('!')
    naam = naam.lstrip('!').strip()
    extra = ' knop-r' if rood else ''
    o = ACTIEF[0]
    if o and slugify(naam):
        pad = f'beeld/{o.slug}/knoppen/{slugify(naam)}.webp'
        if os.path.exists(os.path.join(IN, pad)):
            w, h = Image.open(os.path.join(IN, pad)).size
            return f'<img class="knop{" hoog" if h > w * 0.6 else ""}{extra}" alt="{naam}" src="{o.beeld(pad)}"/>'
    return f'<span class="knop knop-t{extra}">{naam}</span>'


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'\{\{(.+?)\}\}', knop, t)                                  # {{Weld}}
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    # [Teams](#/teams) = link naar een andere handleiding, [tekst](https://...) = link naar buiten
    t = re.sub(r'\[([^\[\]]+)\]\((#/[^ )]+)\)', r'<a href="\2">\1</a>', t)
    t = re.sub(r'\[([^\[\]]+)\]\((https://[^ )]+)\)', r'<a href="\2" target="_blank" rel="noopener">\1</a>', t)
    t = re.sub(r'\[([bgor]?)(\d{1,2})\]', lambda m: f'<span class="k k-{KLEUR[m.group(1)]}">{m.group(2)}</span>', t)
    t = re.sub(r'\[\[(.+?)\]\]', r'<kbd>\1</kbd>', t)                      # [[Ctrl + G]]
    t = re.sub(r'\(\((https://[^ )]+)\)\)', r'<a href="\1" target="_blank" rel="noopener">\1</a>', t)
    return t


class Omzetter:
    def __init__(self, slug):
        self.slug, self.beelden = slug, []
        ACTIEF[0] = self

    def beeld(self, pad):
        bron = os.path.join(IN, pad)
        if not os.path.exists(bron):
            raise FileNotFoundError(pad)
        doel = os.path.join(OUT_I, os.path.relpath(bron, os.path.join(IN, 'beeld')))
        os.makedirs(os.path.dirname(doel), exist_ok=True)
        shutil.copyfile(bron, doel)
        self.beelden.append(pad)
        return 'i/' + os.path.relpath(doel, OUT_I).replace(os.sep, '/')

    def figuur(self, alt, pad, soort=''):
        src = self.beeld(pad)
        klas, stijl = {'{klein}': ' small', '{echt}': ' echt'}.get(soort, ''), ''
        if soort == '{echt}':  # schermafbeelding op vaste schaal: overal even grote letters
            with Image.open(os.path.join(IN, pad)) as im:
                stijl = f' style="--b:{round(im.width / SCHAAL)}px"'
        cap = f'<figcaption>{inline(alt)}</figcaption>' if alt else ''
        return (f'<figure class="shot{klas}"{stijl}><button aria-label="Vergroot de afbeelding" class="zoom" type="button">'
                f'<img alt="{html.escape(alt)}" loading="lazy" decoding="async" src="{src}"/></button>{cap}</figure>')

    def blok(self, regels):
        """Eén stuk tekst (intro of hoofdstuk) naar HTML."""
        uit, i, letter = [], 0, 0
        while i < len(regels):
            r = regels[i].rstrip()
            if not r.strip():
                i += 1; continue
            if r.startswith('+ '):                       # stap: A, B, C ...
                items = []
                while i < len(regels) and regels[i].startswith('+ '):
                    items.append(f'<li><span class="badge">{chr(65 + letter)}</span><div class="st">{inline(regels[i][2:].strip())}</div></li>')
                    letter += 1; i += 1
                    # een afbeelding of film direct onder een stap hoort bij die stap
                    while i < len(regels) and re.match(r'^\s+(!|\S)', regels[i]) and regels[i].startswith('  '):
                        items[-1] = items[-1][:-len('</div></li>')] + self.blok([regels[i].strip()]) + '</div></li>'
                        i += 1
                uit.append('<ol class="steps">' + ''.join(items) + '</ol>')
                continue
            if r.startswith('- '):
                items = []
                while i < len(regels) and regels[i].startswith('- '):
                    items.append(f'<li>{inline(regels[i][2:].strip())}</li>'); i += 1
                uit.append('<ul>' + ''.join(items) + '</ul>'); continue
            if re.match(r'^\d+\. ', r):                # genummerde lijst
                items = []
                while i < len(regels) and re.match(r'^\d+\. ', regels[i]):
                    items.append(f'<li>{inline(regels[i].split(". ", 1)[1].strip())}</li>'); i += 1
                uit.append('<ol>' + ''.join(items) + '</ol>'); continue
            if r.startswith('|'):
                rijen = []
                while i < len(regels) and regels[i].startswith('|'):
                    cellen = [c.strip() for c in regels[i].strip().strip('|').split('|')]
                    if not all(re.fullmatch(r':?-+:?', c) for c in cellen):
                        rijen.append(cellen)
                    i += 1
                kop = ''.join(f'<th>{inline(c)}</th>' for c in rijen[0])
                body = ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in rij) + '</tr>' for rij in rijen[1:])
                uit.append(f'<div class="tw"><table><thead><tr>{kop}</tr></thead><tbody>{body}</tbody></table></div>'); continue
            if r.startswith('```'):                     # codeblok
                i, code = i + 1, []
                while i < len(regels) and not regels[i].startswith('```'):
                    code.append(regels[i]); i += 1
                i += 1
                uit.append('<div class="code"><pre>' + html.escape('\n'.join(code), quote=False) + '</pre></div>'); continue
            if r.startswith('!plek '):                  # plek voor een beeld dat nog komt: niet op de site, wel in het logboek
                print(f'  nog nodig bij {self.slug}: {r[6:].strip()}'); i += 1; continue
            if r.startswith('??? '):                    # ??? Meer weten: titel ... ???
                titel, i, binnen = r[4:].strip(), i + 1, []
                while i < len(regels) and regels[i].strip() != '???':
                    binnen.append(regels[i]); i += 1
                i += 1
                uit.append(f'<details class="meer"><summary>{inline(titel)}</summary>{self.blok(binnen)}</details>'); continue
            m = re.match(r'^!(tip|letop|veilig|info)(?::\s*([^|]+?))?\s*\|\s*(.+)$', r)
            if m:
                soort, std = KADER[m.group(1)]
                delen = [d.strip() for d in m.group(3).split('|')]
                tekst = ''.join(f'<p>{inline(d)}</p>' for d in delen)
                uit.append(f'<aside class="blk {soort}"><p class="blk-t">{inline(m.group(2) or std)}</p>{tekst}</aside>'); i += 1; continue
            m = re.match(r'^!film\[(.*?)\]\((.+?)\)$', r)
            if m:
                cap, pad = m.group(1), m.group(2)
                uit.append(f'<figure class="anim video lus"><button type="button" class="lus-knop" aria-label="Filmpje afspelen of stilzetten: {html.escape(cap)}">'
                           f'<video src="{pad}.mp4" poster="{pad}.jpg" muted loop playsinline preload="none"></video>'
                           f'<span class="lus-play" aria-hidden="true">▶</span></button><figcaption>{inline(cap)}</figcaption></figure>'); i += 1; continue
            rij = re.findall(r'!\[(.*?)\]\((.+?)\)(\{klein\}|\{echt\})?', r)
            if len(rij) > 1 and re.fullmatch(r'(\s*!\[.*?\]\(.+?\)(\{klein\}|\{echt\})?\s*)+', r):
                uit.append('<div class="mt-row">' + ''.join(self.figuur(c, p, k or '{klein}') for c, p, k in rij) + '</div>'); i += 1; continue
            m = re.match(r'^!\[(.*?)\]\((.+?)\)(\{klein\}|\{echt\})?$', r)
            if m:
                uit.append(self.figuur(m.group(1), m.group(2), m.group(3))); i += 1; continue
            if r.startswith('## '):
                uit.append(f'<h3>{inline(r[3:].strip())}</h3>'); letter = 0; i += 1; continue
            uit.append(f'<p>{inline(r.strip())}</p>'); i += 1
        return ''.join(uit)

    def zet_om(self, tekst):
        m = re.match(r'^---\n(.*?)\n---\n(.*)$', tekst, re.S)
        if not m:
            raise ValueError('kop met --- ontbreekt')
        kop = dict(re.findall(r'^(\w+):\s*(.*)$', m.group(1), re.M))
        delen = re.split(r'^# (.+)$', m.group(2), flags=re.M)
        intro = self.blok(delen[0].split('\n'))
        start = f'<aside class="blk start"><p class="blk-t">Voor je begint</p><p>{inline(kop["start"])}</p></aside>' if kop.get('start') else ''
        secties = [{'id': slugify(t), 'titel': t.strip(), 'html': self.blok(b.split('\n'))} for t, b in zip(delen[1::2], delen[2::2])]
        return {'slug': self.slug, 'titel': kop['titel'], 'sub': kop.get('sub', ''), 'start': start, 'intro': intro,
                'versie': kop.get('versie', ''), 'bron': f'inhoud/{self.slug}.md', 'secties': secties}


if __name__ == '__main__':
    os.makedirs(OUT_DATA, exist_ok=True); os.makedirs(OUT_I, exist_ok=True)
    fouten = 0
    for pad in sorted(glob.glob(os.path.join(IN, '*.md'))):
        slug = os.path.basename(pad)[:-3]
        if slug.upper() == 'LEESMIJ':
            continue
        o = Omzetter(slug)
        try:
            data = o.zet_om(open(pad, encoding='utf-8').read().replace('\r\n', '\n'))
        except Exception as ex:
            fouten += 1; print(f'::error::inhoud/{slug}.md kon niet worden omgezet: {ex!r}'); continue
        with open(os.path.join(OUT_DATA, slug + '.json'), 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False)
        print(f'{slug}: inhoud/{slug}.md · {len(data["secties"])} hoofdstukken · {len(o.beelden)} afbeeldingen')
    sys.exit(1 if fouten else 0)
