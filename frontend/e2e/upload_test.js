const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  const frontendUrl = 'http://localhost:5174/';
  const csvPath = path.resolve(process.cwd(), '../backend/data/sample_upload.csv');

  console.log('Opening frontend at', frontendUrl);
  await page.goto(frontendUrl, { waitUntil: 'networkidle2' });

  // Wait for upload input to be present
  await page.waitForSelector('#file-input', { timeout: 10000 });

  const input = await page.$('#file-input');
  if (!input) {
    console.error('File input not found');
    await browser.close();
    process.exit(1);
  }

  console.log('Uploading file:', csvPath);
  await input.uploadFile(csvPath);

  // Click the upload button
  await page.waitForSelector('button.btn-primary', { timeout: 5000 });
  await page.click('button.btn-primary');

  // Wait for predictions to appear in the page
  console.log('Waiting for predictions to render...');
  try {
    await page.waitForFunction(() => document.body.innerText.includes('CUST101'), { timeout: 15000 });
    console.log('Prediction output found on page');
    // Save a screenshot for verification
    await page.screenshot({ path: 'frontend-e2e-result.png', fullPage: true });
    console.log('Screenshot saved to frontend-e2e-result.png');
    await browser.close();
    process.exit(0);
  } catch (err) {
    console.error('Predictions did not render within timeout', err);
    await page.screenshot({ path: 'frontend-e2e-failure.png', fullPage: true });
    console.log('Failure screenshot saved to frontend-e2e-failure.png');
    await browser.close();
    process.exit(2);
  }
})();
