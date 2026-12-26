// Baut nach `vite build` für jede Seite eine fertige HTML-Datei, damit Suchmaschinen
// und KI-Dienste den Inhalt lesen können, ohne JavaScript auszuführen.
// Im Browser übernimmt React danach die fertige Seite (hydrateRoot in main.tsx).
// Dazu: 404.html für unbekannte Adressen und sitemap.xml aus derselben Seitenliste.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(wurzel, 'dist')
const serverBundle = path.join(wurzel, 'dist-ssr', 'entry-server.js')

const vorlage = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const { render, seiten, nichtGefunden, seitenOhneIndex, organisation, strukturierteDaten, uebungen, SITE_URL } =
  await import(pathToFileURL(serverBundle).href)

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Setzt Titel, Beschreibung und Zusatz-Tags in die Vorlage und den gerenderten Inhalt in #root. */
function seite(url, meta, kopf) {
  const inhalt = render(url)
  if (!inhalt.trim()) throw new Error(`Leere Seite beim Vorab-Rendern: ${url}`)
  return vorlage
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${attr(meta.title)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${attr(meta.description)}" />`)
    .replace(/<meta\s+property="og:title"[\s\S]*?\/>/, `<meta property="og:title" content="${attr(meta.title)}" />`)
    .replace(/<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${attr(meta.description)}" />`)
    .replace('</head>', `${kopf.map((z) => `  ${z}\n`).join('')}  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${inhalt}</div>`)
}

// JSON in <script>: "<" escapen, damit kein Text das Tag vorzeitig schließt.
const jsonLd = (daten) =>
  `<script type="application/ld+json">${JSON.stringify(daten).replace(/</g, '\\u003c')}</script>`

for (const [pfad, meta] of Object.entries(seiten)) {
  const kopf = [`<link rel="canonical" href="${SITE_URL}${pfad}" />`]
  if (pfad === '/') kopf.push(jsonLd(organisation))
  for (const daten of strukturierteDaten[pfad] ?? []) kopf.push(jsonLd(daten))
  // /impressum -> impressum.html; Vercel liefert sie dank "cleanUrls" unter /impressum aus.
  const ziel = path.join(dist, pfad === '/' ? 'index.html' : `${pfad.slice(1)}.html`)
  fs.writeFileSync(ziel, seite(pfad, meta, kopf))
  console.log(`vorab gerendert: ${pfad}`)
}

// Nicht für Suchmaschinen: Seiten hinter QR-Code, Mail oder geteiltem Link und die Fehlerseite, die Vercel bei jeder
// Adresse zeigt, die es nicht gibt (mit Status 404).
for (const [pfad, meta] of [...Object.entries(seitenOhneIndex), ['/404', nichtGefunden]]) {
  const datei = `${pfad.slice(1)}.html`
  fs.writeFileSync(path.join(dist, datei), seite(pfad, meta, ['<meta name="robots" content="noindex" />']))
  console.log(`vorab gerendert: ${datei}`)
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Object.keys(seiten).map((pfad) => `  <url><loc>${SITE_URL}${pfad}</loc></url>`),
  '</urlset>',
  '',
].join('\n')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
console.log('geschrieben: sitemap.xml')

// Weiterleitungen gehen bei Vercel vor: Liegt eine Datei unter einer weitergeleiteten Adresse, bekommt
// der Browser statt ihr die Startseite. So fehlten am 25.12.2026 alle Bilder unter /start/ in der Vorschau.
const { redirects } = JSON.parse(fs.readFileSync(path.join(wurzel, 'vercel.json'), 'utf8'))
const weitergeleitet = redirects.map(({ source }) => {
  const [anfang, rest] = source.split('/:path*')
  if (rest || anfang.includes(':')) throw new Error(`Weiterleitung lässt sich hier nicht prüfen: ${source}`)
  return { source, trifft: (url) => url === anfang || (rest === '' && url.startsWith(`${anfang}/`)) }
})
for (const datei of fs.readdirSync(dist, { recursive: true, withFileTypes: true })) {
  if (!datei.isFile()) continue
  const url = `/${path.relative(dist, path.join(datei.parentPath, datei.name)).split(path.sep).join('/')}`
  const verdeckt = weitergeleitet.find((w) => w.trifft(url) || w.trifft(url.replace(/\.html$/, '')))
  if (verdeckt) throw new Error(`${url} ist nicht erreichbar, vercel.json leitet ${verdeckt.source} um`)
}
console.log('geprüft: keine Datei liegt unter einer Weiterleitung')

// Im Baukasten hat jede Übung ein Abspielzeichen, also muss es zu jeder den Ausschnitt geben.
const ohneFilm = uebungen.filter((u) => !fs.existsSync(path.join(dist, u.film)))
if (ohneFilm.length) throw new Error(`Kurzvideo fehlt: ${ohneFilm.map((u) => u.id).join(', ')}`)
console.log(`geprüft: ${uebungen.length} Übungen haben ein Kurzvideo`)

fs.rmSync(path.join(wurzel, 'dist-ssr'), { recursive: true, force: true })
