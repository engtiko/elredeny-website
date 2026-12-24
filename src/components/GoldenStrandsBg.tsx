import { useEffect, useRef } from 'react';
import { usePreferences } from '../context/PreferencesContext';

/* WebGL2 Golden Filament Strands Background — inspired by Ambrel Grid identity.
   Fixed behind the hero and page stage, smoothly scrubbed by scroll position. */

const STRAND_GLSL = `
uniform mat4 uVP, uM;
uniform int uMode;
uniform vec4 uP0, uP1, uP2;
uniform float uRev, uTime;
#define PI 3.14159265
vec3 SP(float u, vec4 s1, vec4 s2) {
  float phi = s2.z * 2.0 * PI;
  if (uMode == 0) {
    float L = uP0.x, spr = uP0.y, droop = uP0.z, zs = uP0.w;
    float stem0 = uP1.z, kb = uP2.x > 0.0 ? uP2.x : 1.0;
    float lf = stem0 + (1.0 - stem0) * mix(0.5, 1.0, s2.x);
    float S = min(u * lf, uRev);
    float stem = uP1.z;
    float th0 = s1.x * spr;
    float s0 = uP1.x * kb * mix(0.7, 1.35, fract(s2.y * 3.1));
    float wav = uP1.y * (0.4 + abs(s1.x));
    vec2 p = vec2(0.0);
    float ds = S / 18.0;
    for (int i = 0; i < 18; i++) {
      float s = (float(i) + 0.5) * ds;
      float sb = max(s - stem, 0.0);
      float sn = sb / kb;
      float fr = mix(1.6, 3.6, fract(s2.w * 1.71)) * (1.0 + uP2.y);
      float sp = 0.35 + 0.55 * fract(s2.x * 9.13);
      float th = th0 * mix(1.0 - exp(-sb / s0), 1.0 - exp(-pow(sb / s0, 2.0)), uP1.w)
        + uP1.w * (1.0 - uP2.z) * th0 * 0.55 * fract(s1.w * 5.3 + 0.2) * sn
        + (wav + uP1.w * mix(0.06, 0.2, fract(s2.y * 7.1))) * sin(sn * fr + s2.w - uTime * sp * 1.35) * smoothstep(0.0, 0.35, sn)
        - droop / kb * sb * (0.6 + 0.8 * s2.y) * smoothstep(0.0, 0.1 * kb, sb);
      if (droop > 0.0) th = max(th, -1.62);
      p += vec2(cos(th), sin(th)) * ds;
    }
    p *= L;
    float az = (s2.z - 0.5) * 1.4;
    vec3 q = vec3(p.x, p.y * cos(az), p.y * sin(az) * zs);
    q.z += step(0.965, s1.y) * 1.7 * smoothstep(0.0, 0.3, S);
    return q;
  } else {
    float X = uP0.x, R = uP0.y * (1.0 + uP0.w * (s2.x - 0.5)), D = uP0.z;
    float ph = mix((floor(s2.z * 72.0) + 0.5) / 72.0 * 2.0 * PI, phi, uP2.x);
    vec3 A = vec3(-X, R * cos(ph), R * sin(ph));
    vec3 B = vec3( X, R * cos(ph + D), R * sin(ph + D));
    return mix(A, B, u);
  }
}
`;

