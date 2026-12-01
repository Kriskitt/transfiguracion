// Study 009 draws in this coordinate space, including its fractional overlap.
export const STUDY_WIDTH = 1280;
export const STUDY_HEIGHT = 720;
export const NEUTRAL_MOTION = Object.freeze({ x: 0, y: 0, z: 73 });

const X_EDGES = [0, .16, .43, .76, 1];
const Y_EDGES = [0, .24, .61, 1];
const ANCHOR_COVERAGE = .43;
const ANCHOR_RESISTANCE = .85;
const ANCHOR_MIGRATION = .35;
const RECOVERY_SECONDS = 1.3;
const ECHO_INTENSITY = .75;
const ECHO_COUNT = 3;
const SUBDIVISION_THRESHOLDS = [.25, .5, .72];

const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const mix = (from, to, t) => from + (to - from) * t;
const approach = (from, to, dt, timeConstant) =>
  mix(from, to, 1 - Math.exp(-dt / timeConstant));

function cumulative(weights) {
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let sum = 0;
  return [0, ...weights.map(weight => (sum += weight) / total)];
}

export class SupermeshEngine {
  constructor(now) {
    this.last = now;
    this.dt = .001;
    this.x = 0;
    this.y = 0;
    this.vx = 0;
    this.vy = 0;
    this.energy = 0;
    this.phase = 0;
    this.anchorHold = 0;
    this.anchors = [];
    this.z = NEUTRAL_MOTION.z;
    this.regions = Array.from({ length: 12 }, (_, id) => ({
      id, energy: 0, anchor: 0, local: 0,
      levels: [0, 0, 0], active: [false, false, false],
    }));
    this.echoes = Array.from({ length: ECHO_COUNT }, () => ({
      amount: 0, active: false, patchId: null,
    }));
  }

  update(now, motion = NEUTRAL_MOTION) {
    const dt = this.dt = clamp((now - this.last) / 1000, .001, .05);
    this.last = now;
    this.z = motion.z;
    const oldX = this.x;
    const oldY = this.y;
    this.x = approach(oldX, motion.x, dt, .085);
    this.y = approach(oldY, motion.y, dt, .085);
    const vx = approach(this.vx, (this.x - oldX) / dt, dt, .075);
    const vy = approach(this.vy, (this.y - oldY) / dt, dt, .075);
    const speed = Math.hypot(vx, vy);
    const acceleration = Math.hypot(vx - this.vx, vy - this.vy) / dt;
    const reverse = vx * this.vx + vy * this.vy < 0 && speed > .18;
    this.vx = vx;
    this.vy = vy;
    const drive = clamp((speed - .08) * .62 + Math.min(acceleration * .008, .22) + (reverse ? .15 : 0));
    this.energy = clamp(this.energy * Math.exp(-dt / RECOVERY_SECONDS) + drive * dt * 2.4);
    this.phase += dt * drive * (.25 + ANCHOR_MIGRATION * 1.4);
    this.anchorHold -= dt;
    if (this.anchorHold <= 0) {
      this.anchorHold = .65;
      this.anchors = this.regions.map(region => ({
        id: region.id,
        score: ((region.id % 4 + .5) / 4 - .5) * this.x
          + ((Math.floor(region.id / 4) + .5) / 3 - .5) * this.y
          + .42 * Math.sin(region.id * 1.83 + this.phase) - .22 * region.energy + .12 * region.anchor,
      })).sort((a, b) => b.score - a.score)
        .slice(0, Math.round(this.regions.length * ANCHOR_COVERAGE))
        .map(region => region.id);
    }

    for (const region of this.regions) {
      region.anchor = approach(region.anchor, this.anchors.includes(region.id) ? 1 : 0,
        dt, .28 + .3 * (1 - ANCHOR_MIGRATION));
      const directional = .55 + .45 * Math.sin(region.id * 2.17 + vx * 1.6 + vy * 1.3 + this.phase * .7);
      const decay = RECOVERY_SECONDS * (.8 + .35 * Math.sin(region.id + 1));
      region.energy = clamp(region.energy * Math.exp(-dt / decay)
        + drive * dt * 2.8 * directional * (1 - .5 * region.anchor));
      region.local = clamp((.45 * this.energy + .75 * region.energy) * (1 - region.anchor * ANCHOR_RESISTANCE));

      SUBDIVISION_THRESHOLDS.forEach((threshold, index) => {
        const active = region.local > threshold - (region.active[index] ? .10 : 0);
        region.active[index] = active;
        region.levels[index] = approach(region.levels[index], active ? 1 : 0, dt, active ? .13 : .36);
      });
    }
  }

