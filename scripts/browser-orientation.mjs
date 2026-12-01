// Run against a Pages build with Chrome CDP enabled. Synthetic sensors and a test video stream.
import assert from 'node:assert/strict';

const base = process.env.TEST_URL || 'http://127.0.0.1:4181/transfiguracion/supermesh/';
const port = process.env.CDP_PORT || '9351';
const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const tab = tabs.find(candidate => candidate.type === 'page' && candidate.url.startsWith(base));
assert.ok(tab, `Open ${base} in Chrome with remote debugging on port ${port}`);
const socket = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }));
const pending = new Map();
const requests = [];
const errors = [];
let id = 0;

socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data);
  if (message.method === 'Network.requestWillBeSent') requests.push(message.params.request.url);
  if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text);
  if (!pending.has(message.id)) return;
  const { resolve, reject } = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) reject(new Error(message.error.message));
  else resolve(message.result);
});

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const next = ++id;
    pending.set(next, { resolve, reject });
    socket.send(JSON.stringify({ id: next, method, params }));
  });
}

async function evaluate(expression) {
  const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text);
  return result.value;
}

async function waitFor(expression, timeout = 8000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (await evaluate(expression)) return;
    await new Promise(resolve => setTimeout(resolve, 80));
  }
  throw new Error(`Timed out waiting for ${expression}`);
}

async function click(id) {
  const point = await evaluate(`(() => {
    const box = document.getElementById(${JSON.stringify(id)}).getBoundingClientRect();
    return {x:box.x+box.width/2,y:box.y+box.height/2};
  })()`);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', ...point, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...point, button: 'left', clickCount: 1 });
}

function installFixture() {
  const mode = new URLSearchParams(location.search).get('orientation-qa');
  const qa = window.orientationQA = { calls: [], warps: 0, firstDraw: 0, cameraStops: 0, listeners: 0, feed: 'none' };
  let clickTurn = false;
  document.addEventListener('click', () => { clickTurn = true; }, true);
  const record = name => {
    qa.calls.push({ name, gesture: navigator.userActivation.isActive, clickTurn });
    queueMicrotask(() => { clickTurn = false; });
  };

  let attempts = 0;
  const orientation = mode === 'unsupported' ? undefined : class {};
  if (orientation && mode !== 'automatic') {
    orientation.requestPermission = () => {
      record('orientation');
      attempts += 1;
      if (mode === 'secondary' && attempts === 1) {
        return Promise.reject(new DOMException('Requires a separate click', 'NotAllowedError'));
      }
      if (mode === 'denied') return Promise.resolve('denied');
      if (mode === 'error') return Promise.reject(new Error('Sensor error'));
      if (mode === 'pending' || mode === 'grant') return new Promise(resolve => { qa.finish = resolve; });
      return Promise.resolve('granted');
    };
  }
  Object.defineProperty(window, 'DeviceOrientationEvent', { configurable: true, value: orientation });

  const add = window.addEventListener.bind(window);
  const remove = window.removeEventListener.bind(window);
  window.addEventListener = (type, ...args) => {
    if (type === 'deviceorientation') qa.listeners += 1;
    return add(type, ...args);
  };
  window.removeEventListener = (type, ...args) => {
    if (type === 'deviceorientation') qa.listeners -= 1;
    return remove(type, ...args);
  };

  navigator.mediaDevices.getUserMedia = async constraints => {
    record('camera');
    if (constraints.audio !== false) throw new Error('Unexpected audio capture');
    if (mode === 'camera-denied') throw new DOMException('Camera denied', 'NotAllowedError');
    const canvas = document.createElement('canvas');
    canvas.width = 320;
    canvas.height = 240;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 320, 240);
    gradient.addColorStop(0, '#06346b');
    gradient.addColorStop(1, '#eeab71');
    const paint = () => {
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 320, 240);
      ctx.fillStyle = 'white';
      ctx.fillRect(45, 65, 88, 33);
    };
    const stream = canvas.captureStream(30);
    paint();
    const timer = setInterval(paint, 33);
    const [track] = stream.getVideoTracks();
    qa.track = track;
    const stop = track.stop.bind(track);
    track.stop = () => {
      clearInterval(timer);
      qa.cameraStops += 1;
      qa.stoppedAt = performance.now();
      stop();
    };
    return stream;
  };

  setInterval(() => {
    if (qa.feed === 'none') return;
    const frame = performance.now() / 45;
    const angles = qa.feed === 'invalid' ? { beta: null, gamma: 0 }
      : qa.feed === 'neutral' ? { beta: 0, gamma: 0 }
        : { beta: 32 * Math.sin(frame), gamma: 34 * Math.cos(frame * .8) };
    window.dispatchEvent(Object.assign(new Event('deviceorientation'), { alpha: 0, ...angles }));
  }, 16);

  const getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (...args) {
    const result = getContext.apply(this, args);
    if (this.id === 'output' && result && !qa.gl) {
      qa.gl = result;
      const draw = result.drawArrays.bind(result);
      result.drawArrays = (...args) => {
        qa.firstDraw ||= performance.now();
        return draw(...args);
      };
      const warp = result.drawArraysInstanced.bind(result);
      result.drawArraysInstanced = (...args) => {
        qa.warps += 1;
        qa.peak = Math.max(qa.peak || 0, args[3]);
        qa.lastWarp = performance.now();
        return warp(...args);
      };
    }
    return result;
  };

  const exportPng = HTMLCanvasElement.prototype.toBlob;
  HTMLCanvasElement.prototype.toBlob = function (callback, ...args) {
    if (this.id !== 'output') return exportPng.call(this, callback, ...args);
    const visible = new Image();
    visible.src = this.toDataURL();
    return exportPng.call(this, async blob => {
      callback(blob);
      const [saved] = await Promise.all([createImageBitmap(blob), visible.decode()]);
      const copy = document.createElement('canvas');
      copy.width = visible.width;
      copy.height = visible.height;
      const ctx = copy.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(visible, 0, 0);
      const expected = ctx.getImageData(0, 0, copy.width, copy.height).data;
      ctx.clearRect(0, 0, copy.width, copy.height);
      ctx.drawImage(saved, 0, 0);
      const actual = ctx.getImageData(0, 0, copy.width, copy.height).data;
      qa.saved = saved.width === copy.width && saved.height === copy.height
        && actual.every((channel, index) => channel === expected[index]);
      saved.close();
    }, ...args);
  };
}