const VS_STRAND = `#version 300 es
precision highp float;
in vec2 aB;
in vec4 aS1;
in vec4 aS2;
${STRAND_GLSL}
uniform vec2 uRes;
uniform float uDpr, uFill, uAlpha, uWidth, uFocus, uDof;
uniform vec4 uCut;
uniform vec3 uHi, uMid, uDeep;
out vec3 vCol;
out float vA;
out float vX;
out float vCore;
vec2 scr(vec4 c) { return c.xy / c.w * 0.5 * uRes; }
void main() {
  float u = aB.x, e = 0.006;
  vec4 c0 = uVP * uM * vec4(SP(u, aS1, aS2), 1.0);
  vec4 ca = uVP * uM * vec4(SP(max(u - e, 0.0), aS1, aS2), 1.0);
  vec4 cb = uVP * uM * vec4(SP(min(u + e, 1.0), aS1, aS2), 1.0);
  if (c0.w < 0.08) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; return; }
  vec2 s0 = scr(c0), sa = scr(ca), sb = scr(cb);
  vec2 dir = sb - sa;
  dir = length(dir) > 1e-4 ? normalize(dir) : vec2(1.0, 0.0);
  vec2 n = vec2(-dir.y, dir.x);
  float persp = 6.0 / c0.w;
  float base = uWidth * uDpr * persp * (0.55 + 0.9 * aS1.y);
  float coc = abs(c0.w - uFocus) * uDof * uDpr;
  float wpx = base + coc;
  vec2 sp = s0 + n * aB.y * (wpx * 0.5 + uDpr * 0.9);
  gl_Position = vec4(sp / (0.5 * uRes) * c0.w, c0.z, c0.w);

  float vis = uAlpha * step(aS1.w, uFill);
  if (uMode == 0) {
    float lfv = uP1.z + (1.0 - uP1.z) * mix(0.5, 1.0, aS2.x);
    float S = u * lfv;
    vis *= 1.0 - smoothstep(uRev - 0.06, uRev + 0.0001, S);
    float ub = clamp((S - uP1.z) / (1.0 - uP1.z), 0.0, 1.0);
    vis *= 1.0 - smoothstep(0.55, 1.0, ub) * 0.9;
    vis *= mix(0.12, 1.0, smoothstep(0.0, 0.35, S));
  } else {
    vis *= 1.0 - smoothstep(uRev - 0.04, uRev, u);
  }
  vis *= clamp(base / wpx, 0.0, 1.0) * (0.3 + 0.9 * aS1.z * aS1.z);
  float xs = s0.x / uRes.x + 0.5;
  float side = uCut.y > 0.5 ? xs - uCut.x : uCut.x - xs;
  float roff = uMode == 0 ? (fract(aS2.w * 3.71 + aS1.w * 1.3) - 0.3) * 0.035 : 0.0;
  float beyond = 1.0 - smoothstep(-0.022, 0.006, side + roff);
  vis *= mix(1.0, uCut.z, beyond);
  float edge = exp(-pow(side * uRes.x / (10.0 * uDpr), 2.0)) * uCut.w;

  vec3 col;
  if (uMode == 0) {
    float m = abs(aS1.x) * 0.9 + u * 0.45;
    col = mix(uHi, uMid, smoothstep(0.05, 0.55, m));
    col = mix(col, uDeep, smoothstep(0.55, 1.25, m));
  } else {
    float m = abs(u - 0.5) * 2.0;
    col = mix(uHi, uMid, smoothstep(0.0, 0.6, m));
    col = mix(col, uDeep, smoothstep(0.55, 1.0, m));
  }
  col += uHi * edge * 0.35;
  vCol = col;
  vA = vis;
  vX = aB.y;
  vCore = clamp(base / 3.0, 0.0, 1.0);
}
`;

const FS_STRAND = `#version 300 es
precision highp float;
in vec3 vCol;
in float vA;
in float vX;
in float vCore;
out vec4 o;
void main() {
  float prof = exp(-vX * vX * 2.4);
  float hl = exp(-vX * vX * 14.0) * vCore * 0.6;
  float a = (prof + hl) * vA;
  o = vec4(vCol * a, a);
}
`;

const VS_BEAD = `#version 300 es
precision highp float;
in vec4 aS1;
in vec4 aS2;
in vec2 aBd;
${STRAND_GLSL}
uniform vec2 uRes;
uniform float uDpr, uAlpha;
uniform vec4 uCut;
out float vA;
void main() {
  float u = aBd.x;
  vec4 c = uVP * uM * vec4(SP(u, aS1, aS2), 1.0);
  if (c.w < 0.08) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; return; }
  float xs = c.x / c.w * 0.5 + 0.5;
  float side = uCut.y > 0.5 ? xs - uCut.x : uCut.x - xs;
  float vis = uAlpha * smoothstep(-0.002, 0.01, side);
  float edge = exp(-pow(side * uRes.x / (16.0 * uDpr), 2.0));
  vis *= mix(0.35, 1.6, edge) * (1.0 - smoothstep(uRev - 0.04, uRev, u)) * smoothstep(0.18, 0.45, u);
  vA = vis;
  gl_PointSize = (1.6 + aBd.y * 2.8) * uDpr * (6.0 / c.w);
  gl_Position = c;
}
`;

const FS_BEAD = `#version 300 es
precision highp float;
in float vA;
out vec4 o;
uniform vec3 uHi;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.0, length(d)) * vA;
  o = vec4(uHi * a * 1.75, a);
}
`;

