import { restorationSection } from './restoration.js'
import { site, services, packages, faq, guides, choices, money, recommendations, treatmentComparison, serviceSelections } from './content.js'

const paths = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M8 6h10v10"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  sparkle: '<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7l10-5Zm10 10-10 5-10-5m20 5-10 5-10-5"/>',
  car: '<path d="M4 17v3m16-3v3M2 12l3-6h14l3 6v5H2zm0 0h20M6 15h2m8 0h2"/>',
  menu: '<path d="M3 7h18M3 12h18M3 17h18"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>'
}
export const icon = (name) =>
  '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">' +
  paths[name] +
  '</svg>'
const mark =
  '<svg aria-hidden="true" class="brand-mark" width="44" height="36" viewBox="0 0 48 44" fill="currentColor"><path d="M1 35 20 5h9l18 30h-9L24 13 10 35zm15 0 6-9h8l5 9z"/></svg>'
const url = (id) => './' + id + '.html'
const img = (key) => './media/' + site.images[key]
const picture = (key, alt, extra = '') => '<img src="' + img(key) + '" alt="' + alt + '" ' + extra + '>'
const btn = (id, label, kind = 'primary', query = '') =>
  '<a class="button ' + kind + '" href="' + url(id) + query + '">' + label + icon('diagonal') + '</a>'
const eyebrow = (value) => '<div class="eyebrow"><i></i>' + value + '</div>'
const serviceOptions =
  '<option value="">Choose a service</option>' +
  services.map((s) => '<option>' + s.name + '</option>').join('') +
  packages.map((p) => '<option>' + p.name + ' package</option>').join('')
const tile = (id, label, direction = 'diagonal') =>
  '<a class="text-link" href="' + url(id) + '">' + label + icon(direction) + '</a>'
const brand =
  '<a class="brand" href="' +
  url('index') +
  '" aria-label="' +
  site.name +
  ' home">' +
  mark +
  '<span>APEX<small>AUTO</small></span></a>'
const current = (route, name) => (route === name ? ' aria-current="page"' : '')
const nav = (route, id, name) => '<a href="' + url(id) + '"' + current(route, id) + '>' + name + '</a>'

function header(route) {
  return (
    '<a class="skip" href="#main">Skip to content</a><div class="utility"><div class="wrap"><span><i></i> AUSTRALIAN AUTOMOTIVE WEBSITE DEMO</span><a href="' +
    site.portfolioUrl +
    '">BUILT BY ' +
    site.portfolio +
    icon('diagonal') +
    '</a></div></div>' +
    '<header class="header"><div class="wrap nav-shell">' +
    brand +
    '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open navigation">' +
    icon('menu') +
    '</button><nav id="site-nav" aria-label="Primary">' +
    nav(route, 'index', 'Home') +
    '<details class="nav-services"><summary>Services ' +
    icon('chevron') +
    '</summary><div class="nav-flyout">' +
    services.map((s) => nav(route, s.id, s.name)).join('') +
    nav(route, 'packages', 'Service packages') +
    '</div></details>' +
    nav(route, 'showcase', 'Showcase') +
    nav(route, 'configurator', 'Configurator') +
    nav(route, 'about', 'About') +
    nav(route, 'contact', 'Contact') +
    '</nav>' +
    btn('quote', 'Get a quote', 'nav-quote') +
    '</div></header>'
  )
}

function footer() {
  return (
    '<footer class="footer"><div class="wrap foot-grid"><div>' +
    brand +
    '<p>Automotive detailing, protection and customisation.</p></div><div><h2>Explore</h2>' +
    [
      ['packages', 'Packages'],
      ['showcase', 'Showcase'],
      ['care', 'Vehicle care guides'],
      ['faq', 'FAQs']
    ]
      .map(([id, label]) => tile(id, label))
      .join('') +
    '</div><div><h2>Get in touch</h2>' +
    [
      ['contact', 'Contact'],
      ['quote', 'Request a quote'],
      ['book', 'Book an appointment']
    ]
      .map(([id, label]) => tile(id, label))
      .join('') +
    '</div><div class="foot-demo"><p>APEX Auto is a demonstration website created by ' +
    site.portfolio +
    '. Quotes and bookings are simulated.</p><a class="text-link" href="' +
    site.portfolioUrl +
    '">Want a website like this?' +
    icon('diagonal') +
    '</a></div></div><div class="wrap foot-bottom"><span>© APEX Auto • Portfolio demonstration · <a href="./licenses/concept-car.txt">3D model credits</a></span><a href="#top">BACK TO TOP ↑</a></div></footer>'
  )
}

