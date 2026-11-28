// Pré-rendu statique : génère une page HTML par langue et par route, le sitemap multilingue,
// robots.txt, la page racine (redirection de langue), 404.html et l'enveloppe de l'admin.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')
const entry = fs.readdirSync(ssrDir).find((f) => /^entry-server\.(m?js)$/.test(f))
const { render, getPagePaths, LANGS, SITE_URL, BASE } = await import(pathToFileURL(path.join(ssrDir, entry)).href)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const base = BASE // base de déploiement (ex. "/" ou "/elamel/")

function headTags(h, extra = '') {
  return [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<meta name="robots" content="${h.noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${esc(h.canonical)}" data-seo />`,
    ...h.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" data-seo />`),
    `<meta property="og:type" content="${esc(h.og.type)}" />`,
    `<meta property="og:title" content="${esc(h.og.title)}" />`,
    `<meta property="og:description" content="${esc(h.og.description)}" />`,
    `<meta property="og:url" content="${esc(h.og.url)}" />`,
    `<meta property="og:image" content="${esc(h.og.image)}" />`,
    `<meta property="og:locale" content="${esc(h.og.locale)}" />`,
    `<meta property="og:site_name" content="${esc(h.og.siteName)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    extra,
  ].join('\n    ')
}

function orgJsonLd(lang) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: 'Association El Amel CPMC',
    alternateName: ["Association El-Amel d'aide aux personnes atteintes de cancer", 'جمعية الأمل'],
    url: `${SITE_URL}/${lang}/`,
    logo: `${SITE_URL}/img/icon-512.png`,
    telephone: '+213 557 72 32 83',
    email: 'association.elamel@yahoo.fr',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Centre Pierre et Marie Curie, Place du 1er Mai',
      postalCode: '16000',
      addressLocality: 'Alger',
      addressCountry: 'DZ',
    },
    memberOf: [
      { '@type': 'Organization', name: 'Fédération algérienne des associations de patients atteints de cancer (FAAPAC)' },
      { '@type': 'Organization', name: 'Union for International Cancer Control (UICC)', url: 'https://www.uicc.org/' },
    ],
    sameAs: ['https://www.facebook.com/p/Association-El-Amel-CPMC-100076056212618/'],
  }
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`
}

function page(html, head, extra) {
  return template
    .replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${head.lang}" dir="${head.dir}">`)
    .replace('<!--app-head-->', headTags(head, extra))
    .replace('<!--app-html-->', html)
}

function write(rel, content) {
  const file = path.join(dist, rel)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content)
}

const paths = getPagePaths()
const urls = []
let count = 0
for (const lang of LANGS) {
  for (const p of paths) {
    const route = `/${lang}${p ? `/${p}` : ''}`
    const { html, head } = render(route)
    if (!head.title) throw new Error(`Pas de balises SEO pour ${route}`)
    write(path.join(route, 'index.html'), page(html, head, p === '' ? orgJsonLd(lang) : ''))
    count++
  }
}
for (const p of paths) urls.push(p)

// Sitemap multilingue avec hreflang
const today = new Date().toISOString().slice(0, 10)
const loc = (l, p) => `${SITE_URL}/${l}/${p ? `${p}/` : ''}`
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .flatMap((p) =>
    LANGS.map(
      (l) => `  <url>
    <loc>${loc(l, p)}</loc>
    <lastmod>${today}</lastmod>
${LANGS.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${loc(a, p)}" />`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc('fr', p)}" />
  </url>`
    )
  )
  .join('\n')}
</urlset>
`
write('sitemap.xml', sitemap)
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: ${base}admin/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

// Enveloppe vide (rendu côté client) : admin + 404 GitHub Pages
const shell = (title, robots) =>
  template
    .replace('<!--app-head-->', `<title>${title}</title>\n    <meta name="robots" content="${robots}" />`)
    .replace('<!--app-html-->', '')
write('admin/index.html', shell('Administration — Association El Amel CPMC', 'noindex, nofollow'))
write('404.html', shell('Association El Amel CPMC', 'noindex'))

// Page racine : redirection vers la langue préférée du visiteur
const rootHead = render('/fr').head
write(
  'index.html',
  `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Association El Amel CPMC — جمعية الأمل</title>
    <meta name="description" content="${esc(rootHead.description)}" />
    ${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE_URL}/${l}/" />`).join('\n    ')}
    <link rel="alternate" hreflang="x-default" href="${SITE_URL}/fr/" />
    <link rel="canonical" href="${SITE_URL}/fr/" />
    <link rel="icon" type="image/png" href="${base}favicon.png" />
    <script>
      (function () {
        var langs = ${JSON.stringify(LANGS)}, l = 'fr';
        try { var s = localStorage.getItem('elamel-lang'); if (langs.indexOf(s) > -1) l = s; else {
          var n = (navigator.languages || [navigator.language || '']).map(function (x) { return String(x).slice(0, 2).toLowerCase(); });
          for (var i = 0; i < n.length; i++) if (langs.indexOf(n[i]) > -1) { l = n[i]; break; } } } catch (e) {}
        location.replace('${base}' + l + '/');
      })();
    </script>
    <noscript><meta http-equiv="refresh" content="0; url=${base}fr/" /></noscript>
    <style>body{font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;color:#2a1838}a{color:#4b2470;margin:0 .5rem}</style>
  </head>
  <body>
    <p><a href="${base}fr/">Français</a> · <a href="${base}ar/" lang="ar">العربية</a> · <a href="${base}en/" lang="en">English</a></p>
  </body>
</html>
`
)
write('.nojekyll', '')
fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`✓ Pré-rendu : ${count} pages (${LANGS.length} langues), sitemap.xml, robots.txt, 404.html, admin/`)
