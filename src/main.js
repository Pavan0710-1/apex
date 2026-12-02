import { startRestoration } from './restoration.js'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/inter/latin-700.css'
import '@fontsource/barlow-condensed/latin-700.css'
import '@fontsource/barlow-condensed/latin-800.css'
import './style.css'
import { site, services, packages, choices, estimate, money, recommendations, treatmentComparison, serviceSelections } from './content.js'
import { icon, pages, render, serviceDetail } from './views.js'

const app = document.getElementById('app')
const file = location.pathname.split('/').at(-1)
const requestedRoute = file?.replace(/\.html$/, '') || 'index'
const route = app.dataset.route || (Object.hasOwn(pages, requestedRoute) ? requestedRoute : 'index')
if (!app.dataset.route) {
  app.innerHTML = render(route)
  document.title = pages[route].title + ' | APEX Auto'
}

const motion = matchMedia('(prefers-reduced-motion: reduce)')
const params = new URLSearchParams(location.search)
const menu = document.querySelector('.menu-toggle')
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'false'
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
  menu.innerHTML = icon(open ? 'close' : 'menu')
})
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  const expandedServiceMenu = document.querySelector('.nav-services[open]')
  if (expandedServiceMenu) {
    expandedServiceMenu.open = false
    expandedServiceMenu.querySelector('summary').focus()
  } else if (menu.getAttribute('aria-expanded') === 'true') {
    menu.click()
    menu.focus()
  }
})
document.addEventListener('click', (event) => {
  const open = document.querySelector('.nav-services[open]')
  if (open && !open.contains(event.target)) open.open = false
})

const studio = document.querySelector('.restoration')
if (studio) startRestoration(studio)

const scenePicker = document.querySelector('.scene-picker')
scenePicker?.addEventListener('click', (event) => {
  const control = event.target.closest('[data-scene]')
  if (!control || control.getAttribute('aria-pressed') === 'true') return
  const image = document.querySelector('.hero-media')
  const key = control.dataset.scene
  image.removeAttribute('srcset')
  image.src = './media/' + site.images[key]
  image.alt = control.getAttribute('aria-label')
  if (['atelier','alpine'].includes(key)) image.srcset = './media/' + key + '-mobile.webp 850w, ./media/' + key + '.webp 1536w'
  scenePicker.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false')
  control.setAttribute('aria-pressed', 'true')
  if (!motion.matches) image.animate([{filter:'brightness(.6)'},{filter:'brightness(1)'}], {duration:420})
})

const explorer = document.querySelector('[data-service-explorer]')
explorer?.addEventListener('click', (event) => {
  const control = event.target.closest('[data-service]')
  if (!control || control.getAttribute('aria-pressed') === 'true') return
  explorer.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false')
  control.setAttribute('aria-pressed', 'true')
  const panel = explorer.querySelector('.service-detail')
  panel.innerHTML = serviceDetail(services.find((s) => s.id === control.dataset.service))
  if (!motion.matches)
    panel.querySelector('img').animate(
      [
        { clipPath: 'inset(0 0 0 22%)', transform: 'scale(1.06)' },
        { clipPath: 'inset(0)', transform: 'scale(1)' }
      ],
      { duration: 590, easing: 'cubic-bezier(.2,.7,.2,1)' }
    )
})

for (const comparison of document.querySelectorAll('[data-compare]')) {
  const range = comparison.querySelector('input')
  function updateDivider() {
    comparison.querySelectorAll('[data-cut]').forEach(button => {
      button.setAttribute('aria-pressed',String(button.dataset.cut === range.value))
    })
    comparison.style.setProperty('--position', range.value + '%')
    range.setAttribute('aria-valuetext', range.value + '% before')
  }
  range.addEventListener('input',updateDivider)
  comparison.addEventListener('click',event => {
    const button = event.target.closest('[data-cut]')
    if (!button) return
    range.value = button.dataset.cut
    updateDivider()
  })
  updateDivider()
}
for (const button of document.querySelectorAll('[data-layer-toggle]')) {
  button.addEventListener('click', () => {
    const active = button.closest('[data-layers]').classList.toggle('exploded')
    button.setAttribute('aria-pressed', String(active))
    button.innerHTML = (active ? 'Reassemble layers ' : 'Explode layers ') + icon('diagonal')
    button.parentElement.querySelector('p').textContent = active
      ? 'Top: clear protection film. Middle: factory clear coat. Bottom: coloured paint.'
      : 'View how paint, clear coat and protection film sit together. Diagram is illustrative.'
  })
}

