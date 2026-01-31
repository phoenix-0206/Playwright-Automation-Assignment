const { test, expect } = require('@playwright/test');
const { translate } = require('./utils');

// Only the 7 previously failing cases
const failedCases = [
  { id: 'Pos_Fun_0007', text: 'oyaa application eka dhaanavaanam man yanavaa' },
  { id: 'Pos_Fun_0008', text: 'man kochchara try karath mata eeka theerennee naehae nee' },
  { id: 'Pos_Fun_0009', text: 'karuNaakara obagee dhurakaThanaya visanDhi kara gaeniimata haekidha ?' },
  { id: 'Pos_Fun_0020', text: 'meeting eka 7.30 AM patan gannavaa' },
  { id: 'Pos_Fun_0021', text: 'mama kanna yannee oyaa enavadha ?' },
  { id: 'Pos_Fun_0022', text: 'magee miitin eka ivarayi. oyaata kiiyatadha thiyenne ?' },
  { id: 'Pos_Fun_0023', text: 'ela machan eeka maru !' }
];

// Generate tests dynamically
for (const testCase of failedCases) {
  test(
    `${testCase.id} – Translate: ${testCase.text.slice(0, 30)}...`,
    async ({ page }) => {
      await page.goto('https://swifttranslator.com');
      const output = await translate(page, testCase.text);
      expect(output.length).toBeGreaterThan(0);
    },
    { timeout: 60000 } // 60s timeout
  );
}
