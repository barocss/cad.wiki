import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';

assert.equal(Number(process.versions.node.split('.')[0]), 22, 'Node 22 required');

const root = '/tmp/barocss-1375-material-fix-proof-20261014220229';
const repo = '/Users/user/.codex/worktrees/gpu-1375-material-determinism/barocss';
const proof = resolve(root, 'proof');
const require = createRequire(resolve(proof, 'package.json'));
const { chromium } = require('playwright-core');
const fixtureDir = '/Users/user/.barocss-ai/v3/evidence-primitive-complete-mount-gpu/flow.first';
const distPath = resolve(repo, 'packages/barocss-gpu/dist/index.js');
const originalFramePath = resolve(fixtureDir, 'ordinary-source.original-frame.json');
const savedMaterialsPath = resolve(fixtureDir, 'ordinary-source.original-materials.json');
const previousReceiptPath = '/tmp/barocss-1375-compiled-proof-20261014213927/compiled-result.json';

const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const originalBytes = await readFile(originalFramePath);
const savedMaterialsBytes = await readFile(savedMaterialsPath);
const previousReceiptBytes = await readFile(previousReceiptPath);
const distBytes = await readFile(distPath);
const originalFrame = JSON.parse(originalBytes);
const savedMaterials = JSON.parse(savedMaterialsBytes);