const VS_BOKEH = `#version 300 es
precision highp float;
in vec4 aP;
uniform vec2 uRes;
uniform float uTime, uAlpha, uDpr, uShift;
out float vA;
void main() {
  float sp = 0.35 + aP.w;
  vec2 p = vec2(
    fract(aP.x - uTime * 0.01 * sp - uShift * 0.04 * sp),
    fract(aP.y + sin(uTime * 0.3 + aP.w * 9.0) * 0.01 - uShift * 0.025 * sp)
  );
  vA = uAlpha * (0.3 + 0.7 * aP.w);
  gl_PointSize = (10.0 + aP.z * aP.z * 130.0) * uDpr * uRes.y / (900.0 * uDpr);
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
}
`;

const FS_BOKEH = `#version 300 es
precision highp float;
in float vA;
out vec4 o;
uniform vec3 uMid;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = (smoothstep(1.0, 0.55, d) * 0.45 + smoothstep(1.0, 0.85, d) * 0.18) * vA * 0.38;
  o = vec4(uMid * a, a);
}
`;

const VS_QUAD = `#version 300 es
in vec2 aQ;
out vec2 vUv;
void main() { vUv = aQ * 0.5 + 0.5; gl_Position = vec4(aQ, 0.0, 1.0); }
`;

const FS_BLUR = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uT;
uniform vec2 uD;
void main() {
  vec4 c = texture(uT, vUv) * 0.227027;
  c += (texture(uT, vUv + uD * 1.3846) + texture(uT, vUv - uD * 1.3846)) * 0.316216;
  c += (texture(uT, vUv + uD * 3.2308) + texture(uT, vUv - uD * 3.2308)) * 0.070270;
  o = c;
}
`;

const FS_COMP = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uS, uB1, uB2;
uniform vec3 uBg;
void main() {
  vec3 s = texture(uS, vUv).rgb;
  vec3 b1 = texture(uB1, vUv).rgb;
  vec3 b2 = texture(uB2, vUv).rgb;
  vec3 c = s + b1 * 0.26 + b2 * 0.34;
  c = vec3(1.0) - exp(-c * 0.92);
  o = vec4(uBg + c * (1.0 - uBg), 1.0);
}
`;

const M = {
  persp(f: number, a: number, n: number, fa: number) {
    const t = 1 / Math.tan(f / 2);
    return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, (2 * fa * n) / (n - fa), 0];
  },
  mul(a: number[], b: number[]) {
    const o = new Array<number>(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        let s = 0;
        for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
        o[c * 4 + r] = s;
      }
    }
    return o;
  },
  tr: (x: number, y: number, z: number) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1],
  ry: (a: number) => {
    const c = Math.cos(a), s = Math.sin(a);
    return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1];
  },
  rz: (a: number) => {
    const c = Math.cos(a), s = Math.sin(a);
    return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  },
  chain: (...ms: number[][]) => ms.reduce((a, b) => M.mul(a, b)),
};

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const eo = (t: number) => 1 - Math.pow(1 - t, 3);
const HEX = (h: string) => [
  parseInt(h.slice(1, 3), 16) / 255,
  parseInt(h.slice(3, 5), 16) / 255,
  parseInt(h.slice(5, 7), 16) / 255,
];
const lin = (c: number[]) => c.map((v) => Math.pow(v, 2.0));

interface GoldenStrandsBgProps {
  className?: string;
}

