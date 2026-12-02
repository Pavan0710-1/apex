import { readFile, writeFile } from 'node:fs/promises'
import { render, pages } from '../src/views.js'

const template = await readFile('dist/index.html', 'utf8')
for (const [route, page] of Object.entries(pages)) {
  const html = template
    .replace(/<title>.*?<\/title>/, () => '<title>' + page.title + ' | APEX Auto</title>')
    .replace(
      /<meta name="description" content="[^"]*">/,
      () =>
        '<meta name="description" content="' +
        page.description.replaceAll('&', '&amp;').replaceAll('"', '&quot;') +
        '">'
    )
    .replace('</head>', () => '<meta property="og:title" content="' + page.title + ' | APEX Auto"><meta property="og:type" content="website"><meta property="og:image" content="https://apex.pavanp.me/media/alpine.webp"><link rel="canonical" href="https://apex.pavanp.me/' + (route === 'index' ? '' : route + '.html') + '"></head>')
    .replace(
      '<div id="app"></div>',
      () => '<div id="app" data-route="' + route + '">' + render(route) + '</div>'
    )
  await writeFile('dist/' + route + '.html', html)
}

await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: https://apex.pavanp.me/sitemap.xml\n')
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + Object.keys(pages).map(route => '<url><loc>https://apex.pavanp.me/' + (route === 'index' ? '' : route + '.html') + '</loc></url>').join('') + '</urlset>')
