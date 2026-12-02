import { expect, test } from '@playwright/test'

test('every static route serves a heading and its referenced images are available', async ({
  page,
  request
}) => {
  for (const route of [
    'index',
    'car-detailing',
    'ceramic-coating',
    'paint-protection-film',
    'paint-correction',
    'window-tinting',
    'interior-detailing',
    'vehicle-customisation',
    'packages',
    'showcase',
    'configurator',
    'about',
    'faq',
    'care',
    'quote',
    'book',
    'contact'
  ]) {
    const response = await page.goto('/' + route + '.html')
    expect(response.status()).toBe(200)
    await expect(page.locator('#app')).toHaveAttribute('data-route', route)
    await expect(page.locator('h1')).toBeVisible()
    for (const src of await page
      .locator('main img[src]')
      .evaluateAll((images) => images.map((image) => image.src))) {
      expect((await request.get(src)).ok(), src).toBeTruthy()
    }
  }
})

test('mobile navigation and service explorer remain usable without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await expect(page.locator('h1')).toHaveText('Precisionin every detail.')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toEqual(375)
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeHidden()
  await page.getByRole('button', { name: 'Ceramic coating' }).click()
  await expect(page.getByRole('heading', { name: 'Gloss that goes deeper.' })).toBeVisible()
})

test('configurator calculates a package, renders the 3D model and carries the price into a private demo quote', async ({
  page
}) => {
  await page.goto('/configurator.html')
  await page.getByLabel('Vehicle type').selectOption('SUV')
  await page.getByLabel('Vehicle size').selectOption('Large')
  await page.getByLabel('Exterior colour').selectOption('Crimson')
  await page.getByRole('combobox', { name: 'Detailing', exact: true }).selectOption('Exterior')
  await page.getByLabel('Ceramic coating').selectOption('Signature')
  await page.getByLabel('Preferred budget').selectOption('Up to $500')
  await expect(page.getByText('$1,250 AUD', { exact: true })).toBeVisible()
  await expect(page.getByText('This selection is $750 over your preferred budget.')).toBeVisible()
  await page.getByRole('button', { name: 'Load interactive vehicle' }).click()
  await expect(page.locator('canvas')).toBeVisible()
  await page.getByRole('button', { name: 'Rotate vehicle right' }).click()
  await page.getByLabel('Exterior colour').selectOption('Silver')
  await page.getByText('Continue to demo quote').click()
  await expect(page.getByText('Configured package: SUV · $1,250 AUD sample total.')).toBeVisible()
  await page.getByLabel('Vehicle make and model').fill('Sample vehicle')
  await page.getByRole('button', { name: 'Continue' }).click()
  await completeCondition(page)
  await completeContact(page, 'Preview quote')
  await expect(page.getByRole('heading', { name: 'Sample quote complete.' })).toBeVisible()
  await expect(page.getByText('$1,250 AUD', { exact: true })).toBeVisible()
  expect(page.url()).not.toContain('example.com')
})

test('booking validates input and shows a sample confirmation, and contact stays on the page', async ({
  page
}) => {
  await page.goto('/book.html?service=Signature%20package')
  await expect(page.getByRole('combobox', { name: 'Service', exact: true })).toHaveValue('Signature package')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('Step 1 of 3')).toBeVisible()
  const dayInput = page.getByLabel('Appointment day')
  const day = new Date((await dayInput.getAttribute('min')) + 'T12:00:00Z')
  const upcomingSunday = new Date(day)
  upcomingSunday.setUTCDate(day.getUTCDate() + ((7 - day.getUTCDay()) % 7))
  await dayInput.fill(upcomingSunday.toISOString().slice(0, 10))
  await expect(page.getByLabel('Available time')).toBeDisabled()
  if (day.getUTCDay() === 0) day.setUTCDate(day.getUTCDate() + 1)
  await dayInput.fill(day.toISOString().slice(0, 10))
  await page.getByLabel('Available time').selectOption('09:30')
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.getByLabel('Vehicle make and model').fill('Sample sports coupe')
  await completeCondition(page)
  await completeContact(page, 'Preview booking')
  await expect(page.getByRole('heading', { name: 'Demo booking complete.' })).toBeVisible()
  await expect(page.getByText(/09:30 AEST/)).toBeVisible()
  await page.goto('/contact.html')
  await page.getByLabel('Sample name').fill('Alex Sample')
  await page.getByLabel('Sample email').fill('alex@example.com')
  await page.getByLabel('Sample message').fill('This is a test.')
  await page.getByRole('button', { name: 'Preview enquiry' }).click()
  await expect(page.getByText('Demo enquiry complete. No message was sent.')).toBeVisible()
  expect(new URL(page.url()).search).toBe('')
})

