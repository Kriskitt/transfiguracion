import assert from 'node:assert/strict';
import test from 'node:test';
import {
  OrientationPermission, OrientationTracking, isPhoneViewport, orientationQuaternion,
} from '../src/supermesh/orientation.js';
import { SupermeshEngine } from '../src/supermesh/engine.js';

const near = (value, expected, delta = 1e-8) => assert.ok(Math.abs(value - expected) <= delta, `${value} ≠ ${expected}`);

function makeDevice(angle = 0) {
  let time = 0;
  const device = Object.assign(new EventTarget(), {
    isSecureContext: true, DeviceOrientationEvent: class {},
    performance: { now: () => time },
    screen: { orientation: { angle } },
  });
  const tracker = new OrientationTracking(device);
  const send = (at, alpha, beta, gamma) => {
    time = at;
    device.dispatchEvent(Object.assign(new Event('deviceorientation'), { alpha, beta, gamma }));
    return tracker.sample(at);
  };
  return { device, tracker, send };
}

test('phone selection uses a coarse pointer and a 440px short edge in either orientation', () => {
  function selection(viewport, screen, coarse = true) {
    return isPhoneViewport({
      innerWidth: viewport[0], innerHeight: viewport[1],
      screen: { width: screen[0], height: screen[1] },
      matchMedia: query => ({ matches: coarse && query === '(any-pointer: coarse)' }),
    });
  }
  assert.equal(selection([440, 800], [440, 900]), true);
  assert.equal(selection([800, 420], [900, 440]), true);
  assert.equal(selection([441, 800], [441, 900]), false);
  assert.equal(selection([400, 800], [820, 1180]), false);
  assert.equal(selection([390, 780], [390, 844], false), false);
  assert.equal(selection([390, 780], [undefined, undefined]), true);
});

test('device quaternion uses intrinsic Z–X–Y rotation and stays normalized', () => {
  const q = orientationQuaternion(90, 90, 0);
  q.forEach(value => near(value, .5));
  near(Math.hypot(...orientationQuaternion(354, -57, 23)), 1);
});

test('first valid sample calibrates, and opposite and combined tilts map to both axes', () => {
  const { tracker, send } = makeDevice();
  tracker.start();
  assert.equal(send(0, 0, null, 10), null);
  assert.deepEqual(send(16, 0, 0, 0), { x: 0, y: 0, z: 73 });
  assert.deepEqual(send(32, 0, .04, -.04), { x: 0, y: 0, z: 73 });
  let a, b;
  for (let i = 0; i < 10; i++) a = send(48 + i * 16, 0, 26, -23);
  for (let i = 0; i < 10; i++) b = send(208 + i * 16, 0, -26, 23);
  assert.ok(a.x > .4 && a.y > .6 && b.x < -.4 && b.y < -.6);
  assert.equal(a.z, 73);
  let full;
  for (let i = 0; i < 10; i++) full = send(368 + i * 16, 0, 0, -35.1);
  near(full.x, 1);
  near(full.y, 0);
  let middle;
  for (let i = 0; i < 10; i++) middle = send(528 + i * 16, 0, 0, -17.54);
  near(middle.x, Math.pow(.5, .8), 1e-6);
});

test('heading wrap and recovery avoid jumps and landscape follows screen-relative axes', () => {
  const { device, tracker, send } = makeDevice();
  tracker.start();
  assert.deepEqual(send(0, 359, 0, 0), { x: 0, y: 0, z: 73 });
  const wrapped = send(16, 1, 20, 0);
  assert.ok(wrapped.y > .35 && Math.abs(wrapped.x) < .05);
  const held = send(32, null, 20, 0);
  const resumed = send(48, 222, 20, 0);
  assert.ok(Math.abs(held.x - resumed.x) < .02 && Math.abs(held.y - resumed.y) < .04);

  device.screen.orientation.angle = 90;
  assert.equal(tracker.sample(64), null);
  assert.deepEqual(send(80, 0, 0, 0), { x: 0, y: 0, z: 73 });
  const landscape = send(96, 0, 25, 0);
  assert.ok(landscape.x > .5);
  near(landscape.y, 0);
});