function home() {
  const highlights = [
    [0, 'sparkle', 'Detailing'],
    [2, 'shield', 'Paint protection'],
    [1, 'layers', 'Ceramic coating'],
    [6, 'car', 'Customisation']
  ]
  return (
    '<section class="hero">' +
    picture(
      'atelier',
      'A silver grand tourer under the skylight of a concrete gallery',
      'class="hero-media" fetchpriority="high" srcset="./media/atelier-mobile.webp 850w, ./media/atelier.webp 1672w" sizes="100vw"'
    ) +
    '<div class="hero-shade"></div><div class="wrap hero-inner">' +
    eyebrow('AUSTRALIAN DETAILING STUDIO') +
    '<h1>Precision<br>in every <em>detail.</em></h1><p>Premium detailing, paint protection and customisation for vehicles worth looking after.</p><div class="button-row">' +
    '<a class="button primary" href="#restoration">Explore the 3D studio ' + icon('down') + '</a>' +
    btn('configurator', 'Build your package', 'outline') +
    '</div>' +
    '<div class="hero-footer"><a href="#restoration" class="scroll-link"><span>' +
    icon('down') +
    '</span> SCROLL TO EXPLORE</a><div class="scene-picker" role="group" aria-label="Choose a showcase image">' +
    [['atelier','The atelier'],['alpine','On the road'],['interior','In the cabin']].map(([key,label],index) =>
      '<button type="button" data-scene="' + key + '" aria-pressed="' + (index === 0) + '" aria-label="' + label + '">' +
      '<img src="./media/' + key + '-thumb.webp" width="48" height="32" alt="">' + '<span>' + label + '</span></button>').join('') +
    '</div></div></div></section>' +
    restorationSection() +
    '<div class="feature-bar"><div class="wrap features">' +
    highlights
      .map(
        ([n, symbol, label]) =>
          '<a href="' + url(services[n].id) + '">' + icon(symbol) + '<span>' + label + '</span></a>'
      )
      .join('') +
    '</div></div>' +
    '<section id="services" class="wrap section"><div class="section-head"><div>' +
    eyebrow('OUR SERVICES') +
    '<h2>RESTORE. PROTECT.<br><em>REFINE.</em></h2></div>' +
    tile('packages', 'Compare service packages') +
    '</div><div class="service-explorer" data-service-explorer><div class="service-list" role="group" aria-label="Choose a service">' +
    services
      .map(
        (s, i) =>
          '<button type="button" data-service="' +
          s.id +
          '" aria-pressed="' +
          (i === 0) +
          '"><span>' +
          s.name +
          '</span>' +
          icon('arrow') +
          '</button>'
      )
      .join('') +
    '</div><div class="service-detail">' +
    serviceDetail(services[0]) +
    '</div></div></section>' +
    '<section class="showcase-band">' +
    picture('side', '', 'loading="lazy"') +
    '<div class="wrap">' +
    eyebrow('THE FINISH LINE') +
    '<h2>LOOK <em>CLOSER.</em></h2><p>See how paint clarity, light and surface protection change the finish.</p>' +
    btn('showcase', 'Explore the showcase', 'outline') +
    '</div></section>' +
    '<section class="wrap section callout"><div>' +
    eyebrow('YOUR VEHICLE, YOUR WAY') +
    '<h2>BUILD YOUR PACKAGE.</h2></div>' +
    btn('configurator', 'Open configurator') +
    '</section>'
  )
}

export function serviceDetail(s) {
  return (
    picture(s.image, '', 'loading="lazy"') +
    '<div>' +
    eyebrow(s.group) +
    '<h3>' +
    s.headline +
    '</h3><p>' +
    s.intro +
    '</p>' +
    tile(s.id, 'Explore ' + s.name.toLowerCase()) +
    '</div>'
  )
}