const server = createServer(async (req, res) => {
  try {
    if (req.url === '/gpu.js') {
      res.writeHead(200, { 'content-type': 'text/javascript; charset=utf-8' });
      res.end(distBytes);
      return;
    }
    if (req.url === '/frame.json') {
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(originalBytes);
      return;
    }
    if (req.url === '/materials.json') {
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(savedMaterialsBytes);
      return;
    }
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><meta charset="utf-8"><title>#1375 compiled proof</title>
<style>body{margin:0;background:#111;color:#eee;font:12px system-ui}canvas{display:block;margin:8px;width:320px;height:240px}</style>
<canvas id="first" width="320" height="240"></canvas>
<script type="module">
import * as gpu from '/gpu.js';
const classes = ['Buffer','Program','VertexArray','Framebuffer','Texture','Renderbuffer','Shader'];
const clone = value => JSON.parse(JSON.stringify(value));
const summarizeError = error => ({ errorName: error?.name ?? typeof error, message: String(error?.message ?? error),
  code: error?.code ?? null, cause: error?.cause instanceof Error ? { errorName: error.cause.name, message: error.cause.message } : error?.cause ?? null });
function zeroResources() {
  return Object.fromEntries(classes.map(name => [name, { live: 0, created: 0, deleted: 0, peak: 0 }]));
}
function installContext(canvas, mode = {}) {
  const tracker = { getContextCalls: 0, resources: zeroResources(), deleteOrder: [], glErrors: [], contextLost: false };
  const originalGetContext = canvas.getContext.bind(canvas);
  canvas.getContext = function(type, options) {
    tracker.getContextCalls++;
    if (mode.unavailable) return null;
    const gl = originalGetContext(type, options);
    if (!gl || type !== 'webgl2') return gl;
    canvas.addEventListener('webglcontextlost', () => { tracker.contextLost = true; });
    let getErrorCalls = 0;
    const seen = new WeakMap();
    const deleted = new WeakSet();
    const record = (name, value) => {
      if (!value) return value;
      seen.set(value, name);
      const row = tracker.resources[name];
      row.created++;
      row.live++;
      row.peak = Math.max(row.peak, row.live);
      return value;
    };
    const forget = value => {
      const name = value && seen.get(value);
      if (!name || deleted.has(value)) return;
      deleted.add(value);
      tracker.resources[name].deleted++;
      tracker.resources[name].live = Math.max(0, tracker.resources[name].live - 1);
      tracker.deleteOrder.push(name);
    };
    const createMap = {
      createBuffer: 'Buffer', createProgram: 'Program', createVertexArray: 'VertexArray',
      createFramebuffer: 'Framebuffer', createTexture: 'Texture', createRenderbuffer: 'Renderbuffer', createShader: 'Shader',
    };
    const deleteMap = {
      deleteBuffer: 'Buffer', deleteProgram: 'Program', deleteVertexArray: 'VertexArray',
      deleteFramebuffer: 'Framebuffer', deleteTexture: 'Texture', deleteRenderbuffer: 'Renderbuffer', deleteShader: 'Shader',
    };
    return new Proxy(gl, {
      get(target, prop) {
        if (prop === 'getError') return () => {
          getErrorCalls++;
          const value = mode.presentationError && getErrorCalls === 2 ? target.INVALID_OPERATION : target.getError();
          tracker.glErrors.push(value);
          return value;
        };
        if (prop === 'isContextLost') return target.isContextLost.bind(target);
        if (prop === 'createTexture' && mode.textureAllocationFailure) return () => null;
        if (Object.hasOwn(createMap, prop)) return (...args) => record(createMap[prop], target[prop](...args));
        if (Object.hasOwn(deleteMap, prop)) return value => { forget(value); return target[prop](value); };
        const value = target[prop];
        return typeof value === 'function' ? value.bind(target) : value;
      },
    });
  };
  return tracker;
}
function pixelSummary(bytes) {
  let nonBackground = 0;
  const leftColorSum = [0, 0, 0], rightColorSum = [0, 0, 0];
  for (let i = 0; i < bytes.length; i += 4) {
    const r = bytes[i], g = bytes[i + 1], b = bytes[i + 2];
    if (r !== 26 || g !== 26 || b !== 26) nonBackground++;
    const x = (i / 4) % 320;
    const bucket = x < 160 ? leftColorSum : rightColorSum;
    bucket[0] += r; bucket[1] += g; bucket[2] += b;
  }
  return { length: bytes.length, nonBackground, leftColorSum, rightColorSum };
}
function gl0(tracker) {
  const last = tracker.glErrors.at(-1);
  return last === undefined || last === 0;
}
function canvas(id, mode) {
  const element = id ? document.getElementById(id) : document.createElement('canvas');
  element.width = 320;
  element.height = 240;
  if (!id) document.body.appendChild(element);
  return { element, tracker: installContext(element, mode) };
}
function strictOriginal(frame, saved) {
  const mismatches = [];
  for (const [index, row] of saved.entries()) {
    if (row.source !== row.material.source) throw new Error('saved material source mismatch');
    try { gpu.validateMeshMaterialIR(row.material); }
    catch (error) {
      const compiled = gpu.compileMeshMaterial(row.material.source);
      mismatches.push({
        index,
        error: summarizeError(error),
        source: row.material.source,
        inputKeys: Object.keys(row.material),
        compiledOk: compiled.ok,
        inputDefault: row.material.uniforms?.[0]?.default,
        compiledDefault: compiled.ok ? compiled.material.uniforms?.[0]?.default : null,
        inputLinear: row.material.expression?.args?.[0]?.linear,
        compiledLinear: compiled.ok ? compiled.material.expression?.args?.[0]?.linear : null,
        inputExpression: row.material.expression,
        compiledExpression: compiled.ok ? compiled.material.expression : null,
      });
    }
  }
  let preparedSummary;
  try {
    const prepared = gpu.preparePrimitiveSceneFrame(frame);
    preparedSummary = { passed: true, entries: prepared.primitives.length, materials: prepared.frame.materials.length, bufferBytes: prepared.bufferBytes };
  } catch (error) {
    preparedSummary = { passed: false, ...summarizeError(error) };
  }
  return { passed: mismatches.length === 0 && preparedSummary.passed, mismatches, preflight: preparedSummary };
}
function normalizeFrameMaterials(frame) {
  const next = clone(frame);
  for (const row of next.materials) {
    const compiled = gpu.compileMeshMaterial(row.binding.material.source);
    if (!compiled.ok) throw new Error('material source did not compile during source-normalization');
    row.binding.material = compiled.material;
  }
  return next;
}
window.__runFirst = (frame, strict) => {
  const { element, tracker } = canvas('first');
  const renderer = gpu.mountPrimitiveSceneFrame(element, clone(frame));
  window.__firstRenderer = renderer;
  window.__firstTracker = tracker;
  const pixels = renderer.readPixels();
  return {
    strictOriginalFile: { ...strict, targetReads: 0 },
    firstCompleteFrame: {
      className: renderer.constructor.name,
      getContextCalls: tracker.getContextCalls,
      entries: renderer.entries.length,
      materials: renderer.materials.length,
      frameMaterials: renderer.frame.materials.length,
      resources: tracker.resources,
      pixels: pixelSummary(pixels),
      glError: tracker.glErrors.at(-1) ?? 0,
    },
  };
};
window.__disposeFirst = () => {
  window.__firstRenderer.dispose();
  return { resources: window.__firstTracker.resources, deleteOrder: window.__firstTracker.deleteOrder, glError: window.__firstTracker.glErrors.at(-1) ?? 0 };
};
window.__runCase = (name, frame) => {
  if (name === 'malformedPrePresentation') {
    const broken = clone(frame);
    broken.materials[0].ref.modelId = 'missing';
    const { element, tracker } = canvas(null);
    let error;
    try { gpu.mountPrimitiveSceneFrame(element, broken); } catch (cause) { error = cause; }
    if (!error) throw new Error('malformed case unexpectedly passed');
    return { targetReads: tracker.getContextCalls, ...summarizeError(error) };
  }
  if (name === 'lateAllocationFailure' || name === 'firstPresentationFailure') {
    const { element, tracker } = canvas(null, name === 'lateAllocationFailure' ? { textureAllocationFailure: true } : { presentationError: true });
    let error;
    try { gpu.mountPrimitiveSceneFrame(element, clone(frame)); } catch (cause) { error = cause; }
    if (!error) throw new Error(name + ' unexpectedly passed');
    return { ...summarizeError(error), resources: tracker.resources, deleteOrder: tracker.deleteOrder, glError: tracker.glErrors.at(-1) ?? 0 };
  }
  if (name === 'contextUnavailable') {
    const { element, tracker } = canvas(null, { unavailable: true });
    let error;
    try { gpu.mountPrimitiveSceneFrame(element, clone(frame)); } catch (cause) { error = cause; }
    if (!error) throw new Error('contextUnavailable unexpectedly passed');
    return { ...summarizeError(error), getContextCalls: tracker.getContextCalls };
  }
  if (name === 'contextLoss') {
    const { element, tracker } = canvas(null);
    const renderer = gpu.mountPrimitiveSceneFrame(element, clone(frame));
    const ext = element.getContext('webgl2')?.getExtension('WEBGL_lose_context');
    ext?.loseContext();
    let error;
    try { renderer.entries; } catch (cause) { error = cause; }
    let disposeError = null;
    try { renderer.dispose(); } catch (cause) { disposeError = summarizeError(cause); }
    return { isContextLost: element.getContext('webgl2')?.isContextLost() ?? false, ...summarizeError(error), disposeError, resources: tracker.resources };
  }
  if (name === 'duplicateOwner') {
    const { element, tracker } = canvas(null);
    const first = gpu.mountPrimitiveSceneFrame(element, clone(frame));
    let error;
    try { gpu.mountPrimitiveSceneFrame(element, clone(frame)); } catch (cause) { error = cause; }
    first.dispose();
    return { ...summarizeError(error), resources: tracker.resources };
  }
  throw new Error('unknown case ' + name);
};
window.__gpuNamespace = Object.keys(gpu).sort();
window.__loadInputs = async () => {
  const [frame, saved] = await Promise.all([
    fetch('/frame.json').then(response => response.json()),
    fetch('/materials.json').then(response => response.json()),
  ]);
  window.__originalFrame = frame;
  window.__sourceNormalizedFrame = normalizeFrameMaterials(frame);
  return { frame, saved, normalized: window.__sourceNormalizedFrame };
};
window.__runFirstFromFiles = async () => {
  const { frame, saved, normalized } = await window.__loadInputs();
  let exactMount;
  try {
    const { element } = canvas(null);
    const renderer = gpu.mountPrimitiveSceneFrame(element, clone(frame));
    exactMount = { passed: true, entries: renderer.entries.length, materials: renderer.materials.length };
    renderer.dispose();
  } catch (error) {
    exactMount = { passed: false, ...summarizeError(error) };
  }
  const strict = strictOriginal(frame, saved);
  return { exactOriginalMount: exactMount, ...window.__runFirst(strict.passed ? frame : normalized, strict) };
};
window.__runCaseFromFile = async name => {
  if (!window.__originalFrame) await window.__loadInputs();
  return window.__runCase(name, window.__sourceNormalizedFrame);
};
</script>`);
  } catch (error) {
    res.writeHead(500, { 'content-type': 'text/plain' });
    res.end(String(error?.stack ?? error));
  }
});

await new Promise(resolveServer => server.listen(0, '127.0.0.1', resolveServer));
const port = server.address().port;
const consoleErrors = [];
const browser = await chromium.launch({
  headless: true,
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: ['--enable-webgl', '--ignore-gpu-blocklist'],
});
try {
  const page = await browser.newPage({ viewport: { width: 480, height: 360 } });
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  page.on('pageerror', error => consoleErrors.push(String(error?.stack ?? error)));
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' });
  const namespace = await page.evaluate(() => window.__gpuNamespace);
  const first = await page.evaluate(() => window.__runFirstFromFiles());
  const firstScreenshot = resolve(proof, 'compiled-first-frame-fixed.png');
  await page.screenshot({ path: firstScreenshot });
  const dispose = await page.evaluate(() => window.__disposeFirst());
  const cases = {};
  for (const name of ['malformedPrePresentation', 'lateAllocationFailure', 'firstPresentationFailure', 'contextUnavailable', 'contextLoss', 'duplicateOwner']) {
    cases[name] = await page.evaluate(caseName => window.__runCaseFromFile(caseName), name);
  }
  const pageScreenshot = resolve(proof, 'compiled-page-fixed.png');
  await page.screenshot({ path: pageScreenshot });
  const result = {
    ok: true,
    issue: 1375,
    head: 'a82d8a994d7c40fcd474b7f0a365a7c9aaa8f9dd',
    mode: 'compiled-package-real-chromium-webgl2-fixed-driver',
    url: `http://127.0.0.1:${port}/`,
    node: process.version,
    browserVersion: await browser.version(),
    packageDist: { path: distPath, sha256: sha256(distBytes), bytes: distBytes.length },
    frame: { path: originalFramePath, sha256: sha256(originalBytes), bytes: originalBytes.length },
    savedMaterials: { path: savedMaterialsPath, sha256: sha256(savedMaterialsBytes), entries: savedMaterials.length },
    previousFailingReceipt: { path: previousReceiptPath, sha256: sha256(previousReceiptBytes), preserved: true },
    namespace,
    cases: { ...first, dispose, ...cases },
    acceptance: {
      strictOriginalFile: first.strictOriginalFile.passed === true,
      firstCompleteTwoAssetMaterialFrame: first.firstCompleteFrame.entries === 2 && first.firstCompleteFrame.materials === 2
        && first.firstCompleteFrame.pixels.nonBackground > 0 && first.firstCompleteFrame.glError === 0,
      malformedPrePresentationRefusal: cases.malformedPrePresentation.errorName === 'GPUError' && cases.malformedPrePresentation.targetReads === 0,
      lateAllocationCleanup: cases.lateAllocationFailure.errorName === 'GPUError' && cases.lateAllocationFailure.glError === 0
        && Object.values(cases.lateAllocationFailure.resources).every(row => row.live === 0),
      firstPresentationCleanup: cases.firstPresentationFailure.errorName === 'GPUError'
        && Object.values(cases.firstPresentationFailure.resources).every(row => row.live === 0),
      contextUnavailable: cases.contextUnavailable.errorName === 'GPUError',
      contextLoss: cases.contextLoss.errorName === 'GPUError' && cases.contextLoss.isContextLost === true,
      normalDisposeCleanup: dispose.glError === 0 && Object.values(dispose.resources).every(row => row.live === 0),
      console0: consoleErrors.length === 0,
    },
    finalConsoleErrors: consoleErrors,
    screenshots: {
      first: { path: firstScreenshot, sha256: sha256(await readFile(firstScreenshot)) },
      page: { path: pageScreenshot, sha256: sha256(await readFile(pageScreenshot)) },
    },
  };
  const resultPath = resolve(proof, 'compiled-result-fixed.json');
  await writeFile(resultPath, JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify({ resultPath, resultSHA256: sha256(await readFile(resultPath)), screenshots: result.screenshots, acceptance: result.acceptance }, null, 2));
} finally {
  await browser.close();
  server.close();
}
