import { createRequire } from 'module';
import { mkdirSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const puppeteer = require('C:/Users/Dorian/AppData/Local/Temp/puppeteer-test/node_modules/puppeteer');

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, 'screenshots');
mkdirSync(outDir, { recursive: true });

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();

const existing = readdirSync(outDir).filter(f => f.endsWith('.png')).length;
let n = existing + 1;

// Desktop
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
await new Promise(r => setTimeout(r, 2000));
const f1 = join(outDir, `screenshot-${n}${label ? '-' + label : ''}.png`);
await page.screenshot({ path: f1 });
console.log('Saved:', f1);

// Mobile
await page.setViewport({ width: 375, height: 812 });
await new Promise(r => setTimeout(r, 500));
const f2 = join(outDir, `screenshot-${n + 1}${label ? '-' + label + '-mobile' : '-mobile'}.png`);
await page.screenshot({ path: f2 });
console.log('Saved:', f2);

await browser.close();