function pageIntro(title, label, description, image) {
  return (
    '<section class="page-intro' +
    (image ? ' illustrated' : '') +
    '">' +
    (image ? picture(image, '', 'fetchpriority="high"') : '') +
    '<div class="wrap">' +
    eyebrow(label) +
    '<h1>' +
    title +
    '</h1><p>' +
    description +
    '</p></div></section>'
  )
}

const comparison = () =>
  '<figure class="comparison" data-compare><div class="comparison-stage">' +
  picture('work', 'Detailed dark paint under studio lighting', 'loading="lazy"') +
  '<div class="comparison-before">' +
  picture('work', '', 'loading="lazy"') +
  '</div><span class="compare-tag before">BEFORE</span><span class="compare-tag after">AFTER</span><span class="compare-line" aria-hidden="true"><span>↔</span></span><input type="range" value="50" min="0" max="100" aria-label="Position the before-and-after divider"></div><figcaption><span>Illustrative comparison of a hazy and a refined finish.</span><span class="compare-modes" role="group" aria-label="Compare finish"><button type="button" data-cut="100">Before</button><button type="button" data-cut="50">Split</button><button type="button" data-cut="0">After</button></span></figcaption></figure>'
const layers = () =>
  '<div class="layer-demo" data-layers><div class="layer-visual" aria-hidden="true"><div class="layer base"></div><div class="layer clear"></div><div class="layer film"></div></div><div>' +
  eyebrow('PROTECTION CROSS-SECTION') +
  '<h2>BUILT IN LAYERS.</h2><p id="layer-description">View how paint, clear coat and protection film sit together. Diagram is illustrative.</p><button type="button" class="button outline" data-layer-toggle aria-pressed="false" aria-describedby="layer-description">Explode layers ' +
  icon('diagonal') +
  '</button></div></div>'
function servicePage(s) {
  return (
    pageIntro(s.name, s.group, s.intro, s.image) +
    '<section class="wrap section split"><div>' +
    eyebrow('THE PROCESS') +
    '<h2>' +
    s.headline +
    '</h2><p class="muted">From ' +
    money(s.price) +
    ' AUD • demonstration pricing</p></div><div><ul class="process-list">' +
    s.items.map((item) => '<li>' + icon('sparkle') + item + '</li>').join('') +
    '</ul><div class="button-row">' +
    btn('quote', 'Request a demo quote', 'primary', '?service=' + encodeURIComponent(s.name)) +
    btn('book', 'Try booking', 'outline', '?service=' + encodeURIComponent(s.name)) +
    (serviceSelections[s.id] ? btn('configurator','Configure this treatment','outline','?treatmentId=' + s.id) : '') +
    '</div></div></section>' +
    (s.id === 'paint-protection-film' ? '<section class="wrap section">' + layers() + '</section>' : '') +
    (['paint-correction', 'car-detailing'].includes(s.id)
      ? '<section class="wrap section">' +
        eyebrow('FINISH COMPARISON') +
        '<h2>THE DIFFERENCE IN THE LIGHT.</h2>' +
        comparison() +
        '</section>'
      : '')
  )
}

function packagesPage() {
  return (
    pageIntro(
      'SERVICE PACKAGES.',
      'COMPARE THE OPTIONS',
      'Three starting points for ongoing upkeep, deeper restoration and paint protection.'
    ) +
    '<section class="wrap section"><div class="package-grid">' +
    packages
      .map(
        (p) =>
          '<article class="package"><div class="package-photo">' + picture(['work','interior','side'][packages.indexOf(p)], '', 'loading="lazy"') + '</div><div class="package-copy"><h2>' +
          p.name +
          '</h2><p>' +
          p.description +
          '</p><strong>' +
          money(p.price) +
          '</strong><small> AUD / DEMO PRICE</small></div><ul class="process-list">' +
          p.items.map((x) => '<li>' + icon('sparkle') + x + '</li>').join('') +
          '</ul><a class="button outline" href="./book.html?service=' +
          encodeURIComponent(p.name + ' package') +
          '">Try booking ' +
          icon('diagonal') +
          '</a></article>'
      )
      .join('') +
    '</div><div class="treatment-compare"><h2>Choose your protection.</h2><p>Select two treatments to compare their purpose and upkeep.</p><div class="compare-selects">' +
    ['First treatment','Second treatment'].map((label,i) => '<label>' + label + '<select data-compare-service>' + treatmentComparison.map((item,j) => '<option value="' + j + '"' + (i===j ? ' selected' : '') + '>' + item.name + '</option>').join('') + '</select></label>').join('') +
    '</div><div class="table-scroll"><table><caption>Treatment comparison</caption><thead><tr><th scope="col">Consideration</th><th scope="col" data-compare-name></th><th scope="col" data-compare-name></th></tr></thead><tbody>' +
    [['purpose','Purpose'],['coverage','Coverage'],['impact','Protection'],['care','Aftercare']].map(([key,label]) => '<tr data-compare-row="' + key + '"><th scope="row">' + label + '</th><td></td><td></td></tr>').join('') +
    '</tbody></table></div></div><div class="button-row">' +
    btn('configurator', 'Build a custom package') +
    '</div></section>'
  )
}

