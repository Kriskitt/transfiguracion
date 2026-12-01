import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { SupermeshEngine } from '../src/supermesh/engine.js';
import { HeadTracking } from '../src/supermesh/tracking.js';

test('neutral, reversals, live echoes and recovery match Study 009 draw rectangles', () => {
  // Recorded from the original Canvas 2D drawImage calls at 1280 × 720.
  const expected = new Map([
    [24, [72, 'bcc3ad622ea83cf8ba30318a93fd765a275ae027d4030f11013bf4e983bc7e8c']],
    [58, [75, '40e68923c49ae7a2573a32e5c9cf4d3a4cab071450a8e9a8619bc0fb5fbfb06d']],
    [80, [75, '2152a09ec6674d9dd597c1270da27e03f03a5c3983b1df398cf4e8d008fdc2a8']],
    [105, [75, '0d70e8cf6e5f2bbc5506ae011c2ccca9ee2e13d100f4c1d9dceb68eb3185c7e7']],
    [180, [75, '061ca7df3e4c7d6ddcfc91a55d7adcc866e01ba7d039ecee2cfe8d15dddaee78']],
    [240, [72, '9fedf7f70acca0caa5b4b5bebf074832db39e25d7c39d0a790784248f7be55d0']],
  ]);
  const mesh = new SupermeshEngine(0);
  for (let frame = 1; frame <= 240; frame += 1) {
    const moving = frame >= 25 && frame < 95;
    mesh.update(frame * 16, {
      x: moving ? Math.sin(frame * .8) * .95 : 0,
      y: moving ? Math.cos(frame * .42) * .75 : 0,
      z: moving ? 87 : 73,
    });
    const patches = mesh.drawPatches();
    if (!expected.has(frame)) continue;
    const rectangles = patches.map(({ sx, sy, sw, sh, x, y, w, h }) =>
      [sx, sy, sw, sh, x, y, w, h].map(value => Number(value.toFixed(6))));
    const signature = createHash('sha256').update(JSON.stringify(rectangles)).digest('hex');
    assert.deepEqual([patches.length, signature], expected.get(frame), `frame ${frame}`);
  }
});

test('tracking calibrates, ignores duplicate frames and applies the Study 009 loss timeout', async () => {
  const face = (x, y, width) => {
    const points = [];
    points[234] = { x: x - width / 2, y };
    points[454] = { x: x + width / 2, y };
    points[10] = { x, y: y - .15 };
    points[152] = { x, y: y + .15 };
    return points;
  };
  const landmarks = [face(.5, .5, .2), face(.455, .53, .3)];
  const video = { videoWidth: 640, videoHeight: 480, readyState: 2, currentTime: 1 };
  const tracking = new HeadTracking(video, async () => ({
    detectForVideo: () => ({ faceLandmarks: landmarks.length ? [landmarks.shift()] : [] }),
    close() {},
  }));
  await tracking.start();
  assert.deepEqual(tracking.sample(50), { x: 0, y: 0, z: 73 });
  assert.deepEqual(tracking.sample(100), { x: 0, y: 0, z: 73 });
  video.currentTime = 2;
  const moved = tracking.sample(150);
  assert.ok(Math.abs(moved.x - .26) < 1e-10);
  assert.ok(Math.abs(moved.y - .1466666667) < 1e-9);
  assert.equal(moved.z, 78);
  video.currentTime = 3;
  assert.deepEqual(tracking.sample(450), moved);
  video.currentTime = 4;
  assert.deepEqual(tracking.sample(501), { x: 0, y: 0, z: 78 });
});

test('a stopped run ignores and closes late initialization', async () => {
  let resolveModel;
  let closed = false;
  const tracking = new HeadTracking({}, () => new Promise(resolve => { resolveModel = resolve; }));
  const starting = tracking.start();
  tracking.stop();
  resolveModel({ close() { closed = true; } });
  await starting;
  assert.equal(closed, true);
  assert.equal(tracking.sample(1000), null);
});

test('inference failure disables tracking and leaves the borrowed video alone', async () => {
  const stream = {};
  const video = { readyState: 2, currentTime: 1, srcObject: stream };
  const tracking = new HeadTracking(video, async () => ({
    detectForVideo() { throw new Error('unavailable'); },
    close() {},
  }));
  await tracking.start();
  assert.equal(tracking.sample(100), null);
  assert.equal(video.srcObject, stream);
});
