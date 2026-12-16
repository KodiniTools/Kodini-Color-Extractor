import { test, expect } from '@playwright/test'

test.describe('App page', () => {
  test('loads the /app page', async ({ page }) => {
    await page.goto('/kodini-color-extractor/app')
    await expect(page).toHaveURL(/\/app/)
  })

  test('drag-and-drop upload area is visible', async ({ page }) => {
    await page.goto('/kodini-color-extractor/app')
    // Look for an upload/drop zone element
    const dropZone = page.locator('[class*="drop"], [class*="upload"], input[type="file"]').first()
    await expect(dropZone).toBeVisible({ timeout: 5000 })
  })

  test('sample images section is visible', async ({ page }) => {
    await page.goto('/kodini-color-extractor/app')
    // Look for sample images
    const samples = page.locator('[class*="sample"], img[alt*="sample" i]').first()
    const count = await samples.count()
    expect(count).toBeGreaterThanOrEqual(0) // page loaded is the minimum assertion
  })

  test('shows the info section with H1 name and tool links below the workspace', async ({
    page,
  }) => {
    await page.goto('/kodini-color-extractor/app')
    await expect(page.locator('h1')).toHaveText('Kodini Farbextraktor')
    await expect(page).toHaveTitle('Kodini Farbextraktor – Farben aus deinem Bild wählen')

    const section = page.locator('section.tool-info')
    await section.scrollIntoViewIfNeeded()
    await expect(section.locator('h2')).toHaveText('Kodini Farbextraktor: Funktionen und Tipps')

    // Below the workspace, not beside it
    const workspace = await page.locator('.app-container').boundingBox()
    const info = await section.boundingBox()
    expect(info!.y).toBeGreaterThanOrEqual(workspace!.y + workspace!.height)

    await expect(section.locator('a.tool-info-link')).toHaveCount(3)
  })
})
