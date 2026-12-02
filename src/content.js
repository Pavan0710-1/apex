export const site = {
  name: 'APEX AUTO',
  portfolio: 'PAVANP',
  portfolioUrl: 'https://pavanp.me',
  region: 'Australia',
  hours: 'Mon–Sat, 8 am–5 pm AEST (demo)',
  currency: 'AUD',
  booking: { daysAhead: 45, closedDay: 0, times: ['08:00', '09:30', '11:00', '13:00', '14:30', '16:00'] },
  motion: { duration: 1.1, magneticStrength: 0.17 },
  images: { atelier: 'atelier.webp', alpine: 'alpine.webp', hero: 'hero.webp', work: 'work.webp', interior: 'interior.webp', side: 'side.webp' },
  seo: {
    description:
      'APEX Auto is a premium Australian automotive detailing, protection and customisation website demonstration by PAVANP.'
  }
}

export const services = [
  {
    id: 'car-detailing',
    name: 'Car detailing',
    group: 'RESTORE',
    image: 'work',
    price: 240,
    headline: 'The details make the difference.',
    intro: 'A complete exterior and cabin reset, tailored to the surfaces and condition of your vehicle.',
    items: [
      'Safe contact wash and decontamination',
      'Wheels, tyres and exterior trim',
      'Cabin vacuum and surface clean'
    ]
  },
  {
    id: 'ceramic-coating',
    name: 'Ceramic coating',
    group: 'PROTECT',
    image: 'side',
    price: 890,
    headline: 'Gloss that goes deeper.',
    intro:
      'A bonded, hydrophobic finish designed to make routine maintenance easier and bring out the depth of your paint.',
    items: [
      'Paint decontamination and preparation',
      'Ceramic application and controlled cure',
      'Maintenance and first-wash guidance'
    ]
  },
  {
    id: 'paint-protection-film',
    name: 'Paint protection film',
    group: 'PROTECT',
    image: 'hero',
    price: 1290,
    headline: 'Take the road less gently.',
    intro:
      'Clear film helps shield vulnerable surfaces from everyday road debris, with coverage options for the way you drive.',
    items: [
      'Panel-by-panel fitment plan',
      'High-impact and broader coverage options',
      'Edge and finish inspection'
    ]
  },
  {
    id: 'paint-correction',
    name: 'Paint correction',
    group: 'RESTORE',
    image: 'work',
    price: 480,
    headline: 'Clarity in every reflection.',
    intro:
      'Measured machine polishing addresses swirls and light surface defects after an inspection of your paint.',
    items: [
      'Paint condition assessment',
      'Test spot and tailored polishing',
      'Inspection under directional lighting'
    ]
  },
  {
    id: 'window-tinting',
    name: 'Window tinting',
    group: 'REFINE',
    image: 'side',
    price: 320,
    headline: 'Control the light.',
    intro:
      'Explore window-film finishes, cabin comfort and privacy with a shade selected for the vehicle and applicable local rules.',
    items: ['Shade and film consultation', 'Glass preparation and fitment', 'Curing and cleaning guidance']
  },
  {
    id: 'interior-detailing',
    name: 'Interior detailing',
    group: 'RESTORE',
    image: 'interior',
    price: 210,
    headline: 'A better place to drive.',
    intro: 'Care for touchpoints, leather, fabric and hard surfaces with methods chosen for each material.',
    items: [
      'Carpets, mats and crevice vacuum',
      'Material-specific surface cleaning',
      'Leather conditioning where suitable'
    ]
  },
  {
    id: 'vehicle-customisation',
    name: 'Vehicle customisation',
    group: 'REFINE',
    image: 'hero',
    price: 650,
    headline: 'Make it unmistakably yours.',
    intro: 'Explore cohesive finish and trim changes that fit your vehicle and how you want it to look.',
    items: [
      'Finish and contrast consultation',
      'Accent films and trim options',
      'Care guidance for modified surfaces'
    ]
  }
]

export const packages = [
  {
    name: 'Essential',
    price: 240,
    description: 'A considered reset for a regularly driven vehicle.',
    items: ['Exterior detailing', 'Cabin vacuum and wipe-down', 'Wheels and tyres']
  },
  {
    name: 'Signature',
    price: 690,
    description: 'More time on paint clarity and the cabin.',
    items: ['Exterior detailing', 'Interior detailing', 'Single-stage paint enhancement']
  },
  {
    name: 'Preservation',
    price: 1790,
    description: 'A protection-led package for long-term upkeep.',
    items: ['Paint preparation', 'Selected high-impact film', 'Ceramic finish on uncovered paint']
  }
]

export const faq = [
  [
    'Can I make a real booking?',
    'Booking and quote tools on this site are demonstrations. Your information stays in your browser session and no appointment, email or payment is processed.'
  ],
  [
    'What is the difference between ceramic coating and PPF?',
    'Ceramic coating makes the surface easier to clean and enhances gloss. Paint protection film is a physical barrier designed to help protect covered panels from everyday road debris.'
  ],
  [
    'Does paint correction remove every scratch?',
    'Results depend on the depth of the defect and the condition of the paint. Deeper scratches may require a different repair, so an inspection is the starting point.'
  ],
  [
    'How is tint shade selected?',
    'Vehicle glass, your comfort preferences and the relevant state or territory rules all affect shade selection. Configurator shade previews are illustrative.'
  ],
  [
    'Why can a real quote differ from the estimator?',
    'Vehicle size, condition, coverage and previous work affect labour and materials. The prices on this site are sample AUD amounts.'
  ],
  [
    'How should I care for a freshly treated car?',
    'Follow the installer’s cure instructions, use a gentle wash method, and avoid aggressive products. See the vehicle care guide for general advice.'
  ]
]

