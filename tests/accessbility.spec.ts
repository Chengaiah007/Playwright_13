import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Recording...
  await page.goto('https://www.google.com/');
  await expect(page.getByRole('img', { name: 'Google' })).toBeVisible();
  await expect(page.getByRole('search')).toContainText('Google Search');
  await expect(page.locator('body')).toMatchAriaSnapshot(`
    - search:
      - button "Add files and tools"
      - combobox "Search"
      - button "Search by voice"
      - button "Search by image"
      - link "AI Mode"
      - button "Google Search"
      - button "I'm Feeling Lucky"
    `);
});
//await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Dgoogle%26oq%3Dgoogle%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOdIBCDU2MzFqMGoyqAIAsAIB%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3DfAZlavCRHOGR4-EPiMrKiQ4&q=EgSdMpfOGPyMlNMGIjCXCNzGYzNfGD9rfjaPRjqdnVRuHgtu9vY38oE0inNqMrIdSP3WYoPdkbP9z460OJoyAVJaAUM');