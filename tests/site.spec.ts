import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

test('desktop routes, anchors, FAQ and browser runtime', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('response', response => {
    if (response.status() >= 400 && response.url().startsWith('http://127.0.0.1:3100')) errors.push(response.url())
  })
  expect((await page.goto('/'))?.ok()).toBe(true)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Знакомые формы\..*Свой характер\./)
  await expect(page.locator('.hero .guitar')).toHaveJSProperty('complete', true)
  expect(await page.locator('.hero .guitar').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(1000)
  await page.getByRole('link', { name: 'Смотреть работы' }).click()
  await expect(page).toHaveURL(/#portfolio$/)

  const accordion = page.locator('#faq details').first()
  await accordion.locator('summary').focus()
  await page.keyboard.press('Enter')
  await expect(accordion).toHaveAttribute('open', '')
  await page.keyboard.press('Enter')
  await expect(accordion).not.toHaveAttribute('open', '')

  await page.getByRole('link', { name: 'Открыть раздел' }).click()
  await expect(page).toHaveURL(/\/configurator$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Конфигуратор')
  await page.getByRole('link', { name: 'К черновику заявки' }).click()
  await expect(page).toHaveURL(/\/#order$/)
  await expect(page.getByRole('heading', { name: 'Какой инструмент вы хотите?' })).toBeVisible()
  expect(errors).toEqual([])
})

test('desktop GSAP gallery, Calypso and sticky grid', async ({ page }) => {
  await page.goto('/')
  const cta = page.getByRole('link', { name: 'Обсудить свою гитару' })
  await cta.hover()
  await expect(cta.locator('span')).toHaveCSS('animation-name', 'MoveScaleUpInitial, MoveScaleUpEnd')
  const card = page.getByRole('button', { name: 'Просмотр: Кадр 01' })
  const preview = page.locator('.product-preview.--right')
  await card.hover()
  await expect(preview).toHaveCSS('opacity', '1')
  await expect(preview.locator('.masked-preview')).toHaveCSS('clip-path', /^polygon\(/)
  await page.mouse.move(10, 10)
  await expect(preview).toHaveCSS('opacity', '0')
  await card.focus()
  await page.keyboard.press('Enter')
  await expect(card).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('Escape')
  await expect(card).toHaveAttribute('aria-pressed', 'false')

  const workshop = page.locator('#workshop')
  await expect(workshop).toHaveClass(/has-sticky-motion/)
  await workshop.evaluate((element) => {
    const top = element.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + element.clientHeight - window.innerHeight - 55, behavior: 'instant' })
  })
  await expect.poll(() => page.locator('.gallery__grid').evaluate(grid => {
    const matrix = new DOMMatrixReadOnly(getComputedStyle(grid).transform)
    return matrix.a
  })).toBeGreaterThan(1.9)
})

test('five-step enquiry validates, edits and exports a local draft', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/#order')
  const shape = page.getByRole('checkbox', { name: 'Форма', exact: true })
  await shape.focus()
  await page.keyboard.press('Space')
  await expect(shape).toBeChecked()
  await page.locator('.choice').filter({ hasText: 'Фурнитура' }).click()
  await expect(page.getByRole('checkbox', { name: 'Фурнитура', exact: true })).toBeChecked()
  const next = page.getByRole('button', { name: 'Далее', exact: true })
  await next.click()
  await page.getByLabel('Ориентир по бюджету (по желанию)').fill('Уточню при обсуждении')
  await next.click()
  await next.click()
  await expect(page.getByLabel('Что важно в инструменте?')).toBeFocused()
  await expect(page.getByLabel('Что важно в инструменте?')).toHaveAttribute('aria-invalid', 'true')
  await page.getByLabel('Что важно в инструменте?').fill('Чистый звук и удобный профиль грифа.')
  await next.click()

  await page.getByLabel('Имя', { exact: true }).fill('Тест')
  await page.getByLabel('Электронная почта', { exact: true }).fill('invalid')
  await page.getByRole('button', { name: 'Проверить', exact: true }).click()
  await expect(page.getByLabel('Электронная почта', { exact: true })).toBeFocused()
  await page.getByLabel('Электронная почта', { exact: true }).fill('qa@example.test')
  await page.getByRole('button', { name: 'Проверить', exact: true }).click()
  await expect(page.locator('[data-summary]')).toContainText('Уточню при обсуждении')

  await page.getByRole('button', { name: 'Изменить — Бюджет', exact: true }).click()
  await page.getByLabel('Ориентир по бюджету (по желанию)').fill('Бюджет пока открыт')
  await page.getByRole('button', { name: /05.*Проверка/ }).click()
  await expect(page.locator('[data-summary]')).toContainText('Бюджет пока открыт')
  const submissions: string[] = []
  page.on('request', request => { if (request.method() === 'POST') submissions.push(request.url()) })
  await page.getByRole('button', { name: 'Подготовить черновик' }).click()
  await expect(page.getByRole('heading', { name: 'Черновик готов' })).toBeFocused()
  const downloaded = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Скачать .txt' }).click()
  const file = await downloaded
  expect(file.suggestedFilename()).toBe('JM-Guitars-draft.txt')
  expect(await readFile(await file.path(), 'utf8')).toContain('qa@example.test')
  await page.getByRole('button', { name: 'Скопировать' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Черновик скопирован.' })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Бюджет пока открыт')
  expect(submissions).toEqual([])
  await page.getByRole('button', { name: 'К проверке', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Проверьте черновик' })).toBeFocused()
})

test.describe('mobile touch', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  test('menu is dismissible and gallery can open and close by tap', async ({ page }) => {
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Меню', exact: true })
    await button.tap()
    const menu = page.getByRole('navigation', { name: 'Мобильное меню' })
    await expect(menu).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(button).toBeFocused()
    await button.tap()
    await menu.getByRole('link', { name: 'Работы' }).tap()
    await expect(page).toHaveURL(/#portfolio$/)
    await expect(menu).toBeHidden()

    const card = page.getByRole('button', { name: 'Просмотр: Кадр 01' })
    await card.tap()
    await expect(card).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('status').filter({ hasText: 'Фотография пока недоступна.' })).toHaveText(/Кадр 01/)
    await card.tap()
    await expect(card).toHaveAttribute('aria-pressed', 'false')
  })
})

for (const width of [320, 390, 768, 1440]) {
  test(`both routes fit ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    for (const route of ['/', '/configurator']) {
      await page.goto(route)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })
}

test('reduced motion is respected from the initial preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('#workshop')).not.toHaveClass(/has-sticky-motion/)
  expect(await page.locator('#workshop').evaluate(section => section.clientHeight)).toBeLessThan(1800)
  await expect(page.locator('#workshop .content__button')).toBeVisible()
  const cta = page.getByRole('link', { name: 'Обсудить свою гитару' })
  await cta.hover()
  await expect(cta.locator('span')).toHaveCSS('animation-name', 'none')
  await page.getByRole('button', { name: 'Просмотр: Кадр 01' }).click()
  await expect(page.locator('.product-preview.--right')).toHaveCSS('opacity', '1')
})
