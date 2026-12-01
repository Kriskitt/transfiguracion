import { NEUTRAL_MOTION } from './engine.js';

const FRAME_INTERVAL = 50;
const FACE_LOSS_DELAY = 350;
const deadZone = (value, size) => Math.sign(value) * Math.max(0, Math.abs(value) - size);
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const loadModel = async () => (await import('./model.js')).createFaceTracker();

export class HeadTracking {
  constructor(video, load = loadModel) {
    this.video = video;
    this.load = load;
    this.generation = 0;
    this.model = null;
    this.neutral = null;
    this.motion = NEUTRAL_MOTION;
  }

  async start() {
    this.stop();
    const generation = this.generation;
    try {
      const model = await this.load();
      if (generation === this.generation) this.model = model;
      else model.close();
    } catch {
      // CameraCapture keeps running through its original renderer.
    }
  }

  stop() {
    this.generation += 1;
    const model = this.model;
    this.model = null;
    this.neutral = null;
    this.motion = NEUTRAL_MOTION;
    this.lastTrack = 0;
    this.lastSeen = 0;
    this.lastVideo = -1;
    try { model?.close(); } catch { /* A tracker failure must leave the camera usable. */ }
  }

  sample(now) {
    if (!this.model) return null;
    if (now - this.lastTrack >= FRAME_INTERVAL) {
      this.lastTrack = now;
      if (this.video.readyState >= 2 && this.video.currentTime !== this.lastVideo) {
        this.lastVideo = this.video.currentTime;
        try {
          const { faceLandmarks } = this.model.detectForVideo(this.video, now);
          const points = faceLandmarks?.[0];
          if (points) this.updateFace(points, now);
          else if (now - this.lastSeen > FACE_LOSS_DELAY) this.motion = { ...this.motion, x: 0, y: 0 };
        } catch {
          this.stop();
        }
      }
    }
    return this.neutral ? this.motion : null;
  }

  updateFace(points, now) {
    this.lastSeen = now;
    const left = points[234];
    const right = points[454];
    const top = points[10];
    const bottom = points[152];
    const aspect = this.video.videoWidth / this.video.videoHeight;
    // Study 009 tracks mirrored X while the camera input itself is unmodified.
    const x = 1 - (left.x + right.x) / 2;
    const y = (top.y + bottom.y) / 2;
    const scale = Math.max(.01, Math.hypot((left.x - right.x) * aspect, left.y - right.y));
    this.neutral ??= { x, y, scale };
    const baseZ = NEUTRAL_MOTION.z;
    const targetZ = clamp(baseZ + Math.log(scale / this.neutral.scale) * 85, 0, 100);
    this.motion = {
      x: clamp(deadZone((x - this.neutral.x) * aspect, .008) / .20, -1, 1),
      y: clamp(deadZone(y - this.neutral.y, .008) / .15, -1, 1),
      z: Math.round(this.motion.z + (targetZ - this.motion.z) * .18),
    };
  }
}
