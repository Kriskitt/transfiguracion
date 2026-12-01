import { NEUTRAL_MOTION } from './engine.js';

const PHONE_EDGE = 440;
const DEAD_ZONE = .08;
const FULL_TILT = 35;
const RESPONSE_EXPONENT = .8;
const SMOOTHING = .85;
const STALE_AFTER_MS = 1500;
const RADIANS = Math.PI / 180;

function shortEdge(width, height) {
  return Math.min(...[width, height].filter(value => Number.isFinite(value) && value > 0));
}

export function isPhoneViewport(view) {
  const viewport = shortEdge(view.innerWidth, view.innerHeight);
  const screen = shortEdge(view.screen?.width, view.screen?.height);
  return view.matchMedia('(any-pointer: coarse)').matches
    && viewport <= PHONE_EDGE && (!Number.isFinite(screen) || screen <= PHONE_EDGE);
}

export class OrientationPermission {
  constructor(view) {
    this.api = view.isSecureContext ? view.DeviceOrientationEvent : null;
    this.status = !this.api ? 'unavailable'
      : typeof this.api.requestPermission === 'function' ? 'prompt' : 'automatic';
    this.pending = null;
  }

  get available() {
    return this.status === 'automatic' || this.status === 'granted';
  }

  get needsGesture() {
    return this.status === 'prompt' || this.status === 'gesture';
  }

  get waiting() {
    return this.status === 'requesting' ? this.pending : null;
  }

  request(secondary = false) {
    if (this.waiting) return this.waiting;
    if (this.status !== 'prompt' && !(secondary && this.status === 'gesture')) return this.status;
    this.status = 'requesting';
    let request;
    try {
      // Start the native request synchronously inside the button's click handler.
      request = this.api.requestPermission();
    } catch (error) {
      request = Promise.reject(error);
    }
    const finish = status => {
      if (this.status === 'requesting') this.status = status;
      this.pending = null;
      return this.status;
    };
    this.pending = Promise.resolve(request).then(
      result => finish(result === 'granted' ? 'granted' : 'denied'),
      error => finish(!secondary && ['NotAllowedError', 'InvalidStateError'].includes(error?.name)
        ? 'gesture' : 'unavailable'),
    );
    return this.pending;
  }

  skip() {
    if (this.needsGesture || this.waiting) this.status = 'unavailable';
  }
}

export function orientationQuaternion(alpha, beta, gamma) {
  // DeviceOrientation reports intrinsic Z–X′–Y″ rotations.
  const angles = [alpha, beta, gamma].map(value => value * RADIANS / 2);
  const [cz, cx, cy] = angles.map(Math.cos);
  const [sz, sx, sy] = angles.map(Math.sin);
  return [
    cz * cx * cy - sz * sx * sy,
    cz * sx * cy - sz * cx * sy,
    cz * cx * sy + sz * sx * cy,
    sz * cx * cy + cz * sx * sy,
  ];
}

function blendQuaternion(previous, sample) {
  const dot = previous.reduce((sum, value, index) => sum + value * sample[index], 0);
  // The two signs encode the same pose. Align before interpolating over heading wrap.
  const sign = dot < 0 ? -1 : 1;
  const blended = previous.map((value, index) => value + SMOOTHING * (sign * sample[index] - value));
  const norm = Math.hypot(...blended);
  return blended.map(value => value / norm);
}

function tiltInput(sine) {
  const degrees = Math.asin(Math.max(-1, Math.min(1, sine))) / RADIANS;
  const value = Math.min(1, (Math.abs(degrees) - DEAD_ZONE) / (FULL_TILT - DEAD_ZONE));
  return value <= 0 ? 0 : Math.sign(degrees) * value ** RESPONSE_EXPONENT;
}

function projectMotion(rest, pose, screenAngle) {
  const [rw, rx, ry, rz] = rest;
  const [w, x, y, z] = pose;
  // Scalar, X and Y of conjugate(rest) × pose in the neutral device frame.
  const relativeW = rw * w + rx * x + ry * y + rz * z;
  const relativeX = rw * x - rx * w - ry * z + rz * y;
  const relativeY = rw * y + rx * z - ry * w - rz * x;
  const cos = Math.cos(screenAngle * RADIANS);
  const sin = Math.sin(screenAngle * RADIANS);
  const screenX = cos * relativeX + sin * relativeY;
  const screenY = cos * relativeY - sin * relativeX;
  return {
    x: tiltInput(-2 * relativeW * screenY),
    y: tiltInput(2 * relativeW * screenX),
    z: NEUTRAL_MOTION.z,
  };
}

function currentScreenAngle(view) {
  const modern = view.screen?.orientation?.angle;
  const angle = Number.isFinite(modern) ? modern : view.orientation;
  return Number.isFinite(angle) ? (angle % 360 + 360) % 360 : 0;
}

export class OrientationTracking {
  constructor(view) {
    this.view = view;
    this.active = false;
    this.revision = 0;
    this.onReading = event => this.read(event);
    this.resetPose();
  }

  start() {
    this.stop();
    try {
      this.view.addEventListener('deviceorientation', this.onReading);
      this.active = true;
    } catch {
      this.active = false;
    }
  }

  stop() {
    if (this.active) this.view.removeEventListener('deviceorientation', this.onReading);
    this.active = false;
    this.resetPose();
  }

  resetPose() {
    this.revision += 1;
    this.screenAngle = currentScreenAngle(this.view);
    this.lastSeen = null;
    this.calibration = null;
    this.pose = null;
    this.motion = null;
    this.heading = 0;
    this.headingOffset = 0;
    this.hasHeading = false;
  }

  checkFrame(now) {
    if (this.screenAngle !== currentScreenAngle(this.view)
        || (this.lastSeen !== null && now - this.lastSeen > STALE_AFTER_MS)) {
      this.resetPose();
    }
  }

  read({ alpha, beta, gamma }) {
    const now = this.view.performance.now();
    this.checkFrame(now);
    if (!Number.isFinite(beta) || !Number.isFinite(gamma) || Math.abs(beta) > 180 || Math.abs(gamma) > 90) return;

    if (Number.isFinite(alpha)) {
      if (!this.hasHeading && this.calibration) this.headingOffset = this.heading - alpha;
      this.heading = alpha + this.headingOffset;
      this.hasHeading = true;
    } else {
      // Keep the last heading until a valid alpha can be aligned to it again.
      this.hasHeading = false;
    }

    const pose = orientationQuaternion(this.heading, beta, gamma);
    this.lastSeen = now;
    if (!this.calibration) {
      this.calibration = this.pose = pose;
      this.motion = NEUTRAL_MOTION;
      return;
    }
    this.pose = blendQuaternion(this.pose, pose);
    this.motion = projectMotion(this.calibration, this.pose, this.screenAngle);
  }

  sample(now) {
    if (!this.active) return null;
    this.checkFrame(now);
    return this.motion;
  }
}
