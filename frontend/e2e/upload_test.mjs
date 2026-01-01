import puppeteer from 'puppeteer';
import path from 'path';

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5174/';

(async () => {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  page.setDefaultTimeout(20000);

  console.log('Opening frontend:', FRONTEND_URL);
  await page.goto(FRONTEND_URL, { waitUntil: 'networkidle2' });

  // Click 'Upload CSV' in sidebar
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const upload = buttons.find(b => /upload csv/i.test(b.textContent || ''));
    if (upload) upload.click();
  });

  // Wait for file input and upload
  await page.waitForSelector('#file-input');
  const input = await page.$('#file-input');
  if (!input) throw new Error('file input not found');

  const filePath = path.resolve(process.cwd(), '..', 'backend', 'data', 'sample_upload.csv');
  console.log('Uploading file:', filePath);
  await input.uploadFile(filePath);

  // Click upload button
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const upload = buttons.find(b => /upload & get predictions/i.test(b.textContent || ''));
    if (upload) upload.click();
  });

  // Wait for backend response
  await page.waitForResponse(resp => resp.url().includes('/api/predict') && resp.status() === 200, { timeout: 20000 });
  console.log('Backend responded to /api/predict');

  // Navigate to Predictions page
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const predBtn = buttons.find(b => /predictions/i.test(b.textContent || ''));
    if (predBtn) predBtn.click();
  });

  // Wait for table rows to appear and capture
  await page.waitForSelector('table tbody tr', { timeout: 10000 });
  const rows = await page.$$eval('table tbody tr', trs => trs.map(tr => tr.textContent?.trim()));

  console.log('Found prediction rows:', rows.length);
  rows.forEach((r, i) => console.log(`#${i+1}:`, r));

  if (rows.length === 0) {
    console.error('No prediction rows found');
    await page.screenshot({ path: 'frontend-e2e-failure.png', fullPage: true });
    await browser.close();
    process.exit(2);
  }

  await page.screenshot({ path: 'frontend-e2e-result.png', fullPage: true });
  console.log('Screenshot saved to frontend-e2e-result.png');

  await browser.close();
  console.log('E2E test completed successfully');
  process.exit(0);
})();
