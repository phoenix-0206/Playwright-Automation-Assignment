const { test, expect } = require('@playwright/test');
const { translate } = require('./utils'); // use the existing translate function

test(
  'Pos_UI_0002 – Real-time output for "mama vinaadi pahakin enavaa"',
  async ({ page }) => {
    // Step 1: Navigate to your page
    await page.goto('https://swifttranslator.com'); // replace with actual URL if different

    // Step 2: Translate the text using utils.translate()
    const output = await translate(page, 'mama vinaadi pahakin enavaa');

    // Step 3: Verify that the output is not empty
    expect(output.length).toBeGreaterThan(0);

    // Optional: log the Sinhala output
    console.log('Sinhala output:', output);
  },
  { timeout: 60000 } // 60s timeout to allow slow translation
);