const viewport = (interactive = false) =>
  '<div class="vehicle-viewport" data-vehicle><div class="vehicle-image">' +
  picture('side', 'Metallic sports coupe in the APEX studio', 'loading="lazy"') +
  '</div><div class="vehicle-canvas" aria-hidden="true"></div><button type="button" class="button outline vehicle-load">' +
  (interactive ? 'Load interactive vehicle' : 'Launch 3D rotation') +
  icon('diagonal') +
  '</button><div class="vehicle-controls" hidden><button type="button" aria-label="Rotate vehicle left" data-rotate="-1">←</button><button type="button" aria-label="Rotate vehicle right" data-rotate="1">→</button></div><span class="vehicle-help" aria-live="polite"></span></div>'
function showcase() {
  return (
    pageIntro(
      'THE SHOWCASE.',
      'THE APEX STUDIO',
      'Explore the paint finish, cabin materials and vehicle form under studio light.',
      'side'
    ) +
    '<section class="wrap section"><div class="section-head"><div>' +
    eyebrow('INTERACTIVE STUDY') +
    '<h2>EVERY ANGLE.</h2></div><p class="muted">Drag to rotate or use the arrow controls.</p></div>' +
    viewport() +
    '</section>' +
    '<section class="wrap section">' +
    eyebrow('DETAILING COMPARISON') +
    '<h2>BEFORE / AFTER.</h2>' +
    comparison() +
    '</section>' +
    '<section class="wrap section">' +
    eyebrow('STUDIO GALLERY') +
    '<h2>LIGHT &amp; SURFACE.</h2><div class="gallery">' +
    [
      ['side', 'Metallic coupe in a dark studio'],
      ['work', 'Detail of a headlamp and wet paint'],
      ['interior', 'Leather-trimmed sports cabin']
    ]
      .map(
        ([key, alt]) =>
          '<button type="button" data-gallery="' +
          key +
          '" aria-label="Enlarge ' +
          alt +
          '">' +
          picture(key, alt, 'loading="lazy"') +
          '</button>'
      )
      .join('') +
    '</div><dialog class="gallery-dialog" aria-label="Gallery image"><button type="button" class="dialog-close" aria-label="Close image">' +
    icon('close') +
    '</button><img alt=""></dialog></section>'
  )
}

