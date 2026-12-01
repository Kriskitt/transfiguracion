import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const cdpPort = process.env.CDP_PORT || 9338;
const preview = process.env.TEST_URL || 'http://127.0.0.1:5175/';
const tabs = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
const tab = tabs.find(entry => entry.type === 'page' && entry.url.startsWith(preview));
assert.ok(tab, `Open ${preview} in Chrome with remote debugging on port ${cdpPort}.`);
const socket = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true });
  socket.addEventListener('error', reject, { once: true });
});
const pending = new Map();
const exceptions = [];
const requests = [];
let nextId = 0;
socket.addEventListener('message', event => {
  const message = JSON.parse(event.data);
  if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails);
  if (message.method === 'Network.requestWillBeSent') requests.push(message.params.request.url);
  const waiter = pending.get(message.id);
  if (!waiter) return;
  pending.delete(message.id);
  if (message.error) waiter.reject(new Error(message.error.message));
  else waiter.resolve(message.result);
});

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const response = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (response.exceptionDetails) throw new Error(response.exceptionDetails.exception?.description);
  return response.result.value;
}

async function testRenderer() {
  const result = await evaluate(`(async () => {
    const [{ WebGLRenderer }, { renderFinalFrame }] = await Promise.all([
      import('/src/renderer.js'), import('/src/final-frame.js'),
    ]);
    const canvas = document.createElement('canvas');
    const renderer = new WebGLRenderer(canvas);
    const source = document.createElement('canvas');
    source.width = source.height = 16;
    const ctx = source.getContext('2d');
    ['red', 'lime', 'blue', 'yellow'].forEach((color, index) => {
      ctx.fillStyle = color;
      ctx.fillRect(index % 2 * 8, Math.floor(index / 2) * 8, 8, 8);
    });
    const sourceRect = { x: 0, y: 0, width: 1, height: 1 };
    const swapped = [0, 640].map(x => ({ sx: 640 - x, sy: 0, sw: 640, sh: 720, x, y: 0, w: 640, h: 720 }));
    const pixel = (x, y) => {
      const { gl } = renderer;
      const bytes = new Uint8Array(4);
      gl.readPixels(x, canvas.height - 1 - y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
      return Array.from(bytes);
    };
    const frames = [];
    for (const [width, height] of [[128, 72], [96, 96]]) {
      canvas.width = width;
      canvas.height = height;
      const cells = [{ dest: { x: 0, y: 0, width, height }, source: sourceRect, blurPx: 0 }];
      renderer.render(source, cells);
      const original = canvas.toDataURL();
      renderFinalFrame(renderer, cells, .92);
      const baselineFinal = canvas.toDataURL();
      renderer.render(source, cells, {}, swapped);
      const warped = canvas.toDataURL() !== original;
      const topLeft = pixel(10, 10);
      const bottomRight = pixel(width - 11, height - 11);
      renderFinalFrame(renderer, cells, .92);
      frames.push({
        warped, topLeft, bottomRight,
        finalMatches: canvas.toDataURL() === baselineFinal,
        glError: renderer.gl.getError(),
      });
    }
    canvas.width = 144;
    canvas.height = 100;
    const cells = [{
      dest: { x: 0, y: 0, width: canvas.width, height: canvas.height },
      source: sourceRect, blurPx: 0,
    }];
    renderer.render(source, cells);
    const baseline = canvas.toDataURL();
    // Simulate a failed storage allocation during resize while regular camera upload still works.
    const upload = renderer.gl.texImage2D.bind(renderer.gl);
    renderer.gl.texImage2D = (...args) => {
      if (args.length !== 9 || args[8] !== null) upload(...args);
    };
    renderer.gl.texStorage2D = () => {};
    renderer.render(source, cells, {}, swapped);
    const fellBack = canvas.toDataURL() === baseline;
    renderer.dispose();
    return { frames, fellBack };
  })()`);
  for (const frame of result.frames) {
    assert.deepEqual(frame, {
      warped: true,
      topLeft: [0, 255, 0, 255],
      bottomRight: [0, 0, 255, 255],
      finalMatches: true,
      glError: 0,
    });
  }
  assert.equal(result.fellBack, true);
  console.log('Browser WebGL2: patch sampling, orientation, resize, fallback, and exact final-frame parity passed.');
}