test('comparison, gallery and exploded layers respond to keyboard and clicks', async ({ page }) => {
  await page.goto('/showcase.html')
  const slider = page.getByRole('slider')
  await slider.focus()
  await slider.press('ArrowRight')
  await expect(slider).toHaveAttribute('aria-valuetext', '51% before')
  await page.getByRole('button', { name: /Enlarge Metallic coupe/ }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await page.goto('/paint-protection-film.html')
  await page.getByRole('button', { name: 'Explode layers' }).click()
  await expect(page.getByRole('button', { name: 'Reassemble layers' })).toHaveAttribute(
    'aria-pressed',
    'true'
  )
})

async function completeCondition(page) {
  await page.getByLabel('Paint condition').selectOption('Light swirls or marks')
  await page.getByLabel('Where is the vehicle usually parked?').selectOption('Under cover')
  await page.getByRole('button', { name: 'Continue' }).click()
}

async function completeContact(page, action) {
  await page.getByLabel('Sample name').fill('Alex Sample')
  await page.getByLabel('Sample email').fill('alex@example.com')
  await page.getByRole('button', { name: action }).click()
}

test('static contact form cannot transmit information with scripts disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const page = await context.newPage()
    await page.goto('/contact.html', { waitUntil: 'networkidle' })
    const outgoing = []
    page.on('request', (request) => outgoing.push(request.url()))
    await page.getByLabel('Sample name').fill('Alex Sample')
    await page.getByLabel('Sample email').fill('alex@example.com')
    await page.getByLabel('Sample message').fill('Private test message.')
    await page.getByRole('button', { name: 'Preview enquiry' }).click()
    await expect(page).toHaveURL('/contact.html')
    expect(outgoing).toEqual([])
  } finally {
    await context.close()
  }
})

test('detailing studio follows scroll and supports manual stages on reduced-motion mobile', async ({page}) => {
  await page.goto('/')
  const studio = page.locator('#restoration')
  await studio.scrollIntoViewIfNeeded()
  await expect(studio.locator('canvas')).toBeVisible()
  await studio.evaluate(element => window.scrollTo(0, scrollY + element.getBoundingClientRect().top +
    .69 * (element.offsetHeight - element.firstElementChild.offsetHeight)))
  await expect(studio.getByRole('button', {name:'Protect'})).toHaveAttribute('aria-pressed', 'true')
  await expect(studio.getByText('Lay down the film.')).toBeVisible()
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({reducedMotion:'reduce'})
  await studio.getByRole('button', {name:'Reveal'}).click()
  await expect(studio.getByText('Catch the light.')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
})

test('studio playback pauses and gallery opens the detailed car', async ({ page }) => {
  await page.goto('/index.html#restoration')
  const play = page.getByRole('button', {name:/Play sequence/})
  await play.click()
  await page.getByRole('button', {name:/Pause sequence/}).click()
  await expect(play).toHaveAttribute('aria-pressed','false')
  await page.goto('/showcase.html')
  await page.getByRole('button',{name:'Launch 3D rotation'}).click()
  await expect(page.locator('.vehicle-controls')).toBeVisible({timeout:20000})
  await page.getByRole('button',{name:'Rotate vehicle left'}).click()
})

test('recommendations, finish selection and treatment comparison work', async ({ page }) => {
  await page.goto('/configurator.html')
  await page.getByRole('button', {name:'Road protection',exact:true}).click()
  await expect(page.getByRole('combobox',{name:'Paint protection film',exact:true})).toHaveValue('Full front')
  await page.getByRole('button',{name:'Crimson',exact:true}).click()
  await expect(page.getByRole('combobox',{name:'Exterior colour'})).toHaveValue('Crimson')
  await page.getByLabel('Paint finish preview').selectOption('Matte')
  await page.getByRole('button',{name:'Load interactive vehicle'}).click()
  await expect(page.locator('.vehicle-controls')).toBeVisible({timeout:20000})
  await page.getByLabel('Paint finish preview').selectOption('Satin')
  await page.goto('/packages.html')
  await page.getByLabel('Second treatment').selectOption('2')
  await expect(page.locator('[data-compare-name]').nth(1)).toHaveText('Paint correction')
})

test('wheel geometry, tint and coverage affect the rendered car and carry into the quote', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/configurator.html?treatmentId=ceramic-coating')
  await expect(page.getByLabel('Ceramic coating')).toHaveValue('Signature')
  await page.getByRole('button',{name:'Load interactive vehicle'}).click()
  const canvas = page.locator('.vehicle-canvas canvas')
  await page.getByRole('button',{name:'Wheels',exact:true}).click()
  const snapshot = async () => {
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    return canvas.screenshot()
  }
  const stock = await snapshot()
  await page.getByLabel('Wheel style preview').selectOption('Forged five-spoke')
  const forged = await snapshot()
  expect(forged.equals(stock)).toBe(false)
  await page.getByLabel('Wheel style preview').selectOption('Touring turbine')
  expect((await snapshot()).equals(forged)).toBe(false)
  await page.getByRole('button',{name:'Glass',exact:true}).click()
  const clear = await snapshot()
  await page.getByLabel('Window tint').selectOption('Medium')
  expect((await snapshot()).equals(clear)).toBe(false)
  await page.getByRole('button',{name:'Exterior',exact:true}).click()
  const plain = await snapshot()
  await page.getByLabel('Paint protection film').selectOption('Full body')
  expect((await snapshot()).equals(plain)).toBe(false)
  await page.getByText('Continue to demo quote').click()
  expect(new URL(page.url()).searchParams.get('wheels')).toBe('Touring turbine')
})
