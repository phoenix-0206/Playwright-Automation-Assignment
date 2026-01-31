const { test, expect } = require('@playwright/test');
const { translate } = require('./utils');

// Negative test cases
const negativeCases = [
  { id: 'Neg_Fun_0001', text: 'mamageharayanavaa' },
  { id: 'Neg_Fun_0002', text: 'wadak krnna hitenne na kammali' },
  { id: 'Neg_Fun_0003', text: '@@@@@@@@######' },
  { id: 'Neg_Fun_0004', text: 'mama adha udheema yanavaa😊' },
  { id: 'Neg_Fun_0005', text: 'mama 234 gedhara yanavaa' },
  { id: 'Neg_Fun_0006', text: 'mama!!! gedhara?? yanavaa!!!' },
  { id: 'Neg_Fun_0007', text: 'mama      adha      udheema           yanavaa' },
  { id: 'Neg_Fun_0008', text: "i don't  know why those messages are somehow identified as invalid" },
  { id: 'Neg_Fun_0009', text: '' }, // empty input
  { id: 'Neg_Fun_0010', text: 'j k rawling kiyanne harry potter katha poth liyapu lekikawai ayage poth wla pitapath  miliyana 400kata wada lowa pura alevi vi athi athara ema katha poth pela sarthaka chithrapati gananawakatama padaka kara gaththaki.mema chithrapata  sadhaha rowling thama anumathiya laba deemen pamanak nowa' }
];

// Generate negative tests dynamically
for (const testCase of negativeCases) {
  test(
    `${testCase.id} – Negative input: ${testCase.text.slice(0, 30)}...`,
    async ({ page }) => {
      await page.goto('https://swifttranslator.com');
      const output = await translate(page, testCase.text);

      // Adjust the expectation based on your app behavior
      // Example 1: Check that the translator preserves the input text (common for invalid cases)
      expect(output).toContain(testCase.text);

      // Example 2: If your app shows an error message for invalid input, you can check like:
      // expect(output).toMatch(/invalid|error|cannot translate/i);
    },
    { timeout: 60000 } // allow extra time for slow translation
  );
}