function configurator() {
  const group = (title, ids) => '<fieldset><legend>' + title + '</legend><div class="form-grid">' +
    ids.map(id => {
      const choice = choices.find(item => item.id === id)
      return '<label>' + choice.label + '<select name="' + id + '">' +
        choice.values.map(([name]) => '<option>' + name + '</option>').join('') + '</select></label>'
    }).join('') + '</div></fieldset>'
  const colours = choices.find(choice => choice.id === 'colour')
  return '<section class="wrap build-title">' + eyebrow('APEX CONFIGURATOR') +
    '<h1>The finish <em>studio.</em></h1><p>Style the concept car, then tailor a care package for your own vehicle.</p></section>' +
    '<section class="wrap build-layout"><div class="build-preview" id="appearance-preview">' + viewport(true) +
    '<div class="camera-selector" role="group" aria-label="Preview angle" hidden>' +
    ['Exterior','Wheels','Glass'].map((view,i) => '<button type="button" data-view="'+view+'" aria-pressed="'+(i===0)+'">'+view+'</button>').join('') +
    '</div><p class="preview-note" data-spec></p></div><div class="build-options"><form method="dialog" class="config form-panel" aria-label="Configure your vehicle" data-config>' +
    '<div class="paint-swatches" role="group" aria-label="Paint colours">' +
    colours.values.map(([name,,colour]) => '<button type="button" data-colour="'+name+'" aria-label="'+name+'" title="'+name+'" aria-pressed="'+(name==='Graphite')+'" style="--swatch:'+colour+'"></button>').join('') +
    '</div>' + group('Appearance',['colour','finish','wheels','tint']) + '<a class="preview-return text-link" href="#appearance-preview">View appearance preview ↑</a>' +
    '<div class="recommendations"><h2>Service selection</h2><p>Choose a starting package or select individual treatments below.</p><div class="recommendation-buttons">' +
    Object.entries(recommendations).map(([key,item]) => '<button type="button" data-recommend="'+key+'" aria-pressed="false">'+item.label+'</button>').join('') +
    '</div><p data-recommendation aria-live="polite"></p></div>' +
    group('Treatments',['detailing','protection','ceramic','treatment','extra']) +
    group('Your vehicle',['type','size','budget']) +
    '<button type="reset" class="text-button">Reset selections</button></form><div class="form-panel build-estimate"><h2>Your estimate</h2><div class="estimate" data-estimate aria-live="polite"></div><p class="muted">Indicative AUD pricing for this demonstration.</p><a class="button primary" href="./quote.html" data-quote-link>Continue to demo quote ' +
    icon('diagonal') + '</a></div></div></section>'
}

const field = (name, label, type = 'text', extra = '') =>
  '<label>' + label + '<input type="' + type + '" name="' + name + '" required ' + extra + '></label>'
const condition =
  '<label>Paint condition<select name="paint" required><option value="">Select condition</option><option>Well maintained</option><option>Light swirls or marks</option><option>Heavy defects or unknown</option></select></label><label>Where is the vehicle usually parked?<select name="parking" required><option value="">Select parking</option><option>Under cover</option><option>Outside</option><option>Both</option></select></label><label class="span">Anything else to assess? <span>(optional)</span><textarea name="notes" rows="3" maxlength="500"></textarea></label>'
const contactFields =
  field('name', 'Sample name', 'text', 'maxlength="80"') +
  field('email', 'Sample email', 'email', 'maxlength="120"')
const step = (name, content, index) =>
  '<fieldset data-step="' +
  index +
  '"' +
  (index ? ' hidden disabled' : '') +
  '><legend>' +
  name +
  '</legend><div class="form-grid">' +
  content +
  '</div></fieldset>'
const demoNote =
  '<p class="form-notice"><strong>Demonstration only.</strong> Use sample information. Details stay on this page and are never sent.</p>'
function appointment(mode) {
  const book = mode === 'book'
  const first = book
    ? '<label class="span">Service<select name="service" required>' +
      serviceOptions +
      '</select></label><label>Appointment day<input name="date" type="date" required></label><label>Available time (AEST)<select name="time" required disabled><option value="">Choose a day first</option></select></label>'
    : field('vehicle', 'Vehicle make and model', 'text', 'maxlength="100"') +
      '<label>Service<select name="service" required>' +
      serviceOptions +
      '<option disabled>Custom configured package</option></select></label><p class="span quote-context" hidden></p>'
  return (
    pageIntro(
      book ? 'BOOK A VISIT.' : 'REQUEST A QUOTE.',
      book ? 'DEMO APPOINTMENT' : 'DEMO ENQUIRY',
      book
        ? 'Choose a sample service and appointment, then try the confirmation flow.'
        : 'Tell us about a sample vehicle, its condition and the service you would like to explore.'
    ) +
    '<section class="wrap section form-section"><form method="dialog" class="form-panel step-form" data-multi="' +
    mode +
    '">' +
    demoNote +
    '<p class="step-count" aria-live="polite">Step 1 of 3</p>' +
    step(book ? 'Service and time' : 'Vehicle and service', first, 0) +
    step(
      'Vehicle condition',
      (book ? field('vehicle', 'Vehicle make and model', 'text', 'maxlength="100"') : '') + condition,
      1
    ) +
    step('Contact details', contactFields, 2) +
    '<div class="button-row"><button type="button" class="button outline" data-back hidden>Back</button><button type="submit" class="button primary" data-next>Continue ' +
    icon('diagonal') +
    '</button></div></form><section class="form-panel form-result" tabindex="-1" hidden></section></section>'
  )
}