const gallery = document.querySelector('.gallery-dialog')
if (gallery) {
  const enlarged = gallery.querySelector('img')
  for (const button of document.querySelectorAll('[data-gallery]')) {
    button.addEventListener('click', () => {
      const image = button.querySelector('img')
      enlarged.src = image.src
      enlarged.alt = image.alt
      gallery.showModal()
    })
  }
  gallery.querySelector('button').addEventListener('click', () => gallery.close())
  gallery.addEventListener('click', (event) => {
    if (event.target === gallery) gallery.close()
  })
}

function appendPairs(container, rows) {
  const list = document.createElement('dl')
  for (const [label, value] of rows) {
    const entry = document.createElement('div')
    const term = document.createElement('dt')
    const definition = document.createElement('dd')
    term.textContent = label
    definition.textContent = value
    entry.append(term, definition)
    list.append(entry)
  }
  container.append(list)
}

const configurator = document.querySelector('[data-config]')
const viewport = document.querySelector('[data-vehicle]')
let viewer
let selection = {}
if (configurator) {
  const result = document.querySelector('[data-estimate]')
  const quoteLink = document.querySelector('[data-quote-link]')
  const initial = serviceSelections[params.get('treatmentId')]
  if (Array.isArray(initial)) configurator.elements[initial[0]].value = initial[1]
  const refresh = () => {
    selection = Object.fromEntries(new FormData(configurator))
    const { selected, total } = estimate(selection)
    result.replaceChildren()
    appendPairs(
      result,
      selected
        .filter((item) => item.id !== 'budget' && item.value !== 'None')
        .map((item) => [item.label, item.value + (item.price && total ? ' · ' + money(item.price) : '')])
    )
    const price = document.createElement('p')
    price.className = 'total'
    price.textContent = total ? money(total) + ' AUD' : 'Select a paid treatment'
    result.append(price)
    const budget = Number(selection.budget.replace(/\D/g, ''))
    if (budget && total > budget) {
      const tip = document.createElement('p')
      tip.className = 'budget-tip'
      tip.textContent = 'This selection is ' + money(total - budget) + ' over your preferred budget.'
      result.append(tip)
    }
    quoteLink.href = './quote.html?' + new URLSearchParams(selection)
    document.querySelector('[data-spec]').textContent = [selection.colour, selection.finish, selection.wheels, selection.tint === 'None' ? 'Clear glass' : selection.tint + ' tint'].join(' · ') +
      (selection.protection === 'None' ? '' : ' · Highlighted film coverage: ' + selection.protection)
    viewer?.update(selection)
    configurator.querySelectorAll('[data-colour]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.colour === selection.colour))
    })
  }
  configurator.addEventListener('click', event => {
    const swatch = event.target.closest('[data-colour]')
    if (swatch) {
      configurator.elements.colour.value = swatch.dataset.colour
      refresh()
    }
    const recommendation = event.target.closest('[data-recommend]')
    if (recommendation) {
      const preset = recommendations[recommendation.dataset.recommend]
      for (const name of ['detailing','protection','ceramic','treatment','extra','tint']) configurator.elements[name].value = 'None'
      for (const [name,value] of Object.entries(preset.selection)) configurator.elements[name].value = value
      configurator.querySelector('[data-recommendation]').textContent = preset.explanation
      configurator.querySelectorAll('[data-recommend]').forEach(button => button.setAttribute('aria-pressed',String(button===recommendation)))
      refresh()
    }
  })
  configurator.addEventListener('change', event => {
    if (['detailing','protection','ceramic','treatment','extra','tint'].includes(event.target.name)) clearRecommendation()
    refresh()
  })
  function clearRecommendation() {
    configurator.querySelectorAll('[data-recommend]').forEach(button => button.setAttribute('aria-pressed','false'))
    configurator.querySelector('[data-recommendation]').textContent = ''
  }
  configurator.addEventListener('reset',clearRecommendation)
  configurator.addEventListener('reset', () => queueMicrotask(refresh))
  refresh()
}

