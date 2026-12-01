export const treatments = [
  ['Inspect', 'Read the surface.', 'An inspection light travels over the coupe, revealing the shape of the panels and the haze in the paint.', 'work'],
  ['Correct', 'Restore the finish.', 'Follow the polishing pad across the bonnet as the dull surface gives way to a sharper reflection.', 'hero'],
  ['Protect', 'Lay down the film.', 'A transparent film lifts away in this exploded view, then settles against the painted panel.', 'side'],
  ['Reveal', 'Catch the light.', 'Orbit the finished coupe and follow the studio reflections across the protected paint.', 'alpine']
]

export function restorationSection() {
  return `<section class="restoration" id="restoration" aria-label="Interactive detailing process">
    <div class="restoration-stage"><div class="wrap restoration-inner">
      <div class="restoration-heading"><div class="eyebrow"><i></i>INTERACTIVE DETAILING STUDIO</div>
      <h2>Inside the <em>process.</em></h2></div>
      <div class="restoration-display">
        <img class="restoration-poster" src="./media/work.webp" alt="" loading="lazy">
        <div class="restoration-model" role="img" aria-label="Three-dimensional detailing demonstration"></div>
        <div class="restoration-caption"><h3>${treatments[0][1]}</h3><p>${treatments[0][2]}</p></div>
      </div>
      <div class="restoration-controls" role="group" aria-label="Choose a treatment stage">
        ${treatments.map(([name], i) => `<button type="button" aria-pressed="${i === 0}" data-treatment="${i}">${name}</button>`).join('')}
      </div>
    </div></div></section>`
}

export function startRestoration(section) {
  const stage = section.querySelector('.restoration-stage')
  const host = section.querySelector('.restoration-model')
  const poster = section.querySelector('img')
  const buttons = [...section.querySelectorAll('[data-treatment]')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce), (max-height: 460px)')
  let viewer, progress = 0, selected = -1, frame
  function show(value) {
    progress = Math.max(0, Math.min(1, value))
    const index = Math.min(3, Math.floor(progress * 4))
    if (selected !== index) {
      selected = index
      const [, title, description, photo] = treatments[index]
      section.querySelector('h3').textContent = title
      section.querySelector('.restoration-caption p').textContent = description
      poster.src = './media/' + photo + '.webp'
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)))
    }
    viewer?.treat(progress)
  }
  function onScroll() {
    if (frame || reduced.matches) return
    frame = requestAnimationFrame(() => {
      frame = undefined
      const top = section.getBoundingClientRect().top
      const value = Math.max(0, Math.min(1, -top / Math.max(1, section.offsetHeight - stage.offsetHeight)))
      if (value !== progress) show(value)
    })
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    const value = (i + 0.5) / 4
    if (!reduced.matches) {
      const start = window.scrollY + section.getBoundingClientRect().top
      window.scrollTo({top: start + value * (section.offsetHeight - stage.offsetHeight), behavior: 'instant'})
    }
    show(value)
  }))
  const observer = new IntersectionObserver(async entries => {
    if (!entries.some(entry => entry.isIntersecting)) return
    observer.disconnect()
    try {
      const { mountVehicle } = await import('./vehicle.js')
      viewer = mountVehicle(host, { studio: true })
      viewer.update({})
      show(progress)
      poster.hidden = true
    } catch {
      host.hidden = true
    }
  }, { rootMargin: '180px' })
  observer.observe(section)
  window.addEventListener('scroll', onScroll, {passive:true})
  window.addEventListener('resize', onScroll)
  onScroll()
}
