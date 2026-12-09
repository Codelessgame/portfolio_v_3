import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const inputHtml = path.join(rootDir, 'cv', 'cv.html');
const outputPdf = path.join(rootDir, 'public', 'Stanislav_Ruzicka_CV.pdf');

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error('Could not find Chrome/Edge executable. Set CHROME_PATH environment variable.');
}

function countPdfPages(pdfBuffer) {
  const content = pdfBuffer.toString('latin1');
  const pageMatches = content.match(/\/Type\s*\/Page\b(?!s)/g);
  return pageMatches ? pageMatches.length : 0;
}

function main() {
  if (!fs.existsSync(inputHtml)) {
    throw new Error(`Input HTML not found: ${inputHtml}`);
  }

  fs.mkdirSync(path.dirname(outputPdf), { recursive: true });
  const browserPath = findBrowserExecutable();
  const fileUrl = pathToFileURL(inputHtml).href;

  console.log(`Generating CV PDF using: ${browserPath}`);
  execFileSync(
    browserPath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--no-pdf-header-footer',
      '--virtual-time-budget=5000',
      `--print-to-pdf=${outputPdf}`,
      fileUrl,
    ],
    { stdio: 'inherit' }
  );

  if (!fs.existsSync(outputPdf)) {
    throw new Error(`PDF was not created at ${outputPdf}`);
  }

  const pdfBytes = fs.readFileSync(outputPdf);
  if (pdfBytes.length < 1024) {
    throw new Error(`Generated PDF is unexpectedly small (${pdfBytes.length} bytes)`);
  }

  const pageCount = countPdfPages(pdfBytes);
  console.log(`Generated ${outputPdf} (${pdfBytes.length} bytes, ${pageCount} page(s)).`);

  if (pageCount !== 2) {
    throw new Error(`Expected exactly 2 pages in CV PDF, got ${pageCount}. Adjust cv/cv.html spacing.`);
  }

  const previewIdx = process.argv.indexOf('--preview');
  if (previewIdx !== -1) {
    const previewDir = process.argv[previewIdx + 1] || path.join(rootDir, '.cv-preview');
    fs.mkdirSync(previewDir, { recursive: true });
    const fullPreviewPng = path.join(previewDir, 'cv_preview_full.png');
    execFileSync(
      browserPath,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--window-size=794,2250',
        '--hide-scrollbars',
        '--virtual-time-budget=5000',
        `--screenshot=${fullPreviewPng}`,
        fileUrl,
      ],
      { stdio: 'inherit' }
    );
    console.log(`Saved full preview screenshot to ${fullPreviewPng}`);
  }
}

main();