async function waitFor(expression, timeout = 10_000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (await evaluate(expression)) return;
    await new Promise(resolve => setTimeout(resolve, 120));
  }
  throw new Error(`Timed out waiting for ${expression}`);
}

function installCameraFixture(portraitUrl) {
  const portrait = new Image();
  portrait.src = portraitUrl;
  const qa = window.supermeshQA = { streams: 0, warps: 0, maxPatches: 0, moving: false };
  navigator.mediaDevices.getUserMedia = async constraints => {
    if (constraints.audio !== false) throw new Error('Unexpected audio capture');
    await portrait.decode();
    const source = document.createElement('canvas');
    source.width = 640;
    source.height = 480;
    const ctx = source.getContext('2d');
    const stream = source.captureStream(30);
    const [track] = stream.getVideoTracks();
    const startedAt = performance.now();
    const paint = () => {
      const t = (performance.now() - startedAt) / 1000;
      ctx.fillStyle = '#d2ded5';
      ctx.fillRect(0, 0, 640, 480);
      const x = qa.moving ? Math.sin(t * 6) * 115 : 0;
      const y = qa.moving ? Math.sin(t * 4) * 28 : 0;
      ctx.drawImage(portrait, 148 + x, 24 + y, 344, 430);
    };
    const timer = setInterval(paint, 32);
    paint();
    qa.moving = false;
    qa.firstDraw = 0;
    qa.firstWarp = 0;
    qa.lastWarp = 0;
    qa.stoppedAt = 0;
    qa.track = track;
    qa.streams += 1;
    const stop = track.stop.bind(track);
    track.stop = () => {
      qa.stoppedAt = performance.now();
      clearInterval(timer);
      stop();
    };
    return stream;
  };

  const getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function getQAContext(...args) {
    const gl = getContext.apply(this, args);
    if (this.id === 'output' && gl && !qa.gl) {
      qa.gl = gl;
      const draw = gl.drawArrays.bind(gl);
      gl.drawArrays = (...args) => {
        qa.firstDraw ||= performance.now();
        draw(...args);
      };
      const warp = gl.drawArraysInstanced.bind(gl);
      gl.drawArraysInstanced = (...args) => {
        qa.warps += 1;
        qa.maxPatches = Math.max(qa.maxPatches, args[3]);
        qa.lastWarp = performance.now();
        qa.firstWarp ||= qa.lastWarp;
        warp(...args);
      };
    }
    return gl;
  };

  const toBlob = HTMLCanvasElement.prototype.toBlob;
  HTMLCanvasElement.prototype.toBlob = function captureQA(callback, ...args) {
    if (this.id !== 'output') return toBlob.call(this, callback, ...args);
    const visible = new Image();
    visible.src = this.toDataURL('image/png');
    return toBlob.call(this, async blob => {
      callback(blob);
      if (!blob) {
        qa.savedMatches = false;
        return;
      }
      const [saved] = await Promise.all([createImageBitmap(blob), visible.decode()]);
      const copy = document.createElement('canvas');
      const width = copy.width = visible.width;
      const height = copy.height = visible.height;
      const ctx = copy.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(visible, 0, 0);
      const expected = ctx.getImageData(0, 0, width, height).data;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(saved, 0, 0);
      const actual = ctx.getImageData(0, 0, width, height).data;
      qa.savedMatches = saved.width === width && saved.height === height
        && actual.every((channel, index) => channel === expected[index]);
      saved.close();
    }, ...args);
  };
}