function about() {
  return (
    pageIntro(
      'ABOUT APEX AUTO.',
      'THE STUDIO',
      'A premium Australian automotive studio concept created for the PAVANP design portfolio.',
      'interior'
    ) +
    '<section class="wrap section split"><div>' +
    eyebrow('THE APPROACH') +
    '<h2>CARE FOR EVERY SURFACE.</h2></div><div><p>The APEX concept brings exterior care, paint protection and customisation into one experience. It is designed to give customers a clear view of their options before choosing an inspection or appointment.</p><p>APEX Auto is a demonstration. The studio imagery is original, and all prices, availability and confirmations are samples.</p><a class="text-link" href="' +
    site.portfolioUrl +
    '">Want a website like this?' +
    icon('diagonal') +
    '</a></div></section>'
  )
}

function contact() {
  return (
    pageIntro(
      'LET’S TALK DETAILS.',
      'CONTACT',
      'Explore how customers could get in touch with an automotive studio.'
    ) +
    '<section class="wrap section split"><div>' +
    eyebrow('DEMO STUDIO') +
    '<h2>APEX AUTO</h2><p class="muted">' +
    site.region +
    ' • ' +
    site.hours +
    '</p><p>There is no physical studio or live inbox attached to this portfolio demonstration.</p><div class="button-row">' +
    btn('book', 'Try appointment booking', 'outline') +
    '</div></div><form method="dialog" class="form-panel" data-contact>' +
    demoNote +
    '<div class="form-grid">' +
    contactFields +
    '<label class="span">Sample message<textarea name="message" rows="5" required maxlength="500"></textarea></label></div><div class="button-row"><button class="button primary" type="submit">Preview enquiry ' +
    icon('diagonal') +
    '</button></div><p data-contact-result aria-live="polite" hidden>Demo enquiry complete. No message was sent.</p></form></section>'
  )
}

const infoList = (title, label, intro, entries) =>
  pageIntro(title, label, intro) +
  '<section class="wrap section info-list">' +
  entries
    .map(([q, a]) => '<details><summary>' + q + icon('chevron') + '</summary><p>' + a + '</p></details>')
    .join('') +
  '</section>'
const page = (title, description, renderPage) => ({ title, description, renderPage })

export const pages = {
  index: page('Premium Automotive Detailing & Protection', site.seo.description, home),
  ...Object.fromEntries(services.map((s) => [s.id, page(s.name, s.intro, () => servicePage(s))])),
  packages: page(
    'Service Packages',
    'Compare APEX Auto’s sample detailing and protection packages.',
    packagesPage
  ),
  showcase: page(
    'Vehicle Showcase',
    'Explore automotive studio photography, vehicle rotation and an interactive finish comparison.',
    showcase
  ),
  configurator: page(
    'Vehicle Configurator',
    'Configure a sample detailing and protection package with live estimates and interactive 3D.',
    configurator
  ),
  about: page('About the Studio', site.seo.description, about),
  faq: page(
    'Frequently Asked Questions',
    'Explore common questions about automotive detailing and protection.',
    () =>
      infoList(
        'FREQUENTLY ASKED.',
        'APEX HELP',
        'Answers about the treatments, care and demo booking process.',
        faq
      )
  ),
  care: page(
    'Vehicle Care Guides',
    'Care guidance for paint, protection film, window tint and interior surfaces.',
    () =>
      infoList(
        'VEHICLE CARE.',
        'APEX GUIDES',
        'Practical care for paint, protection film, glass and the cabin.',
        guides
      )
  ),
  quote: page('Request a Sample Quote', 'Try a multi-step demonstration automotive quote request.', () =>
    appointment('quote')
  ),
  book: page('Demo Appointment Booking', 'Try the APEX Auto appointment booking demonstration.', () =>
    appointment('book')
  ),
  contact: page('Contact', 'Try the APEX Auto automotive studio enquiry demonstration.', contact)
}

export function render(route) {
  return (
    '<div id="top">' +
    header(route) +
    '<main id="main" class="route-' +
    route +
    '">' +
    pages[route].renderPage() +
    '</main>' +
    footer() +
    '</div>'
  )
}