  drawPatches() {
    const patches = this.buildPatches();
    const candidates = patches.filter(({ region }) => region.anchor < .45 && region.local > .3)
      .sort((a, b) => b.region.local - a.region.local);
    const echoes = [];

    this.echoes.forEach((slot, index) => {
      const threshold = .46 + index * .105;
      slot.active = this.energy > threshold - (slot.active ? .12 : 0);
      if (slot.active && slot.patchId === null && candidates.length) {
        slot.patchId = candidates[index * 7 % candidates.length].id;
      }
      slot.amount = approach(slot.amount, slot.active && slot.patchId !== null ? 1 : 0,
        this.dt, slot.active ? .11 : .28);
      if (slot.amount < .015) {
        slot.patchId = null;
        return;
      }

      const patch = patches[slot.patchId];
      if (!patch) return;
      const strength = slot.amount * ECHO_INTENSITY * (1 - patch.region.anchor * ANCHOR_RESISTANCE);
      if (strength < .02) return;
      const width = clamp(patch.w * mix(1, [.2, 2.5, .65][index], strength), 5, STUDY_WIDTH * .7);
      const height = clamp(patch.h * mix(1, [2.1, .4, 1.65][index], strength), 5, STUDY_HEIGHT * .7);
      const x = clamp(patch.x + (index + 1) * STUDY_WIDTH * .065 * strength * (index % 2 ? -1 : 1),
        0, STUDY_WIDTH - width);
      const y = clamp(patch.y + (index + 1) * STUDY_HEIGHT * .075 * strength * (index % 2 ? 1 : -1),
        0, STUDY_HEIGHT - height);
      echoes.push({ ...patch, x, y, w: width, h: height });
    });

    patches.push(...echoes);
    for (const patch of patches) {
      patch.w += .25;
      patch.h += .25;
    }
    return patches;
  }

  buildPatches() {
    const proximity = .55 + this.z / 100 * .75;
    const columns = cumulative(X_EDGES.slice(0, -1).map((edge, index) => {
      const anchor = (this.regions[index].anchor + this.regions[index + 4].anchor
        + this.regions[index + 8].anchor) / 3;
      return (X_EDGES[index + 1] - edge) * Math.exp(
        this.x * proximity * 1.55 * (1 - ANCHOR_RESISTANCE * anchor) * Math.cos(index * 1.6 + .3));
    }));
    const rows = cumulative(Y_EDGES.slice(0, -1).map((edge, index) => {
      const anchor = this.regions.slice(index * 4, index * 4 + 4).reduce((sum, region) => sum + region.anchor, 0) / 4;
      return (Y_EDGES[index + 1] - edge) * Math.exp(
        this.y * proximity * 1.55 * (1 - ANCHOR_RESISTANCE * anchor) * Math.cos(index * 2 + .4));
    }));

    const patches = [];
    for (const region of this.regions) {
      const column = region.id % 4;
      const row = Math.floor(region.id / 4);
      const firstX = .18 + .48 * Math.abs(Math.sin(region.id * 2.7 + 1));
      const secondX = firstX + (1 - firstX) * .57;
      const splitY = .20 + .56 * Math.abs(Math.cos(region.id * 3.2));
      const sourceX = [0, firstX, secondX, 1];
      const sourceY = [0, splitY, 1];
      const moveX = value => value + region.local * Math.cos(region.id * 2.3)
        * (.35 + this.x * .55) * .29 * Math.sin(Math.PI * value);
      const moveY = value => value + region.local * Math.sin(region.id * 1.6)
        * (.35 + this.y * .55) * .29 * Math.sin(Math.PI * value);
      const movedX = mix(firstX, moveX(firstX), region.levels[0]);
      const destX = [0, movedX, clamp(mix(secondX, moveX(secondX), region.levels[2]), movedX + .005, .995), 1];
      const destY = [0, mix(splitY, moveY(splitY), region.levels[1]), 1];

      for (let j = 0; j < 2; j += 1) {
        for (let i = 0; i < 3; i += 1) {
          patches.push({
            id: patches.length,
            region,
            sx: STUDY_WIDTH * mix(X_EDGES[column], X_EDGES[column + 1], sourceX[i]),
            sy: STUDY_HEIGHT * mix(Y_EDGES[row], Y_EDGES[row + 1], sourceY[j]),
            sw: STUDY_WIDTH * (X_EDGES[column + 1] - X_EDGES[column]) * (sourceX[i + 1] - sourceX[i]),
            sh: STUDY_HEIGHT * (Y_EDGES[row + 1] - Y_EDGES[row]) * (sourceY[j + 1] - sourceY[j]),
            x: STUDY_WIDTH * mix(columns[column], columns[column + 1], destX[i]),
            y: STUDY_HEIGHT * mix(rows[row], rows[row + 1], destY[j]),
            w: STUDY_WIDTH * (columns[column + 1] - columns[column]) * (destX[i + 1] - destX[i]),
            h: STUDY_HEIGHT * (rows[row + 1] - rows[row]) * (destY[j + 1] - destY[j]),
          });
        }
      }
    }
    return patches;
  }
}
