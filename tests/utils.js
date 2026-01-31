async function translate(page, text) {
  // Type text into Singlish input
  await page.fill(
    '#root > div > div > div.grid.grid-cols-12.gap-4.px-2.md\\:px-4 > div.col-span-12.md\\:col-span-9.transition-all.duration-300 > div > div:nth-child(1) > div > div.flex.flex-col.md\\:flex-row.gap-4.items-stretch > div:nth-child(1) > div.relative > textarea',
    text
  );

  // Output locator
  const outputLocator = page.locator(
    '#root > div > div > div.grid.grid-cols-12.gap-4.px-2.md\\:px-4 > div.col-span-12.md\\:col-span-9.transition-all.duration-300 > div > div:nth-child(1) > div > div.flex.flex-col.md\\:flex-row.gap-4.items-stretch > div:nth-child(3) > div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50'
  );

  // Wait until the element is visible
  await outputLocator.waitFor({ state: 'visible', timeout: 60000 });

  // Poll until the output text is not empty
  let outputText = '';
  for (let i = 0; i < 60; i++) { // check every 1s, up to 60s
    outputText = await outputLocator.textContent();
    if (outputText && outputText.trim().length > 0) break;
    await page.waitForTimeout(1000);
  }

  return outputText;
}

module.exports = { translate };