if (viewport) {
  const load = viewport.querySelector('.vehicle-load')
  const controls = viewport.querySelector('.vehicle-controls')
  const help = viewport.querySelector('.vehicle-help')
  load.addEventListener('click', async () => {
    load.disabled = true
    help.textContent = 'Loading interactive model…'
    try {
      const canvasHost = viewport.querySelector('.vehicle-canvas')
      const { mountConcept } = await import('./concept-studio.js')
      viewer = await mountConcept(canvasHost, motion)
      if (configurator) {
        viewer.update(selection)
        const selector = document.querySelector('.camera-selector')
        selector.hidden = false
        selector.addEventListener('click', event => {
          const control = event.target.closest('[data-view]')
          if (!control) return
          viewer.setView(control.dataset.view)
          selector.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button===control)))
        })
      }
      else viewer.treat(.79)
      viewport.querySelector('.vehicle-image').hidden = true
      load.hidden = true
      controls.hidden = false
      controls.querySelector('button').focus()
      help.textContent = 'Drag or use the arrow buttons to rotate'
    } catch {
      help.textContent = '3D is unavailable on this device. The studio photo is shown.'
      load.disabled = false
    }
  })
  controls.addEventListener('click', (event) => {
    const button = event.target.closest('[data-rotate]')
    if (button) viewer?.rotate((Number(button.dataset.rotate) * Math.PI) / 6)
  })
}

function dateInAustralia(offset = 0) {
  const date = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Australia/Brisbane',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date())
  const day = new Date(date + 'T12:00:00Z')
  day.setUTCDate(day.getUTCDate() + offset)
  return day.toISOString().slice(0, 10)
}