export function GoldenStrandsBg({ className = '' }: GoldenStrandsBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isEn, isLight } = usePreferences();
  const isEnRef = useRef(isEn);
  const isLightRef = useRef(isLight);
  isEnRef.current = isEn;
  isLightRef.current = isLight;

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const gl = cv.getContext('webgl2', { antialias: false, alpha: false, premultipliedAlpha: false });
    if (!gl) return;

    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFloat = gl.getExtension('EXT_color_buffer_float');
    const SEG = 80;
    const CAMZ = 6;
    const FOV = (30 * Math.PI) / 180;
    const HH = CAMZ * Math.tan(FOV / 2);

    type Prog = WebGLProgram & { u: Record<string, WebGLUniformLocation | null> };
    const shd = (t: number, src: string) => {
      const s = gl.createShader(t)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s);
      return s;
    };
    const mkProg = (v: string, f: string): Prog => {
      const p = gl.createProgram() as Prog;
      gl.attachShader(p, shd(gl.VERTEX_SHADER, v));
      gl.attachShader(p, shd(gl.FRAGMENT_SHADER, f));
      gl.bindAttribLocation(p, 0, 'aQ');
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw gl.getProgramInfoLog(p);
      p.u = {};
      const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) {
        const a = gl.getActiveUniform(p, i);
        if (a) p.u[a.name] = gl.getUniformLocation(p, a.name);
      }
      return p;
    };

    const rndF = (seed: number) => {
      let a = seed;
      return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    };

    const mkBuf = (data: Float32Array, loc: number, size: number, div: number) => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      if (loc < 0) return;
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      if (div) gl.vertexAttribDivisor(loc, div);
    };

    let pS: Prog, pB: Prog, pK: Prog, pBl: Prog, pC: Prog;
    try {
      pS = mkProg(VS_STRAND, FS_STRAND);
      pB = mkProg(VS_BEAD, FS_BEAD);
      pK = mkProg(VS_BOKEH, FS_BOKEH);
      pBl = mkProg(VS_QUAD, FS_BLUR);
      pC = mkProg(VS_QUAD, FS_COMP);
    } catch {
      return;
    }

    const makeSet = (n: number, seed: number, nb: number) => {
      const rnd = rndF(seed);
      const s1 = new Float32Array(n * 4);
      const s2 = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) {
        const sg = rnd() < 0.5 ? -1 : 1;
        let a = Math.pow(rnd(), 0.55);
        if (rnd() < 0.55) a = Math.round(a * 7) / 7 + (Math.random() - 0.5) * 0.03;
        s1.set([clamp(sg * (0.04 + 0.72 * a), -0.85, 0.85), rnd(), rnd(), rnd()], i * 4);
        s2.set([rnd(), 0.8 + rnd() * 0.45, rnd(), rnd() * 6.2832], i * 4);
      }
      const base = new Float32Array((SEG + 1) * 4);
      for (let i = 0; i <= SEG; i++) base.set([i / SEG, -1, i / SEG, 1], i * 4);
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      mkBuf(base, gl.getAttribLocation(pS, 'aB'), 2, 0);
      mkBuf(s1, gl.getAttribLocation(pS, 'aS1'), 4, 1);
      mkBuf(s2, gl.getAttribLocation(pS, 'aS2'), 4, 1);

      const b1 = new Float32Array(nb * 4);
      const b2 = new Float32Array(nb * 4);
      const bd = new Float32Array(nb * 2);
      for (let i = 0; i < nb; i++) {
        const k = Math.floor(rnd() * n);
        b1.set(s1.subarray(k * 4, k * 4 + 4), i * 4);
        b2.set(s2.subarray(k * 4, k * 4 + 4), i * 4);
        bd.set([0.15 + 0.85 * Math.pow(rnd(), 0.6), rnd()], i * 2);
      }
      const vaoB = gl.createVertexArray();
      gl.bindVertexArray(vaoB);
      mkBuf(b1, gl.getAttribLocation(pB, 'aS1'), 4, 1);
      mkBuf(b2, gl.getAttribLocation(pB, 'aS2'), 4, 1);
      mkBuf(bd, gl.getAttribLocation(pB, 'aBd'), 2, 1);
      gl.bindVertexArray(null);
      return { n, vao, vaoB, nb };
    };

    const fan = makeSet(260, 11, 520);
    const hyp = makeSet(180, 37, 0);

    const NK = 26;
    const kp = new Float32Array(NK * 4);
    const kr = rndF(77);
    for (let i = 0; i < NK; i++) kp.set([kr(), kr(), kr(), kr()], i * 4);
    const vaoK = gl.createVertexArray();
    gl.bindVertexArray(vaoK);
    mkBuf(kp, gl.getAttribLocation(pK, 'aP'), 4, 1);

    const vaoQ = gl.createVertexArray();
    gl.bindVertexArray(vaoQ);
    mkBuf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 0, 2, 0);
    gl.bindVertexArray(null);

    type Fbo = { f: WebGLFramebuffer; t: WebGLTexture; w: number; h: number };
    const mkFbo = (w: number, h: number): Fbo => {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        hasFloat ? gl.RGBA16F : gl.RGBA8,
        Math.max(1, w),
        Math.max(1, h),
        0,
        gl.RGBA,
        hasFloat ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE,
        null
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const f = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      return { f, t, w: Math.max(1, w), h: Math.max(1, h) };
    };

    let DPR = 1, W = 1, H = 1, HW = HH;
    let fS: Fbo, fA: Fbo, fB: Fbo, fC: Fbo, fD: Fbo;
    const resize = () => {
      const rect = cv.parentElement?.getBoundingClientRect();
      const cw = Math.max(1, Math.round(rect?.width || window.innerWidth));
      const ch = Math.max(1, Math.round(rect?.height || window.innerHeight));
      DPR = Math.min(window.devicePixelRatio || 1, 1.5);
      W = Math.round(cw * DPR);
      H = Math.round(ch * DPR);
      cv.width = W;
      cv.height = H;
      HW = (HH * cw) / ch;
      fS = mkFbo(W, H);
      fA = mkFbo(W >> 2, H >> 2);
      fB = mkFbo(W >> 2, H >> 2);
      fC = mkFbo(W >> 3, H >> 3);
      fD = mkFbo(W >> 3, H >> 3);
    };

    resize();
    window.addEventListener('resize', resize);

    const blur = (src: Fbo, dst: Fbo, dx: number, dy: number) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f);
      gl.viewport(0, 0, dst.w, dst.h);
      gl.useProgram(pBl);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, src.t);
      gl.uniform1i(pBl.u.uT, 0);
      gl.uniform2f(pBl.u.uD, dx / src.w, dy / src.h);
      gl.bindVertexArray(vaoQ);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const C_HI = lin(HEX('#f7e6c4'));
    const C_MID = lin(HEX('#e7bd64'));
    const C_DEEP = lin(HEX('#a56e36'));
    const C_BG_DARK = HEX('#0e0904');
    const C_BG_LIGHT = HEX('#f5f1e8');

    let rafId = 0;
    let t0 = performance.now();
    let sSm = 0;
    let last = t0;

    const frame = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const elapsed = (now - t0) / 1000;
      const scrollNorm = clamp(window.scrollY / Math.max(1, window.innerHeight * 1.45), 0, 2);
      sSm = RM ? scrollNorm : sSm + (scrollNorm - sSm) * Math.exp(-dt / 180);

      const VP = M.mul(M.persp(FOV, W / H, 0.05, 60), M.tr(0, 0, -CAMZ));
      const intro = RM ? 1 : eo(clamp(elapsed / 2.2));
      const fill = RM ? 1 : lerp(0.35, 1, eo(clamp((elapsed - 0.15) / 1.8)));
      const lightMode = isLightRef.current;
      const mirror = isEnRef.current ? -1 : 1; // RTL: fan starts from LEFT edge flowing RIGHT; LTR: RIGHT flowing LEFT

      gl.bindFramebuffer(gl.FRAMEBUFFER, fS.f);
      gl.viewport(0, 0, W, H);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);

      // Main golden strand fan
      const fanMat = M.chain(
        M.tr(mirror * HW * 1.0, 0, sSm * 1.8),
        [mirror * -1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
        M.ry(0.12 + sSm * 0.25)
      );
      gl.useProgram(pS);
      gl.uniformMatrix4fv(pS.u.uVP, false, VP);
      gl.uniformMatrix4fv(pS.u.uM, false, fanMat);
      gl.uniform1i(pS.u.uMode, 0);
      gl.uniform4f(pS.u.uP0, 2.25 * HW, 2.0, 0.14 * Math.sin(sSm * 1.2 + 0.4), 0.48);
      gl.uniform4f(pS.u.uP1, 0.3, 0.08 + 0.1 * sSm, 0, 1);
      gl.uniform4f(pS.u.uP2, 0, 0.65, 0, 0);
      gl.uniform1f(pS.u.uRev, intro);
      gl.uniform1f(pS.u.uTime, elapsed);
      gl.uniform2f(pS.u.uRes, W, H);
      gl.uniform1f(pS.u.uDpr, DPR);
      gl.uniform4f(pS.u.uCut, isEnRef.current ? 0.46 : 0.54, isEnRef.current ? 1 : 0, 0.35, 0.45);
      gl.uniform1f(pS.u.uFill, fill);
      gl.uniform1f(pS.u.uAlpha, lightMode ? 0.62 : 0.92);
      gl.uniform1f(pS.u.uWidth, lightMode ? 2.2 : 2.0);
      gl.uniform1f(pS.u.uFocus, CAMZ - sSm * 1.4);
      gl.uniform1f(pS.u.uDof, 2.0);
      gl.uniform3fv(pS.u.uHi, lightMode ? lin(HEX('#b8872c')) : C_HI);
      gl.uniform3fv(pS.u.uMid, lightMode ? lin(HEX('#9a6919')) : C_MID);
      gl.uniform3fv(pS.u.uDeep, lightMode ? lin(HEX('#6e4810')) : C_DEEP);
      gl.bindVertexArray(fan.vao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, fan.n);

      // Glowing beads along strands
      gl.useProgram(pB);
      gl.uniformMatrix4fv(pB.u.uVP, false, VP);
      gl.uniformMatrix4fv(pB.u.uM, false, fanMat);
      gl.uniform1i(pB.u.uMode, 0);
      gl.uniform4f(pB.u.uP0, 2.25 * HW, 2.0, 0.14 * Math.sin(sSm * 1.2 + 0.4), 0.48);
      gl.uniform4f(pB.u.uP1, 0.3, 0.08 + 0.1 * sSm, 0, 1);
      gl.uniform4f(pB.u.uP2, 0, 0.65, 0, 0);
      gl.uniform1f(pB.u.uRev, intro);
      gl.uniform1f(pB.u.uTime, elapsed);
      gl.uniform2f(pB.u.uRes, W, H);
      gl.uniform1f(pB.u.uDpr, DPR);
      gl.uniform4f(pB.u.uCut, isEnRef.current ? 0.46 : 0.54, isEnRef.current ? 1 : 0, 0.35, 0.45);
      gl.uniform1f(pB.u.uAlpha, lightMode ? 0.28 : 0.68);
      gl.uniform3fv(pB.u.uHi, C_HI);
      gl.bindVertexArray(fan.vaoB);
      gl.drawArraysInstanced(gl.POINTS, 0, 1, fan.nb);

      // Subtle twisted hourglass layer that emerges smoothly on scroll
      if (sSm > 0.08) {
        const ha = clamp((sSm - 0.08) / 0.7) * (lightMode ? 0.18 : 0.45);
        const hMat = M.chain(M.tr(0, 0, 0.2), M.rz(-0.2 + sSm * 0.6), M.ry(0.25 + elapsed * 0.04));
        gl.useProgram(pS);
        gl.uniformMatrix4fv(pS.u.uM, false, hMat);
        gl.uniform1i(pS.u.uMode, 1);
        gl.uniform4f(pS.u.uP0, HW * 1.15, 0.95, 2.3, 0.2);
        gl.uniform4f(pS.u.uP1, 0, 0.05, 0, 0);
        gl.uniform4f(pS.u.uP2, 0, 0, 0, 0);
        gl.uniform1f(pS.u.uAlpha, ha);
        gl.uniform1f(pS.u.uWidth, 1.5);
        gl.bindVertexArray(hyp.vao);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, hyp.n);
      }

      // Warm floating bokeh particles
      gl.useProgram(pK);
      gl.uniform2f(pK.u.uRes, W, H);
      gl.uniform1f(pK.u.uTime, elapsed);
      gl.uniform1f(pK.u.uAlpha, lightMode ? 0.22 : 0.85 * intro);
      gl.uniform1f(pK.u.uDpr, DPR);
      gl.uniform1f(pK.u.uShift, sSm);
      gl.uniform3fv(pK.u.uMid, C_MID);
      gl.bindVertexArray(vaoK);
      gl.drawArraysInstanced(gl.POINTS, 0, 1, NK);

      gl.disable(gl.BLEND);
      blur(fS, fA, 1, 0);
      blur(fA, fB, 0, 1);
      blur(fB, fA, 2, 0);
      blur(fA, fB, 0, 2);
      blur(fB, fC, 1, 0);
      blur(fC, fD, 0, 1);
      blur(fD, fC, 2, 0);
      blur(fC, fD, 0, 2);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, W, H);
      gl.useProgram(pC);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fS.t);
      gl.uniform1i(pC.u.uS, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, fB.t);
      gl.uniform1i(pC.u.uB1, 1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, fD.t);
      gl.uniform1i(pC.u.uB2, 2);
      gl.uniform3fv(pC.u.uBg, lightMode ? C_BG_LIGHT : C_BG_DARK);
      gl.bindVertexArray(vaoQ);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!RM) rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
