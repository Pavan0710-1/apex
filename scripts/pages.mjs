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
    .replace(
      '<div id="app"></div>',
      () => '<div id="app" data-route="' + route + '">' + render(route) + '</div>'
    )
  await writeFile('dist/' + route + '.html', html)
}