const ready = "document.querySelector('#cameraControls').hidden === false && orientationQA.firstDraw > 0";
const viewport = (width, height, landscape) => send('Emulation.setDeviceMetricsOverride', {
  width, height, screenWidth: width, screenHeight: height, deviceScaleFactor: 1, mobile: true,
  screenOrientation: { angle: landscape ? 90 : 0, type: landscape ? 'landscapePrimary' : 'portraitPrimary' },
});

async function begin(mode) {
  const url = new URL(base);
  url.searchParams.set('orientation-qa', mode);
  url.searchParams.set('seed', 'orientation-browser-test');
  url.searchParams.set('run', String(id));
  await send('Page.navigate', { url: url.href });
  await waitFor(`location.href === ${JSON.stringify(url.href)} && Boolean(window.orientationQA) && !document.querySelector('#cameraAction')?.hidden`);
  await click('cameraAction');
}

async function skip() {
  await click('skipButton');
  await waitFor("orientationQA.listeners === 0 && !document.querySelector('#postShell').hidden");
}

try {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Network.enable');
  await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  const { identifier } = await send('Page.addScriptToEvaluateOnNewDocument', { source: `(${installFixture})()` });
  try {
    await viewport(390, 844, false);
    await begin('grant');
    await waitFor("!document.querySelector('#motionSkip').hidden");
    assert.deepEqual(await evaluate('orientationQA.calls'), [
      { name: 'orientation', gesture: true, clickTurn: true },
      { name: 'camera', gesture: true, clickTurn: true },
    ]);
    assert.equal(await evaluate('orientationQA.firstDraw'), 0);
    await evaluate("orientationQA.finish('granted'); orientationQA.feed = 'invalid'");
    await waitFor(ready);
    assert.equal(await evaluate('orientationQA.warps'), 0);
    await evaluate("orientationQA.feed = 'neutral'");
    await waitFor('orientationQA.warps > 0');
    await evaluate("orientationQA.feed = 'motion'");
    await waitFor('orientationQA.peak > 72');
    await click('saveButton');
    await waitFor('orientationQA.saved !== undefined');
    assert.equal(await evaluate('orientationQA.saved'), true);

    await viewport(844, 390, true);
    await waitFor("screen.orientation.angle === 90 && document.querySelector('#output').width === 844");
    assert.equal(await evaluate('orientationQA.listeners'), 1);
    await evaluate("orientationQA.feed = 'none'");
    await waitFor('performance.now() - orientationQA.lastWarp > 220');
    const stale = await evaluate('orientationQA.warps');
    await evaluate("orientationQA.feed = 'neutral'");
    await waitFor(`orientationQA.warps > ${stale}`);
    await waitFor('orientationQA.track.readyState === "ended"', 24_000);
    const cut = await evaluate('orientationQA.stoppedAt - orientationQA.firstDraw');
    assert.ok(cut > 21_700 && cut < 22_350, `Camera stopped at ${cut} ms`);
    assert.equal(await evaluate('orientationQA.listeners'), 0);
    assert.ok(await evaluate('orientationQA.lastWarp < orientationQA.stoppedAt'));
    const count = await evaluate('orientationQA.warps');
    await waitFor("!document.querySelector('#postShell').hidden");
    const quest = await evaluate('performance.now() - orientationQA.firstDraw');
    assert.ok(quest >= 23_750 && quest < 24_650, `Quest at ${quest} ms`);
    assert.equal(await evaluate('orientationQA.warps'), count);
    assert.ok(await evaluate("document.querySelector('#capturedBackground').style.backgroundImage.includes(document.querySelector('#output').toDataURL())"));
    console.log(`Mobile flow: direct cut +${Math.round(cut)} ms, Quest +${Math.round(quest)} ms, rotation, stale recovery and exact live PNG passed.`);

    await begin('secondary');
    await waitFor("!document.querySelector('#motionAction').hidden");
    assert.equal(await evaluate('orientationQA.firstDraw'), 0);
    await click('motionAction');
    await waitFor(ready);
    assert.deepEqual(await evaluate('orientationQA.calls.map(call => [call.name, call.gesture])'), [
      ['orientation', true], ['camera', true], ['orientation', true],
    ]);
    await evaluate("orientationQA.feed = 'neutral'");
    await waitFor('orientationQA.warps > 0');
    await skip();

    await begin('pending');
    await waitFor("!document.querySelector('#motionSkip').hidden");
    await click('motionSkip');
    await waitFor(ready);
    await evaluate("orientationQA.finish('granted'); orientationQA.feed = 'motion'");
    assert.equal(await evaluate('orientationQA.listeners'), 0);
    await skip();

    for (const mode of ['denied', 'error', 'unsupported', 'automatic']) {
      await begin(mode);
      await waitFor(ready);
      assert.equal(await evaluate('orientationQA.warps'), 0);
      assert.equal(await evaluate('orientationQA.listeners'), mode === 'automatic' ? 1 : 0);
      await skip();
    }

    await begin('camera-denied');
    await waitFor("document.querySelector('#cameraAction').textContent === 'Reintentar'");
    assert.equal(await evaluate('orientationQA.firstDraw'), 0);
    assert.equal(await evaluate('orientationQA.listeners'), 0);
    const trackerRequests = requests.filter(url => /\/(?:model-[^/]+\.js|vision_wasm|face_landmarker)/.test(url));
    assert.deepEqual(trackerRequests, []);
    assert.deepEqual(errors, []);
    console.log('Mobile permissions and fallback: grant, denial, error, secondary activation, late grant, automatic and unsupported passed. Zero MediaPipe requests.');
  } finally {
    await send('Page.removeScriptToEvaluateOnNewDocument', { identifier });
  }
} finally {
  socket.close();
}
