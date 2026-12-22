// The heat field behind the home page: one smooth noise field mapped through a palette, so every
// colour becomes a band around the hotter spots, with fine grain on top. One small WebGL
// program draws both the full-page background and the still tiles.

export type Palette = readonly string[]; // eight stops, cold to hot

export const palettes = {
  // The home palette. The thin warm line is taronja, the site's own accent
  pablo: ['#1c1c1c', '#2f4f1f', '#5b8a2a', '#ff7a2f', '#8b83f9', '#b9e3fb', '#62d4df', '#36c4ce'],
  violet: ['#1c1c1f', '#3d3180', '#6c7bd3', '#86b3f7', '#6e9237', '#c6ecd8', '#fec862', '#ffe3a8'],
  sun: ['#1c1c1c', '#4a3a12', '#8a7a1e', '#e6c13d', '#ff7a2f', '#f6a6c8', '#d9cffb', '#8b83f9'],
  leaf: ['#1c1c1c', '#17452f', '#2b8a59', '#8fdc8b', '#f3e8a6', '#ff7a2f', '#e78bd0', '#b9a4ff'],
  tide: ['#1c1c1c', '#123f48', '#1f7f8a', '#36c9c0', '#b9e3fb', '#8b83f9', '#ff8f6b', '#ffd9a0'],
} satisfies Record<string, Palette>;

export type PaletteName = keyof typeof palettes;

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime, uSeed, uEnergy, uChat, uTile, uDim;
uniform vec3 uPal[8];
uniform vec4 uRip[4];

float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
void main(){
  float asp = uRes.x / uRes.y;
  vec2 p = gl_FragCoord.xy / uRes;
  vec2 q = (p - .5) * vec2(asp, 1.);
  float t = uTime * .06;

  // A slanted, slightly stretched field that folds into itself
  vec2 s = mat2(.86, .5, -.5, .86) * q * vec2(1.25, 2.1);
  vec2 w = vec2(noise(s*1.2 + uSeed + t), noise(s*1.2 + uSeed + 9.7 - t));
  float f = noise(s*1.1 + (w - .5)*2.6 + uSeed*1.7);
  f = mix(f, noise(s*2.3 + w*1.8 - t*1.4 + uSeed), .24);
  f = smoothstep(.12, .88, f);

  // The dark window the words sit in
  float wide = smoothstep(.75, 1.35, asp);
  vec2 homeC = mix(vec2(0., .07), vec2(0., .07), wide);
  vec2 homeR = mix(vec2(.98*asp, .425), vec2(.70*asp, .47), wide);
  vec2 chatC = vec2(0., .06);
  vec2 chatR = mix(vec2(1.1*asp, .62), vec2(.40*asp, .95), wide);
  float home = smoothstep(.62, 1.32, length((q - homeC) / homeR));
  float chat = smoothstep(.72, 1.45, length((q - chatC) / chatR));
  float page = mix(home, chat, uChat);
  float tile = smoothstep(uTile, uTile - .62, p.y + (w.x - .5)*.3);
  tile = mix(tile, .5 + .5*smoothstep(1.1, 0., p.y), step(1.5, uTile));
  float m = uTile > 0. ? tile : page;

  float heat = m * (.16 + f*.92 + uEnergy*.26);
  for (int i = 0; i < 4; i++) {
    float age = uRip[i].z;
    float d = distance(q + (w - .5)*.12, uRip[i].xy);
    float ring = exp(-pow((d - age*.75) * 6.5, 2.)) * exp(-age*1.5) * uRip[i].w;
    heat += ring * (.10 + .55*m);
  }
  heat *= 1. - uDim*.75;

  // The first two bands are dark and quiet, so they get less room than the bright ones
  heat = clamp(heat, 0., 1.);
  float x = (heat + .55*heat*(1. - heat)) * 7.;
  vec3 col = uPal[0];
  for (int i = 0; i < 7; i++) col = mix(col, uPal[i+1], smoothstep(float(i)+.12, float(i)+.92, x));
  col += (hash(gl_FragCoord.xy + fract(uTime)*61.) - .5) * .085;
  gl_FragColor = vec4(col, 1.);
}`;

export type Ripple = { x: number; y: number; age: number; strength: number };

export type Frame = {
  time: number;
  seed: number;
  colors: Float32Array; // 8 × rgb, 0…1
  energy?: number;
  chat?: number;
  tile?: number; // how high the heat rises from the bottom, 0 to 1. 2 fills the tile
  dim?: number;
  ripples?: Ripple[];
};

export function toColors(palette: Palette) {
  const out = new Float32Array(24);
  palette.forEach((hex, i) => {
    const n = parseInt(hex.slice(1), 16);
    out.set([(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255], i * 3);
  });
  return out;
}

// Returns null when WebGL isn't there; callers keep their CSS background
export function createThermal(canvas: HTMLCanvasElement, keep = false) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: keep });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, 'a');
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    res: at('uRes'), time: at('uTime'), seed: at('uSeed'), energy: at('uEnergy'), chat: at('uChat'),
    tile: at('uTile'), dim: at('uDim'), pal: at('uPal'), rip: at('uRip'),
  };
  const rip = new Float32Array(16);

  return function draw(width: number, height: number, frame: Frame) {
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform2f(u.res, width, height);
    gl.uniform1f(u.time, frame.time);
    gl.uniform1f(u.seed, frame.seed);
    gl.uniform1f(u.energy, frame.energy ?? 0);
    gl.uniform1f(u.chat, frame.chat ?? 0);
    gl.uniform1f(u.tile, frame.tile ?? 0);
    gl.uniform1f(u.dim, frame.dim ?? 0);
    gl.uniform3fv(u.pal, frame.colors);
    rip.fill(0);
    frame.ripples?.slice(-4).forEach((r, i) => rip.set([r.x, r.y, r.age, r.strength], i * 4));
    gl.uniform4fv(u.rip, rip);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

// What the page-wide field should be doing. The chat writes it, the canvas follows.
type FieldState = { palette: PaletteName; chat: boolean; busy: boolean };

let state: FieldState = { palette: 'pablo', chat: false, busy: false };
const listeners = new Set<(event: { ripple?: { x: number; y: number; strength: number } }) => void>();

export const field = {
  get: () => state,
  set(next: Partial<FieldState>) {
    state = { ...state, ...next };
    listeners.forEach((run) => run({}));
  },
  // Viewport pixels: the wave starts where the action happened
  ripple(x: number, y: number, strength = 1) {
    listeners.forEach((run) => run({ ripple: { x, y, strength } }));
  },
  on(run: (event: { ripple?: { x: number; y: number; strength: number } }) => void) {
    listeners.add(run);
    return () => void listeners.delete(run);
  },
};
