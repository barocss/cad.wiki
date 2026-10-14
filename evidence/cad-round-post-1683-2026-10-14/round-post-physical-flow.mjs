import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const repo = process.argv[2];
const evidence = process.argv[3];
const port = Number(process.argv[4] || '52483');
const runtime = process.argv[5] || '/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
const executablePath = process.argv[6] || '/Users/user/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
mkdirSync(evidence, { recursive: true });
const sha = data => createHash('sha256').update(data).digest('hex');
const git = (...args) => execFileSync('git', args, { cwd: repo, encoding: 'utf8' }).trim();
const receipt = { schema: 'cad-round-post-physical-v1', issue: 1683, head: git('rev-parse', 'HEAD'), dirty: git('status', '--porcelain'), node: process.version, browser: null, port, runtime, executablePath, stages: [], screenshots: [], pageErrors: [], consoleErrors: [], result: 'running' };
const write = () => writeFileSync(join(evidence, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
const step = (name, data = {}) => { receipt.stages.push({ name, ...data }); write(); };
let server, browser, firstContext, freshContext, active;
let serverLog = '';
const workspace = page => page.getByTestId('modeling-workspace');
const panel = (page, name) => workspace(page).getByTestId('modeling-panel-' + name);
async function command(page, group, label, name) {
  const menu = workspace(page).locator('details.modeling-command-menu').filter({ has: page.locator('summary').filter({ hasText: new RegExp('^' + group) }) });
  assert.equal(await menu.count(), 1, 'one command group for ' + group);
  if (!(await menu.evaluate(element => element.open))) await menu.locator(':scope > summary').click();
  await menu.getByRole('button', { name: label, exact: true }).click();
  await panel(page, name).waitFor({ state: 'visible' });
}
async function settle(page) { await page.waitForFunction(() => document.querySelector('[data-testid="modeling-workspace"] > footer.modeling-workspace-status > span')?.textContent === 'Accepted model', null, { timeout: 120000 }); }
async function source(page) { await command(page, 'FILE', 'Save or open a model', 'files'); await panel(page, 'files').getByRole('button', { name: 'Show saved model' }).click(); return panel(page, 'files').getByLabel('Saved model data').inputValue(); }
function parsed(text) { return JSON.parse(text); }
async function historyText(page) { return workspace(page).locator('.modeling-feature-history strong').textContent(); }
async function visible(page) { await command(page, 'INSPECT', 'Output bodies', 'outputs'); return panel(page, 'outputs').getByRole('status').filter({ hasText: 'Visible:' }).textContent(); }
async function inspectText(page) { await command(page, 'INSPECT', 'Inspect selection', 'inspect'); return panel(page, 'inspect').innerText(); }
async function canvasShot(page, stage) {
  const box = await page.locator('[data-testid="modeling-viewport"] canvas').first().boundingBox();
  assert.ok(box && box.width > 50 && box.height > 50, 'canvas has physical size');
  const path = join(evidence, stage + '.png');
  const bytes = await page.screenshot({ path, clip: { x: box.x, y: box.y, width: box.width, height: box.height } });
  const metrics = await page.locator('[data-testid="modeling-viewport"] canvas').first().evaluate(el => ({ width: el.width, height: el.height, clientWidth: el.clientWidth, clientHeight: el.clientHeight }));
  const hash = sha(bytes);
  receipt.screenshots.push({ stage, path, sha256: hash, bytes: bytes.length, canvas: metrics }); write();
  return { path, sha256: hash, bytes: bytes.length, canvas: metrics, box };
}
async function waitParam(page, name, value) { await page.waitForFunction(([key, target]) => { const t = document.querySelector('[data-testid="modeling-panel-files"] textarea')?.value; if (!t) return false; try { return JSON.parse(t).parameters?.[key] === target; } catch { return false; } }, [name, value], { timeout: 120000 }); }
async function setDimension(page, label, value) { await command(page, 'MODIFY', 'Edit model dimensions', 'dimensions'); await page.getByLabel(label).fill(String(value)); await page.getByRole('button', { name: 'Apply dimensions' }).click(); await settle(page); }
async function attach(page, filePath) { await command(page, 'FILE', 'Save or open a model', 'files'); const chooser = page.waitForEvent('filechooser'); await panel(page, 'files').getByRole('button', { name: 'Choose model file' }).click(); const fc = await chooser; await fc.setFiles(filePath); }
async function setup(page) { active = page; page.setDefaultTimeout(45000); page.on('pageerror', e => { receipt.pageErrors.push(e.message); write(); }); page.on('console', msg => { if (msg.type() === 'error') { receipt.consoleErrors.push(msg.text()); write(); } }); await page.goto('http://127.0.0.1:' + port + '/#/model'); await settle(page); assert.equal(await page.getByRole('heading', { name: 'Model a part' }).count(), 1); }
async function startServer() {
  try { execFileSync('lsof', ['-nP', '-iTCP:' + port, '-sTCP:LISTEN'], { encoding: 'utf8' }); throw new Error('port occupied'); } catch (error) { if (error.status !== 1) throw error; }
  const vite = join(repo, 'node_modules/vite/bin/vite.js');
  server = spawn(process.execPath, [vite, '--force', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: join(repo, 'apps/cad-editor'), env: process.env, stdio: ['ignore', 'pipe', 'pipe'] });
  for (const stream of [server.stdout, server.stderr]) stream.on('data', chunk => { serverLog += chunk.toString(); writeFileSync(join(evidence, 'server.log'), serverLog); });
  for (let i = 0; i < 140; i++) { if (server.exitCode !== null) throw new Error('Vite exited: ' + server.exitCode); try { if ((await fetch('http://127.0.0.1:' + port)).ok) return; } catch {} await new Promise(r => setTimeout(r, 200)); }
  throw new Error('Vite not ready');
}
async function pickRole(page, wanted) {
  await command(page, 'INSPECT', 'Inspect selection', 'inspect');
  const vp = page.getByTestId('modeling-viewport');
  const box = await vp.boundingBox(); assert.ok(box);
  const points = wanted === 'wall'
    ? [[.72,.48],[.75,.58],[.68,.63],[.78,.42],[.60,.55],[.82,.50],[.65,.35],[.55,.70]]
    : [[.50,.50],[.48,.45],[.52,.55],[.43,.52],[.57,.48],[.50,.35],[.50,.65]];
  for (const [rx, ry] of points) {
    await page.mouse.click(box.x + box.width * rx, box.y + box.height * ry);
    await page.waitForTimeout(200);
    const details = panel(page, 'inspect').locator('details').filter({ hasText: 'Selected post face' }).first();
    if (await details.count()) await details.evaluate(element => { element.open = true; });
    const text = await panel(page, 'inspect').innerText();
    if (wanted === 'cap' ? /role (top-cap|bottom-cap)/.test(text) : text.includes('role ' + wanted)) return { x: rx, y: ry, text };
  }
  throw new Error('Could not pick ' + wanted + ' face. Last inspect: ' + await panel(page, 'inspect').innerText());
}
try {
  if (Number(process.versions.node.split('.')[0]) !== 22) throw new Error('Node 22 required');
  assert.equal(receipt.dirty, '', 'checkout must be clean');
  const { chromium } = await import(pathToFileURL(runtime));
  browser = await chromium.launch({ executablePath, headless: true, args: ['--enable-unsafe-webgpu'] });
  receipt.browser = browser.version(); write();
  await startServer();
  firstContext = await browser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1, acceptDownloads: true });
  const page = await firstContext.newPage(); await setup(page);
  await command(page, 'CREATE', 'Modeling examples', 'examples');
  await page.getByLabel('Choose an example').selectOption('round-post');
  await panel(page, 'examples').getByRole('checkbox', { name: 'Replace accepted model and discard its history and pending dimensions', exact: true }).check();
  await page.getByRole('button', { name: 'Load example' }).click(); await settle(page);
  assert.match(await visible(page), /Visible: post/);
  let baseline = await source(page); let base = parsed(baseline);
  assert.deepEqual(Object.keys(base.outputs), ['post']);
  assert.deepEqual(base.parameters, { centerX: 2, centerY: -3, diameter: 8, height: 6 });
  step('loaded-round-post-preset', { sourceSHA256: sha(baseline), outputs: Object.keys(base.outputs), parameters: base.parameters, visible: await visible(page), history: await historyText(page) });
  const baselineShot = await canvasShot(page, 'baseline-round-post');

  await setDimension(page, 'Extrusion height (mm)', 9); let heightText = await source(page); await waitParam(page, 'height', 9); let heightModel = parsed(heightText); assert.equal(heightModel.parameters.height, 9); assert.equal(heightModel.parameters.diameter, 8);
  step('height-6-to-9-apply', { sourceSHA256: sha(heightText), parameters: heightModel.parameters, history: await historyText(page) });
  await setDimension(page, 'Diameter (mm)', 4); let edited = await source(page); await waitParam(page, 'diameter', 4); let editedModel = parsed(edited); assert.equal(editedModel.parameters.height, 9); assert.equal(editedModel.parameters.diameter, 4);
  step('diameter-8-to-4-apply', { sourceSHA256: sha(edited), parameters: editedModel.parameters, history: await historyText(page) });
  const editedShot = await canvasShot(page, 'height9-diameter4');

  await page.getByRole('button', { name: 'Undo', exact: true }).click(); await settle(page); let undoText = await source(page); assert.equal(undoText, heightText); step('undo-restores-height-only-source', { sourceSHA256: sha(undoText), history: await historyText(page) });
  await page.getByRole('button', { name: 'Redo', exact: true }).click(); await settle(page); let redoText = await source(page); assert.equal(redoText, edited); step('redo-restores-diameter-source', { sourceSHA256: sha(redoText), history: await historyText(page) });

  await page.getByRole('button', { name: 'Top', exact: true }).click(); await settle(page);
  const capPick = await pickRole(page, 'cap');
  await page.getByRole('button', { name: 'Isometric', exact: true }).click(); await settle(page);
  const wallPick = await pickRole(page, 'wall');
  step('native-cap-and-wall-provenance-picks', { capPoint: capPick, wallPoint: wallPick });

  const beforeInvalid = await source(page), beforeInvalidHistory = await historyText(page), beforeInvalidShot = await canvasShot(page, 'before-invalid-diameter');
  await command(page, 'MODIFY', 'Edit model dimensions', 'dimensions');
  await page.getByLabel('Diameter (mm)').fill('0');
  await page.getByRole('button', { name: 'Apply dimensions' }).click();
  await page.getByRole('alert').waitFor({ timeout: 120000 });
  const afterInvalid = await source(page), afterInvalidHistory = await historyText(page), afterInvalidVisible = await visible(page), afterInvalidInspect = await inspectText(page), afterInvalidShot = await canvasShot(page, 'after-invalid-diameter');
  assert.equal(afterInvalid, beforeInvalid);
  assert.equal(afterInvalidHistory, beforeInvalidHistory);
  assert.match(afterInvalidVisible, /Visible: post/);
  assert.match(afterInvalidInspect, /Native circle body m1_shell/);
  assert.ok(afterInvalidShot.bytes > 0 && afterInvalidShot.canvas.width === beforeInvalidShot.canvas.width && afterInvalidShot.canvas.height === beforeInvalidShot.canvas.height);
  step('native-refusal-retains-source-history-scene', { retainedSourceSHA256: sha(afterInvalid), history: afterInvalidHistory, visible: afterInvalidVisible, inspect: afterInvalidInspect, canvasBeforeSHA256: beforeInvalidShot.sha256, canvasAfterSHA256: afterInvalidShot.sha256 });
  await command(page, 'MODIFY', 'Edit model dimensions', 'dimensions'); await workspace(page).getByRole('button', { name: 'Cancel', exact: true }).click();

  await command(page, 'FILE', 'Save or open a model', 'files');
  const downloadPromise = page.waitForEvent('download'); await page.getByRole('button', { name: 'Download model' }).click();
  const download = await downloadPromise; assert.equal(download.suggestedFilename(), 'part.cad.json');
  const downloadPath = join(evidence, 'part.cad.json'); await download.saveAs(downloadPath);
  const bytes = readFileSync(downloadPath); assert.ok(statSync(downloadPath).size > 0); assert.equal(bytes.toString('utf8'), edited);
  step('genuine-part-cad-json-download', { path: downloadPath, bytes: bytes.length, sha256: sha(bytes), suggestedFilename: download.suggestedFilename() });

  freshContext = await browser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1, acceptDownloads: true });
  const fresh = await freshContext.newPage(); await setup(fresh);
  const freshInitial = await source(fresh);
  await attach(fresh, downloadPath);
  await fresh.getByLabel('Saved model data').waitFor();
  await fresh.waitForFunction(text => document.querySelector('[data-testid="modeling-panel-files"] textarea')?.value === text, edited);
  assert.notEqual(freshInitial, edited);
  assert.equal(await historyText(fresh), 'History 1 / 1', 'picker stages only and does not replace accepted model history');
  await command(fresh, 'FILE', 'Save or open a model', 'files');
  await panel(fresh, 'files').getByRole('checkbox', { name: 'Replace accepted model and discard its history and pending dimensions', exact: true }).check();
  await fresh.getByRole('button', { name: 'Open saved model' }).click(); await settle(fresh);
  assert.equal(await source(fresh), edited);
  assert.match(await visible(fresh), /Visible: post/);
  await setDimension(fresh, 'Diameter (mm)', 6); const coldEdited = await source(fresh); assert.equal(parsed(coldEdited).parameters.diameter, 6); assert.equal(parsed(coldEdited).parameters.height, 9);
  const coldShot = await canvasShot(fresh, 'fresh-context-open-reedit-diameter6');
  step('fresh-context-physical-picker-explicit-open-reedit', { openedSourceSHA256: sha(edited), reeditedSourceSHA256: sha(coldEdited), parameters: parsed(coldEdited).parameters, screenshot: coldShot });

  assert.deepEqual(receipt.pageErrors, []);
  receipt.result = 'PASSED_BROWSER_PHYSICAL'; receipt.evidenceTier = 'real Chromium/WebGL browser, actual UI, real download bytes, physical file chooser, screenshots'; write();
  console.log(JSON.stringify({ result: receipt.result, head: receipt.head, evidence, stages: receipt.stages.length, screenshots: receipt.screenshots.length }));
} catch (cause) {
  receipt.result = 'FAILED'; receipt.failure = { message: String(cause), stack: cause?.stack || null }; write();
  try { if (active && !active.isClosed()) await active.screenshot({ path: join(evidence, 'failure.png') }); } catch {}
  console.error(cause); process.exitCode = 1;
} finally {
  try { await freshContext?.close(); } catch {}
  try { await firstContext?.close(); } catch {}
  try { await browser?.close(); } catch {}
  if (server) { server.kill('SIGTERM'); await new Promise(done => { if (server.exitCode !== null) return done(); server.once('exit', done); setTimeout(done, 1500); }); }
  write();
}
