import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const CV_TARGETS = [
  {
    id: 'main',
    inputHtml: path.join(rootDir, 'cv', 'cv.html'),
    outputPdf: path.join(rootDir, 'public', 'Stanislav_Ruzicka_CV.pdf'),
    expectedPages: 2,
    previewFile: 'cv_preview_full.png',
    previewHeight: 2250,
  },
  {
    id: 'aldi',
    inputHtml: path.join(rootDir, 'cv', 'cv-aldi.html'),
    outputPdf: path.join(rootDir, 'public', 'Stanislav_Ruzicka_CV_Aldi.pdf'),
    expectedPages: 1,
    previewFile: 'cv_aldi_preview_full.png',
    previewHeight: 1123,
  },
];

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

function generateTarget(target, browserPath, previewDir) {
  const { id, inputHtml, outputPdf, expectedPages, previewFile, previewHeight } = target;

  if (!fs.existsSync(inputHtml)) {
    throw new Error(`Input HTML not found for target "${id}": ${inputHtml}`);
  }

  fs.mkdirSync(path.dirname(outputPdf), { recursive: true });
  const fileUrl = pathToFileURL(inputHtml).href;

  console.log(`Generating [${id}] CV PDF using: ${browserPath}`);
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
    throw new Error(`Generated PDF for "${id}" is unexpectedly small (${pdfBytes.length} bytes)`);
  }

  const pageCount = countPdfPages(pdfBytes);
  console.log(`Generated ${outputPdf} (${pdfBytes.length} bytes, ${pageCount} page(s)).`);

  if (pageCount !== expectedPages) {
    throw new Error(
      `Expected exactly ${expectedPages} page(s) in [${id}] CV PDF, got ${pageCount}. Adjust ${path.relative(rootDir, inputHtml)} spacing.`
    );
  }

  if (previewDir) {
    fs.mkdirSync(previewDir, { recursive: true });
    const fullPreviewPng = path.join(previewDir, previewFile);
    execFileSync(
      browserPath,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        `--window-size=794,${previewHeight}`,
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

function main() {
  const onlyArg = process.argv.find((arg) => arg.startsWith('--only='));
  const onlyId = onlyArg ? onlyArg.slice('--only='.length) : null;

  const targets = onlyId ? CV_TARGETS.filter((t) => t.id === onlyId) : CV_TARGETS;
  if (targets.length === 0) {
    throw new Error(`Unknown --only target "${onlyId}". Valid targets: ${CV_TARGETS.map((t) => t.id).join(', ')}`);
  }

  const previewIdx = process.argv.indexOf('--preview');
  const previewDir = previewIdx !== -1 ? process.argv[previewIdx + 1] || path.join(rootDir, '.cv-preview') : null;

  const browserPath = findBrowserExecutable();
  for (const target of targets) {
    generateTarget(target, browserPath, previewDir);
  }
}

main();