const form = document.querySelector('[data-multi]')
if (form) {
  const mode = form.dataset.multi
  const next = form.querySelector('[data-next]')
  const back = form.querySelector('[data-back]')
  const steps = [...form.querySelectorAll('[data-step]')]
  const service = form.elements.service
  const serviceNames = [...services.map((s) => s.name), ...packages.map((p) => p.name + ' package')]
  if (serviceNames.includes(params.get('service'))) service.value = params.get('service')
  let configuration
  let active = 0

  if (mode === 'book') {
    const day = form.elements.date
    const time = form.elements.time
    day.min = dateInAustralia()
    day.max = dateInAustralia(site.booking.daysAhead)
    const refreshTimes = () => {
      const closed = new Date(day.value + 'T12:00:00Z').getUTCDay() === site.booking.closedDay
      day.setCustomValidity(closed ? 'Sample appointments are available Monday to Saturday.' : '')
      const valid = Boolean(day.value) && day.validity.valid
      time.replaceChildren(new Option(valid ? 'Choose a time' : 'Choose an available day first', ''))
      if (valid) time.append(...site.booking.times.map((item) => new Option(item, item)))
      time.disabled = !valid
    }
    day.addEventListener('change', refreshTimes)
    day.addEventListener('input', refreshTimes)
    refreshTimes()
  } else if (choices.some((choice) => choice.values.some(([value]) => value === params.get(choice.id)))) {
    configuration = estimate(Object.fromEntries(params))
    const configuredOption = [...service.options].find(option => option.value === 'Custom configured package')
    configuredOption.disabled = false
    service.value = configuredOption.value
    const context = form.querySelector('.quote-context')
    service.addEventListener('change', () => { context.hidden = service.value !== configuredOption.value })
    context.hidden = false
    context.textContent =
      'Configured package: ' +
      configuration.selected[0].value +
      ' · ' +
      money(configuration.total) +
      ' AUD sample total.'
  }

  function showStep(index) {
    active = index
    for (const [i, step] of steps.entries()) {
      step.hidden = i !== index
      step.disabled = i !== index
    }
    back.hidden = index === 0
    form.querySelector('.step-count').textContent = 'Step ' + (index + 1) + ' of ' + steps.length
    next.innerHTML =
      (index === steps.length - 1 ? (mode === 'book' ? 'Preview booking ' : 'Preview quote ') : 'Continue ') +
      icon('diagonal')
    steps[index].querySelector('input, select')?.focus()
  }

  back.addEventListener('click', () => showStep(active - 1))
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (active < steps.length - 1) {
      showStep(active + 1)
      return
    }
    const result = document.querySelector('.form-result')
    const confirmation = document.createElement('div')
    confirmation.className = 'confirmation'
    const heading = document.createElement('h2')
    heading.textContent = mode === 'book' ? 'Demo booking complete.' : 'Sample quote complete.'
    const rows = [
      ['Vehicle', form.elements.vehicle.value],
      ['Service', service.value],
      ['Paint condition', form.elements.paint.value]
    ]
    if (mode === 'book') {
      rows.push([
        'Sample appointment',
        form.elements.date.value + ' at ' + form.elements.time.value + ' AEST'
      ])
    } else {
      const price =
        service.value === 'Custom configured package'
          ? configuration?.total
          : (services.find((s) => s.name === service.value)?.price ??
            packages.find((p) => p.name + ' package' === service.value)?.price)
      if (service.value === 'Custom configured package' && configuration) {
        for (const item of configuration.selected.filter(item => item.value !== 'None')) {
          rows.push([item.label, item.value + (item.price && configuration.total ? ' · ' + money(item.price) : '')])
        }
      }
      if (price !== undefined) rows.push(['Illustrative estimate', money(price) + ' AUD'])
    }
    const notice = document.createElement('p')
    notice.textContent =
      'This is a demonstration. No details were sent, payment taken or appointment reserved.'
    const again = document.createElement('a')
    again.className = 'button outline'
    again.href = './' + mode + '.html'
    again.textContent = 'Start again'
    confirmation.append(heading)
    appendPairs(confirmation, rows)
    confirmation.append(notice, again)
    result.replaceChildren(confirmation)
    form.reset()
    form.hidden = true
    result.hidden = false
    result.focus()
  })
}

document.querySelector('[data-contact]')?.addEventListener('submit', (event) => {
  event.preventDefault()
  event.currentTarget.reset()
  event.currentTarget.querySelector('[data-contact-result]').hidden = false
})

if (!motion.matches && matchMedia('(pointer: fine) and (min-width: 761px)').matches) {
  const buttons = document.querySelectorAll('.hero .button, .nav-quote')
  for (const button of buttons) {
    button.addEventListener('pointermove', (event) => {
      if (motion.matches) return
      button.style.setProperty(
        '--mx',
        event.offsetX * site.motion.magneticStrength -
          (button.clientWidth * site.motion.magneticStrength) / 2 +
          'px'
      )
      button.style.setProperty(
        '--my',
        event.offsetY * site.motion.magneticStrength -
          (button.clientHeight * site.motion.magneticStrength) / 2 +
          'px'
      )
    })
    button.addEventListener('pointerleave', () => {
      button.style.removeProperty('--mx')
      button.style.removeProperty('--my')
    })
  }
  if (route === 'index') {
    import('./motion.js')
      .then(({ startMotion }) => {
        if (!motion.matches) startMotion(motion)
      })
      .catch(() => {})
  }
}

const comparisonControls = [...document.querySelectorAll('[data-compare-service]')]
if (comparisonControls.length) {
  const updateComparison = () => {
    comparisonControls.forEach((control,index) => {
      const treatment = treatmentComparison[Number(control.value)]
      document.querySelectorAll('[data-compare-name]')[index].textContent = treatment.name
      document.querySelectorAll('[data-compare-row]').forEach(row => {
        row.querySelectorAll('td')[index].textContent = treatment[row.dataset.compareRow]
      })
    })
  }
  comparisonControls.forEach(control => control.addEventListener('change',updateComparison))
  updateComparison()
}
