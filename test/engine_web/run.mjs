// Checks the PDF editor in Chrome. From the project folder:
//
//   flutter build web --no-web-resources-cdn --no-wasm-dry-run -t test/engine_web/main.dart -o build/engine_web
//   node test/engine_web/run.mjs [folder for the PDFs it makes]
//
// CHROME sets the browser to use, and PLAYWRIGHT where to find that package.
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';

const require = createRequire(process.env.PLAYWRIGHT ?? import.meta.url);
const { chromium } = require('playwright');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm' };

const server = createServer(async (request, response) => {
  const path = normalize(new URL(request.url, 'http://localhost').pathname);
  const file = path.startsWith('/fixtures/') ? join('test', path) : join('build/engine_web', path === '/' ? 'index.html' : path);
  try {
    const body = await readFile(file);
    response.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    response.writeHead(404).end();
  }
}).listen(0);
await new Promise((resolve) => server.once('listening', resolve));
const home = `http://localhost:${server.address().port}/`;

const browser = await chromium.launch({
  executablePath: process.env.CHROME ?? '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});
const page = await browser.newPage();
const outside = [];
page.on('request', (request) => {
  if (request.url().startsWith('http') && !request.url().startsWith(home)) outside.push(request.url());
});
page.on('pageerror', (error) => console.log('page error', error));
page.on('console', (message) => {
  if (message.type() === 'error') console.log('console', message.text().slice(0, 300));
});
await page.addInitScript(() => {
  const Original = globalThis.Worker;
  let last;
  globalThis.Worker = class extends Original {
    constructor(...options) {
      super(...options);
      last = this;
    }
  };
  globalThis.breakLastWorker = () => last.dispatchEvent(new Event('error'));
});
await page.goto(home);
await page.waitForFunction(() => globalThis.engineReport, null, { timeout: 120000 });
const report = await page.evaluate(() => globalThis.engineReport);
console.log(report);
console.log('requests to other sites:', outside.length, outside);

const folder = process.argv[2];
if (folder) {
  const results = await page.evaluate(() =>
    Object.keys(globalThis)
      .filter((name) => name.startsWith('engine-'))
      .map((name) => [name, Array.from(globalThis[name])]),
  );
  for (const [name, bytes] of results) await writeFile(join(folder, `${name}.pdf`), Buffer.from(bytes));
}
await browser.close();
server.close();
process.exit(report.endsWith('ALL CHECKS PASSED') && outside.length === 0 ? 0 : 1);