test('invalid readings do not refresh the input and stale, stopped, or restarted runs recalibrate', () => {
  const { tracker, send } = makeDevice();
  tracker.start();
  assert.equal(tracker.sample(1), null);
  assert.deepEqual(send(10, null, 12, 14), { x: 0, y: 0, z: 73 });
  const moved = send(20, null, 30, 15);
  assert.ok(moved.y > .2);
  assert.deepEqual(send(50, null, undefined, 0), moved);
  assert.equal(tracker.sample(4000), null);
  assert.deepEqual(send(4016, 26, -5, -15), { x: 0, y: 0, z: 73 });
  tracker.stop();
  assert.equal(send(4032, 26, 9, -15), null);
  tracker.start();
  assert.deepEqual(send(4048, 26, 9, -15), { x: 0, y: 0, z: 73 });
});

test('orientation reversals create live echoes and neutral input recovers in the unchanged mesh', () => {
  const { tracker, send } = makeDevice();
  tracker.start();
  const mesh = new SupermeshEngine(0);
  let peak = 0;
  let patches;
  for (let frame = 1; frame <= 560; frame++) {
    const at = frame * 16;
    const motion = frame > 1 && frame < 150;
    mesh.update(at, send(at, 0, motion ? 32 * Math.sin(frame * .45) : 0, motion ? 33 * Math.cos(frame * .52) : 0));
    patches = mesh.drawPatches();
    peak = Math.max(peak, patches.length);
  }
  assert.ok(peak > 72);
  assert.equal(patches.length, 72);
  for (const patch of patches) {
    near(patch.x, patch.sx, .01);
    near(patch.y, patch.sy, .01);
  }
});

test('permission starts synchronously, deduplicates pending requests and remembers grant and denial', async () => {
  let calls = 0;
  let finish;
  const source = { isSecureContext: true, DeviceOrientationEvent: {
    requestPermission: () => { calls++; return new Promise(resolve => { finish = resolve; }); },
  } };
  const permission = new OrientationPermission(source);
  const request = permission.request();
  assert.equal(calls, 1);
  assert.equal(permission.request(), request);
  finish('granted');
  await request;
  assert.equal(permission.available, true);
  await permission.request();
  assert.equal(calls, 1);

  source.DeviceOrientationEvent.requestPermission = () => { calls++; return 'denied'; };
  const denied = new OrientationPermission(source);
  await denied.request();
  assert.equal(denied.available, false);
  assert.equal(denied.needsGesture, false);
  await denied.request(true);
  assert.equal(calls, 2);
});

test('a missing trusted activation offers one secondary gesture; unrelated rejection bypasses motion', async () => {
  let calls = 0;
  const source = { isSecureContext: true, DeviceOrientationEvent: {
    requestPermission: () => {
      calls++;
      if (calls === 1) throw new DOMException('Activation required', 'NotAllowedError');
      return 'granted';
    },
  } };
  const permission = new OrientationPermission(source);
  await permission.request();
  assert.equal(permission.needsGesture, true);
  await permission.request();
  assert.equal(calls, 1);
  await permission.request(true);
  assert.equal(permission.available, true);

  const skipped = new OrientationPermission(source);
  skipped.skip();
  await skipped.request(true);
  assert.equal(skipped.needsGesture, false);
  assert.equal(calls, 2);

  source.DeviceOrientationEvent.requestPermission = () => Promise.reject(new Error('Sensor failure'));
  const failed = new OrientationPermission(source);
  await failed.request();
  assert.equal(failed.needsGesture, false);
  assert.equal(failed.available, false);
  assert.equal(new OrientationPermission({ ...source, isSecureContext: false }).available, false);
  assert.equal(new OrientationPermission({ isSecureContext: true }).available, false);
  assert.equal(new OrientationPermission({ isSecureContext: true, DeviceOrientationEvent: class {} }).available, true);
});

test('dismissing a pending permission prevents a late grant from reactivating motion or prompting again', async () => {
  let grant;
  let calls = 0;
  const permission = new OrientationPermission({ isSecureContext: true, DeviceOrientationEvent: {
    requestPermission: () => {
      calls++;
      return new Promise(resolve => { grant = resolve; });
    },
  } });
  const pending = permission.request();
  permission.skip();
  assert.equal(permission.available, false);
  assert.equal(permission.waiting, null);
  grant('granted');
  await pending;
  await permission.request(true);
  assert.equal(permission.available, false);
  assert.equal(calls, 1);
});
