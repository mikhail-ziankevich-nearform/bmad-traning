import { test, expect } from '@playwright/test'

test.describe('Todo CRUD', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage to start fresh
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())
    await page.reload()
  })

  test('should create a todo by typing and pressing Enter', async ({ page }) => {
    await page.goto('/')

    const input = page.getByLabel('Add a new task')
    await input.fill('Pick up prescription')
    await input.press('Enter')

    await expect(page.getByText('Pick up prescription')).toBeVisible()
    // Input should be cleared
    await expect(input).toHaveValue('')
  })

  test('should complete a todo by clicking it', async ({ page }) => {
    await page.goto('/')

    // Create a task
    const input = page.getByLabel('Add a new task')
    await input.fill('Test task')
    await input.press('Enter')

    // Click to complete
    const checkbox = page.getByRole('checkbox', { name: /Test task/ })
    await checkbox.click()

    // Should show as checked
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
  })

  test('should delete a todo and show undo toast', async ({ page }) => {
    await page.goto('/')

    // Create a task
    const input = page.getByLabel('Add a new task')
    await input.fill('Delete me')
    await input.press('Enter')

    await expect(page.getByText('Delete me')).toBeVisible()

    // Click delete button
    const deleteBtn = page.getByLabel('Delete Delete me')
    await deleteBtn.click()

    // Task should be removed
    await expect(page.getByText('Delete me')).not.toBeVisible()

    // Undo toast should appear
    await expect(page.getByText('Task deleted.')).toBeVisible()
    await expect(page.getByText('Undo')).toBeVisible()
  })
})
