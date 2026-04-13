import { test, expect } from '@playwright/test'

test.describe('Empty State', () => {
  test('should show empty state on fresh session', async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())
    await page.reload()

    await expect(page.getByText("What's on your mind today?")).toBeVisible()
  })

  test('should hide empty state after adding first task', async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())
    await page.reload()

    const input = page.getByLabel('Add a new task')
    await input.fill('First task')
    await input.press('Enter')

    await expect(page.getByText('First task')).toBeVisible()
    // The empty state placeholder should not be visible when tasks exist
    const emptyStateText = page.locator('[role="status"]')
    await expect(emptyStateText).not.toBeVisible()
  })
})