async function testCameraFlow(portraitPath) {
  const portrait = await readFile(portraitPath);
  const fixtureUrl = `data:image/jpeg;base64,${portrait.toString('base64')}`;
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Network.enable');
  const { identifier } = await send('Page.addScriptToEvaluateOnNewDocument', {
    source: `(${installCameraFixture})(${JSON.stringify(fixtureUrl)})`,
  });
  const viewport = (width, height) => send('Emulation.setDeviceMetricsOverride', {
    width, height, deviceScaleFactor: 1, mobile: false,
  });
  const url = new URL(preview);
  url.searchParams.set('seed', 'supermesh-qa');
  const start = async (navigate = false) => {
    if (navigate) await send('Page.navigate', { url: url.href });
    await waitFor("document.querySelector('#cameraAction')?.getClientRects().length > 0");
    await evaluate("document.querySelector('#cameraAction').click()");
    await waitFor("document.querySelector('#cameraControls')?.hidden === false && supermeshQA.firstDraw > 0");
  };

  try {
    await viewport(960, 540);
    await start(true);
    await waitFor('supermeshQA.warps > 0');
    await evaluate('supermeshQA.moving = true');
    await viewport(1024, 640);
    await waitFor("document.querySelector('#output').height === 640");
    await evaluate("document.querySelector('#saveButton').click()");
    await waitFor('supermeshQA.savedMatches !== undefined');
    assert.equal(await evaluate('supermeshQA.savedMatches'), true, 'The live PNG matches the visible pixels');
    await waitFor('supermeshQA.stoppedAt > 0', 25_000);
    const stats = await evaluate(`(() => {
      const qa = supermeshQA;
      return {
        warmup: qa.firstWarp - qa.firstDraw, lastWarp: qa.lastWarp - qa.firstDraw,
        duration: qa.stoppedAt - qa.firstDraw, streams: qa.streams,
        track: qa.track.readyState, maxPatches: qa.maxPatches, warps: qa.warps,
        glError: qa.gl.getError(),
      };
    })()`);
    assert.equal(stats.streams, 1);
    assert.equal(stats.track, 'ended');
    assert.equal(stats.glError, 0);
    assert.ok(stats.lastWarp > 21_600, `Last live warp: ${stats.lastWarp} ms`);
    assert.ok(stats.duration > 21_850 && stats.duration < 22_350, `Camera stop: ${stats.duration} ms`);
    await waitFor("document.querySelector('#postShell').hidden === false");
    assert.equal(await evaluate("supermeshQA.warps"), stats.warps);
    assert.ok(await evaluate("document.querySelector('#capturedBackground').style.backgroundImage.includes(document.querySelector('#output').toDataURL())"));

    await evaluate("document.querySelector('#backButton').click()");
    await waitFor("document.querySelector('#cameraControls')?.hidden === false || document.querySelector('#cameraAction')?.getClientRects().length > 0");
    if (await evaluate("document.querySelector('#cameraControls').hidden")) await start();
    await waitFor('supermeshQA.streams === 2 && supermeshQA.firstWarp > 0');
    await evaluate("document.querySelector('#skipButton').click()");
    await waitFor("document.querySelector('#postShell').hidden === false && supermeshQA.track.readyState === 'ended'");

    assert.ok(requests.some(request => /vision_wasm.*\.wasm/.test(request)), 'WASM was requested');
    assert.ok(requests.some(request => /face_landmarker.*\.task/.test(request)), 'model was requested');
    assert.ok(requests.filter(request => /^https?:/.test(request)).every(request => new URL(request).origin === url.origin));
    assert.deepEqual(exceptions, []);
    console.log(`Browser camera flow: first warp +${Math.round(stats.warmup)} ms, camera stop +${Math.round(stats.duration)} ms, ${stats.warps} warped frames (up to ${stats.maxPatches} patches). Visible PNG, Quest, repeat and live skip passed.`);

    await send('Network.setCacheDisabled', { cacheDisabled: true });
    await send('Network.setBlockedURLs', { urls: ['*.task*'] });
    await start(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    assert.equal(await evaluate('supermeshQA.warps'), 0);
    assert.equal(await evaluate("document.querySelector('#camera').srcObject.active"), true);
    await evaluate("document.querySelector('#skipButton').click()");
    await waitFor("document.querySelector('#postShell').hidden === false && supermeshQA.track.readyState === 'ended'");
    assert.deepEqual(exceptions, []);
    console.log('Browser tracking fallback: blocked model left CameraCapture, skip and track release working.');
  } finally {
    await send('Network.setBlockedURLs', { urls: [] });
    await send('Network.setCacheDisabled', { cacheDisabled: false });
    await send('Page.removeScriptToEvaluateOnNewDocument', { identifier });
    await send('Emulation.clearDeviceMetricsOverride');
  }
}

try {
  if (!process.env.FLOW_ONLY) await testRenderer();
  if (process.env.FACE_FIXTURE) await testCameraFlow(process.env.FACE_FIXTURE);
} finally {
  socket.close();
}
