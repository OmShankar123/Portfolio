import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildResumeHtml } from './resume-template.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function generatePDF() {
  console.log('🚀 Starting PDF generation...');

  // 1. Load data
  const dataPath = path.resolve(__dirname, '../src/data/cv.json');
  const data = JSON.parse(readFileSync(dataPath, 'utf-8'));

  // 2. Build standalone HTML (no React, no server needed)
  const html = buildResumeHtml(data);

  // 3. Write temp HTML file
  const tempHtml = path.resolve(__dirname, '../public/resume-temp.html');
  writeFileSync(tempHtml, html, 'utf-8');
  console.log('📝 HTML template built...');

  // 4. Launch Playwright and print to PDF
  const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
  const page = await browser.newPage();

  // Load as file:// URL — no server needed
  await page.goto(`file://${tempHtml}`, { waitUntil: 'load' });

  // Brief pause for any web fonts
  await page.waitForTimeout(500);

  const outputPath = path.resolve(__dirname, '../public/resume.pdf');
  console.log(`📄 Saving PDF to ${outputPath}...`);

  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
  });

  await browser.close();

  // 5. Clean up temp file
  const { unlinkSync } = await import('fs');
  unlinkSync(tempHtml);

  console.log('✅ PDF generated successfully!');
  console.log(`📦 Output: ${outputPath}`);
}

generatePDF().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
