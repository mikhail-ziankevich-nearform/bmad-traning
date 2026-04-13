import { test, expect } from '@playwright/test'

test.describe('Error Handling', () => {
  test('should show error when API fails on task creation', async ({ page }) => {
    await page.goto('/')

    // Wait for session to be established
    await page.waitForTimeout(1000)

    // Intercept POST /api/todos to simulate failure
    await page.route('**/api/todos', async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({
            error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' },
          }),
        })
      } else {
        await route.continue()
      }
    })

    const input = page.getByLabel('Add a new task')
    await input.fill('Failing task')
    await input.press('Enter')

    // Error message should appear
    await expect(page.getByRole('alert')).toBeVisible()
  })

  test('should recover from error and allow new actions', async ({ page }) => {
    await page.goto('/')

    // Wait for session
    await page.waitForTimeout(1000)

    // First request fails
    let failNext = true
    await page.route('**/api/todos', async (route) => {
      if (route.request().method() === 'POST' && failNext) {
        failNext = false
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({
            error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' },
          }),
        })
      } else {
        await route.continue()
      }
    })

    const input = page.getByLabel('Add a new task')
    await input.fill('First attempt')
    await input.press('Enter')

    // Error appears
    await expect(page.getByRole('alert')).toBeVisible()

    // Second attempt should work (failNext is now false)
    await input.fill('Second attempt')
    await input.press('Enter')

    await expect(page.getByText('Second attempt')).toBeVisible()
  })
})
