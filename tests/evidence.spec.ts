import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { expect, test, type Page } from '@playwright/test'

const output = resolve('docs/screenshots')
const baseline = process.env.JM_WEI_REFERENCE
const capture = Boolean(process.env.JM_CAPTURE)

async function geometry(page: Page, selector: string, heading: string) {
  return page.locator(selector).evaluate((hero, title) => {
    const bounds = hero.getBoundingClientRect()
    const h = hero.querySelector(title)!
    const g = hero.querySelector('.guitar')!
    const style = getComputedStyle(h)
    const measures = [bounds.width, bounds.height]
    for (const element of [h, g]) {
      const area = element.getBoundingClientRect()
      measures.push(area.x - bounds.x, area.y - bounds.y, area.width, area.height)
    }
    return {
      measures,
      font: style.fontFamily,
      size: style.fontSize,
      background: getComputedStyle(hero).backgroundColor,
      rotation: getComputedStyle(g).transform,
      lineHeight: style.lineHeight,
    }
  }, heading)
}

for (const width of [1440, 768, 390]) {
  test(`hero A visual reference at ${width}px`, async ({ page }) => {
    test.skip(!baseline, 'Set JM_WEI_REFERENCE to reference/hero-comparison.html from the WEI source kit.')
    await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 })
    await page.goto(pathToFileURL(resolve(baseline!)).href)
    const sourceHero = '.preview.active .hero.a'
    const original = await geometry(page, sourceHero, 'h2')
    if (capture) await page.locator(sourceHero).screenshot({ path: `${output}/reference-a-${width}.png`, scale: 'css' })

    await page.goto('/')
    const relocated = await geometry(page, '.hero.a', 'h1')
    expect(relocated.font).toBe(original.font)
    expect(parseFloat(relocated.size)).toBeCloseTo(parseFloat(original.size), 0)
    expect(relocated.background).toBe(original.background)
    expect(relocated.rotation).toBe(original.rotation)
    expect(parseFloat(relocated.lineHeight)).toBeCloseTo(parseFloat(original.lineHeight), 0)
    for (let index = 0; index < original.measures.length; index++) {
      const allowance = width === 390 && index === 3 ? 6 : 1
      expect(Math.abs(original.measures[index] - relocated.measures[index]), `hero geometry metric ${index}`).toBeLessThan(allowance)
    }
    if (capture) await page.screenshot({ path: `${output}/home-${width}.png`, scale: 'css' })
  })
}

test('capture the main sections and standalone configurator', async ({ page }) => {
  test.skip(!capture, 'Set JM_CAPTURE=1 to write review screenshots.')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  for (const [id, file] of [['portfolio', 'portfolio'], ['customization', 'customization'], ['workshop', 'workshop'], ['faq', 'faq'], ['order', 'enquiry']] as const) {
    await page.locator('#' + id).screenshot({ path: `${output}/${file}-desktop.png`, scale: 'css' })
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const workshop = page.locator('#workshop')
  await expect(workshop).toHaveClass(/has-sticky-motion/)
  await expect(page.locator('#workshop .content__title')).toHaveCSS('opacity', '0')
  await workshop.evaluate(element => {
    const top = element.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + element.clientHeight - window.innerHeight - 10, behavior: 'instant' })
  })
  await expect.poll(() => page.locator('.gallery__grid').evaluate(grid => {
    return new DOMMatrixReadOnly(getComputedStyle(grid).transform).a
  })).toBeGreaterThan(1.9)
  await expect(page.locator('#workshop .content__description')).toHaveCSS('opacity', '1')
  await page.screenshot({ path: `${output}/workshop-scroll-desktop.png`, scale: 'css' })
  await page.goto('/configurator')
  await page.screenshot({ path: `${output}/configurator-desktop.png`, fullPage: true, scale: 'css' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.screenshot({ path: `${output}/configurator-mobile.png`, fullPage: true, scale: 'css' })
})
