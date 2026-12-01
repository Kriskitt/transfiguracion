import { STUDY_HEIGHT, STUDY_WIDTH } from './engine.js';

export const SUPERMESH_VERTEX_SHADER = `#version 300 es
layout(location = 0) in vec4 aDest;
layout(location = 1) in vec4 aSource;
out vec2 vSource;

void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vec2 dest = aDest.xy + corner * aDest.zw;
  vec2 source = aSource.xy + corner * aSource.zw;
  gl_Position = vec4(dest.x * 2.0 - 1.0, 1.0 - dest.y * 2.0, 0.0, 1.0);
  // Study 009 rectangles start at the top. Framebuffer textures start at the bottom.
  vSource = vec2(source.x, 1.0 - source.y);
}
`;

export const SUPERMESH_FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform sampler2D uComposition;
in vec2 vSource;
out vec4 outColor;

void main() {
  outColor = texture(uComposition, vSource);
}
`;

const FLOATS_PER_PATCH = 8;

export class SupermeshPass {
  constructor(gl, program) {
    this.gl = gl;
    this.program = program;
    this.sampler = gl.getUniformLocation(program, 'uComposition');
    this.maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    this.framebuffer = gl.createFramebuffer();
    this.texture = null;
    this.vao = gl.createVertexArray();
    this.buffer = gl.createBuffer();
    this.instances = new Float32Array(75 * FLOATS_PER_PATCH);
    this.width = 0;
    this.height = 0;
    this.ready = false;

    if (!this.framebuffer || !this.vao || !this.buffer) {
      this.dispose();
      throw new Error('Could not allocate the supermesh pass.');
    }

    gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    for (let index = 0; index < 2; index += 1) {
      gl.enableVertexAttribArray(index);
      gl.vertexAttribPointer(index, 4, gl.FLOAT, false,
        FLOATS_PER_PATCH * Float32Array.BYTES_PER_ELEMENT, index * 4 * Float32Array.BYTES_PER_ELEMENT);
      gl.vertexAttribDivisor(index, 1);
    }
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
  }

  bindTarget(width, height) {
    if (width > this.maxTextureSize || height > this.maxTextureSize) return false;
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.framebuffer);
    if (width !== this.width || height !== this.height) {
      this.width = width;
      this.height = height;
      // A failed allocation cannot leave the old-size attachment in use.
      gl.deleteTexture(this.texture);
      this.texture = gl.createTexture();
      if (this.texture) {
        gl.bindTexture(gl.TEXTURE_2D, this.texture);
        gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, width, height);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      }
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.texture, 0);
      this.ready = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    }
    if (!this.ready) gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return this.ready;
  }

  draw(patches) {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    // Patches cover the viewport. Clear first so edge samples retain the study's background.
    gl.clearColor(21 / 255, 21 / 255, 21 / 255, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.uniform1i(this.sampler, 0);

    const length = patches.length * FLOATS_PER_PATCH;
    if (length > this.instances.length) this.instances = new Float32Array(length);
    for (let index = 0; index < patches.length; index += 1) {
      const { x, y, w, h, sx, sy, sw, sh } = patches[index];
      const offset = index * FLOATS_PER_PATCH;
      this.instances[offset] = x / STUDY_WIDTH;
      this.instances[offset + 1] = y / STUDY_HEIGHT;
      this.instances[offset + 2] = w / STUDY_WIDTH;
      this.instances[offset + 3] = h / STUDY_HEIGHT;
      this.instances[offset + 4] = sx / STUDY_WIDTH;
      this.instances[offset + 5] = sy / STUDY_HEIGHT;
      this.instances[offset + 6] = sw / STUDY_WIDTH;
      this.instances[offset + 7] = sh / STUDY_HEIGHT;
    }

    gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, this.instances.subarray(0, length), gl.STREAM_DRAW);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, patches.length);
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, null);
  }

  dispose() {
    const gl = this.gl;
    gl.deleteFramebuffer(this.framebuffer);
    gl.deleteTexture(this.texture);
    gl.deleteVertexArray(this.vao);
    gl.deleteBuffer(this.buffer);
    gl.deleteProgram(this.program);
  }
}