export const guides = [
  [
    'Exterior wash',
    'Wash in shade using automotive shampoo and a clean wash mitt. Rinse off loose debris first, clean wheels with separate tools and dry with a soft microfibre towel.'
  ],
  [
    'Coated paint and film',
    'Follow the product-specific cure period. Remove bird droppings and bug residue promptly and keep high-pressure water away from film edges.'
  ],
  [
    'Cabin surfaces',
    'Vacuum loose grit before wiping, then choose a cleaner suitable for the material. Use a lightly damp cloth around screens and switches.'
  ],
  [
    'Window film',
    'Leave windows closed through the installer’s initial curing period. Use a soft cloth and follow the film maker’s cleaner recommendations.'
  ]
]

export const recommendations = {
  daily: { label: 'Daily driver', explanation: 'A practical exterior reset and interior clean for a vehicle used every day.', selection: {detailing:'Exterior', treatment:'Deep clean'} },
  clarity: { label: 'Paint clarity', explanation: 'Start with correction for swirls, then add a ceramic finish to make maintenance easier.', selection: {detailing:'Exterior + correction', ceramic:'Signature'} },
  protection: { label: 'Road protection', explanation: 'Cover the front impact areas and finish the remaining paint with ceramic coating.', selection: {protection:'Full front', ceramic:'Signature'} }
}

export const choices = [
  {
    id: 'type',
    label: 'Vehicle type',
    values: [
      ['Coupe', 0],
      ['Sedan', 0],
      ['SUV', 0],
      ['Ute', 0]
    ]
  },
  {
    id: 'size',
    label: 'Vehicle size',
    values: [
      ['Standard', 0],
      ['Large', 120],
      ['Extra large', 220]
    ]
  },
  {
    id: 'colour',
    label: 'Exterior colour',
    values: [
      ['Graphite', 0, '#30333a'],
      ['Silver', 0, '#a9afb8'],
      ['Arctic white', 0, '#e2e5e5'],
      ['Crimson', 0, '#a71229'],
      ['Midnight blue', 0, '#263960']
    ]
  },
  {id:'wheels', label:'Wheel style preview', values:[['Factory alloy',0],['Forged five-spoke',0],['Touring turbine',0]]},
  {id:'finish', label:'Paint finish preview', values:[['Gloss',0],['Satin',0],['Matte',0]]},
  {
    id: 'detailing',
    label: 'Detailing',
    values: [
      ['None', 0],
      ['Exterior', 240],
      ['Exterior + correction', 480]
    ]
  },
  {
    id: 'protection',
    label: 'Paint protection film',
    values: [
      ['None', 0],
      ['High-impact areas', 690],
      ['Full front', 1290],
      ['Full body', 3490]
    ]
  },
  {
    id: 'ceramic',
    label: 'Ceramic coating',
    values: [
      ['None', 0],
      ['Signature', 890],
      ['Extended', 1190]
    ]
  },
  {
    id: 'tint',
    label: 'Window tint',
    values: [
      ['None', 0],
      ['Light', 320],
      ['Medium', 360],
      ['Dark preview', 390]
    ]
  },
  {
    id: 'treatment',
    label: 'Interior treatment',
    values: [
      ['None', 0],
      ['Deep clean', 210],
      ['Leather care', 280]
    ]
  },
  {
    id: 'extra',
    label: 'Additional service',
    values: [
      ['None', 0],
      ['Wheel coating', 140],
      ['Trim restoration', 170],
      ['Glass treatment', 115]
    ]
  },
  {
    id: 'budget',
    label: 'Preferred budget',
    values: [
      ['Flexible', 0],
      ['Up to $500', 0],
      ['Up to $1,000', 0],
      ['Up to $2,000', 0],
      ['Up to $4,000', 0]
    ]
  }
]

export function estimate(selection) {
  const selected = choices.map(({ id, label, values }) => {
    const [value, price] = values.find(([name]) => name === selection[id]) ?? values[0]
    return { id, label, value, price }
  })
  const hasService = selected.some(({ id, price }) => id !== 'size' && price > 0)
  const total = hasService ? selected.reduce((sum, entry) => sum + entry.price, 0) : 0
  return { selected, total }
}

export const money = (value) =>
  new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: site.currency,
    maximumFractionDigits: 0
  }).format(value)

export const treatmentComparison = [
  { name:'Ceramic coating', purpose:'Gloss and easier maintenance', coverage:'Bonded surface treatment', impact:'Limited physical impact protection', care:'Gentle washing and regular inspection' },
  { name:'Paint protection film', purpose:'A physical barrier for vulnerable paint', coverage:'Selected panels or full body', impact:'Helps protect against road debris', care:'Gentle washing and care around edges' },
  { name:'Paint correction', purpose:'Reduce swirls and restore paint clarity', coverage:'A polishing process on suitable paint', impact:'Preparation and restoration', care:'Safe washing helps limit new marks' }
]

export const serviceSelections = {
  'car-detailing': ['detailing','Exterior'],
  'ceramic-coating': ['ceramic','Signature'],
  'paint-protection-film': ['protection','Full front'],
  'paint-correction': ['detailing','Exterior + correction'],
  'window-tinting': ['tint','Medium'],
  'interior-detailing': ['treatment','Deep clean']
}
