import { test, expect } from '@playwright/test'

const SAMPLE = 'public/samples/sample-3.jpg'

async function setSlider(page: import('@playwright/test').Page, id: string, value: string) {
  await page.locator(`#${id}`).evaluate((el, v) => {
    const input = el as HTMLInputElement
    input.value = v
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }, value)
}

test.describe('Extractor: image input and markers', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/kodini-color-extractor/app')
  })

  test('markers stay in place when a point is grabbed while zoomed', async ({ page }) => {
    await page.locator('.upload-area input[type=file]').setInputFiles(SAMPLE)
    await expect(page.locator('.color-indicator')).toHaveCount(5, { timeout: 10000 })
    await setSlider(page, 'image-slider-zoom', '200')
    const positions = () =>
      page
        .locator('.color-indicator')
        .evaluateAll((els) => els.map((e) => (e as HTMLElement).style.left))
    await expect.poll(positions).not.toContain('')
    const before = await positions()
    const box = (await page.locator('.color-indicator').first().boundingBox())!
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.down()
    expect(await positions()).toEqual(before)
    await page.mouse.up()
  })

  test('the same file loads again after "Delete image"', async ({ page }) => {
    const input = page.locator('.upload-area input[type=file]')
    await input.setInputFiles(SAMPLE)
    await expect(page.locator('.color-indicator')).toHaveCount(5, { timeout: 10000 })
    await page.locator('.delete-btn').click()
    await expect(page.locator('.preview-image')).toHaveCount(0)
    await input.setInputFiles(SAMPLE)
    await expect(page.locator('.color-indicator')).toHaveCount(5, { timeout: 10000 })
  })

  test('an unreadable image is removed with a message', async ({ page }) => {
    const input = page.locator('.upload-area input[type=file]')
    await input.setInputFiles(SAMPLE)
    await expect(page.locator('.color-indicator')).toHaveCount(5, { timeout: 10000 })
    await input.setInputFiles({
      name: 'photo.heic',
      mimeType: 'image/heic',
      buffer: Buffer.from('not decodable'),
    })
    await expect(
      page.getByText('Dieses Bild kann dein Browser nicht lesen.', { exact: false })
    ).toBeVisible()
    await expect(page.locator('.preview-image')).toHaveCount(0)
    await expect(page.locator('.color-item:not(.placeholder)')).toHaveCount(0)
  })

  test('arrow keys in the color count list change the count', async ({ page }) => {
    await page.locator('.upload-area input[type=file]').setInputFiles(SAMPLE)
    await expect(page.locator('.color-indicator')).toHaveCount(5, { timeout: 10000 })
    await page.locator('#app-color-count').focus()
    await page.keyboard.press('ArrowDown')
    await expect(page.locator('#app-color-count')).toHaveValue('6')
  })
})
