/* Image analysis + WebGL renderer for the home "fly-through" hero.
   Every photo is analysed in the browser: the sky is found by flood-filling from the top
   edge until it hits an edge, so the headline can sit *behind* the mountains, and a rough
   depth map is derived from the skyline for the fly-through parallax. Works with any photo. */

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

export const loadImage = (src: string) => new Promise<HTMLImageElement>((res, rej) => {
  const im = new Image();
  im.decoding = 'async';
  im.onload = () => res(im);
  im.onerror = rej;
  im.src = src;
});

const canvas = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

export type SceneData = {
  img: HTMLImageElement;
  w: number;
  h: number;
  mask: HTMLCanvasElement;
  depth: HTMLCanvasElement;
  fog: [number, number, number];
  cols: Float32Array;
};

/* Returns { img, w, h, mask, depth, fog, cols } */
export function analyse(img: HTMLImageElement): SceneData {
  const w = img.naturalWidth, h = img.naturalHeight;

  // 1. edge map on a small softened copy (keep light — runs on main thread)
  const AW = 280, AH = Math.round((AW * h) / w);
  const a = canvas(AW, AH).getContext('2d', { willReadFrequently: true })!;
  a.filter = 'blur(1.2px)';
  a.drawImage(img, 0, 0, AW, AH);
  const px = a.getImageData(0, 0, AW, AH).data;
  const edge = new Uint8Array(AW * AH);
  for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) {
    const i = (y * AW + x) * 4, r = x < AW - 1 ? i + 4 : i, d = y < AH - 1 ? i + AW * 4 : i;
    const gx = Math.abs(px[i] - px[r]) + Math.abs(px[i + 1] - px[r + 1]) + Math.abs(px[i + 2] - px[r + 2]);
    const gy = Math.abs(px[i] - px[d]) + Math.abs(px[i + 1] - px[d + 1]) + Math.abs(px[i + 2] - px[d + 2]);
    // softer clouds must not become walls or the sky fill stops early and the word tears
    if (Math.max(gx, gy) > 22) edge[y * AW + x] = 1;
  }
  // thicken edges by one pixel so the fill can't leak through hairline gaps
  const wall = new Uint8Array(AW * AH);
  for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) {
    let hit = 0;
    for (let dy = -1; dy <= 1 && !hit; dy++) for (let dx = -1; dx <= 1; dx++) {
      const yy = y + dy, xx = x + dx;
      if (yy >= 0 && yy < AH && xx >= 0 && xx < AW && edge[yy * AW + xx]) { hit = 1; break; }
    }
    wall[y * AW + x] = hit;
  }

  // 2. sky = everything reachable from the top row without crossing an edge
  const sky = new Uint8Array(AW * AH), stack: number[] = [];
  for (let x = 0; x < AW; x++) if (!wall[x]) { sky[x] = 1; stack.push(x); }
  while (stack.length) {
    const i = stack.pop()!; const y = (i / AW) | 0, x = i - y * AW;
    const n = [x > 0 ? i - 1 : -1, x < AW - 1 ? i + 1 : -1, y > 0 ? i - AW : -1, y < AH - 1 ? i + AW : -1];
    for (const j of n) if (j >= 0 && !sky[j] && !wall[j]) { sky[j] = 1; stack.push(j); }
  }

  // 3. mask texture (white = sky), slightly feathered
  const small = canvas(AW, AH), sc = small.getContext('2d')!, sd = sc.createImageData(AW, AH);
  for (let i = 0; i < sky.length; i++) { const v = sky[i] ? 255 : 0; sd.data[i * 4] = sd.data[i * 4 + 1] = sd.data[i * 4 + 2] = v; sd.data[i * 4 + 3] = 255; }
  sc.putImageData(sd, 0, 0);
  const MW = 512, MH = Math.round((MW * h) / w);
  const mask = canvas(MW, MH), mc = mask.getContext('2d')!;
  mc.fillStyle = '#000'; mc.fillRect(0, 0, MW, MH);
  mc.filter = 'blur(0.6px)'; mc.drawImage(small, 0, 0, MW, MH);

  // 4. skyline per column (fraction from the top where land starts)
  const cols = new Float32Array(256);
  for (let c = 0; c < 256; c++) {
    const x = Math.min(AW - 1, Math.floor(((c + 0.5) / 256) * AW));
    let y = 0;
    while (y < AH && sky[y * AW + x]) y++;
    cols[c] = y / AH;
  }

  // 5. depth: 0 for sky, rising towards 1 at the bottom of the frame (closest ground)
  const depth = canvas(64, 36), dc = depth.getContext('2d')!, dd = dc.createImageData(64, 36);
  for (let y = 0; y < 36; y++) for (let x = 0; x < 64; x++) {
    const sl = cols[Math.min(255, Math.floor(((x + 0.5) / 64) * 256))], fy = (y + 0.5) / 36;
    const land = fy > sl ? Math.pow(clamp((fy - sl) / Math.max(0.2, 1 - sl)), 1.3) : 0;
    const v = fy > sl ? (0.08 + 0.92 * land) * 255 : 0, i = (y * 64 + x) * 4;
    dd.data[i] = dd.data[i + 1] = dd.data[i + 2] = v; dd.data[i + 3] = 255;
  }
  dc.putImageData(dd, 0, 0);

  // 6. fog colour: a brightened version of the upper sky
  const f = canvas(16, 9).getContext('2d', { willReadFrequently: true })!;
  f.drawImage(img, 0, 0, 16, 9);
  const fp = f.getImageData(0, 0, 16, 4).data;
  let r = 0, g = 0, b = 0;
  for (let i = 0; i < fp.length; i += 4) { r += fp[i]; g += fp[i + 1]; b += fp[i + 2]; }
  const cnt = fp.length / 4, tone = (v: number) => clamp((v / cnt / 255) * 0.35 + 0.68);

  return { img, w, h, mask, depth, fog: [tone(r), tone(g), tone(b)], cols };
}

/* ---------------- shaders ---------------- */
const VERT = `attribute vec2 aPos;varying vec2 vUv;void main(){vUv=vec2(aPos.x*.5+.5,.5-aPos.y*.5);gl_Position=vec4(aPos,0.,1.);}`;

// all uv maths is top-down (y=0 at the top) to match the canvas/analysis coordinates
const FRAG = `precision highp float;
varying vec2 vUv;
uniform vec2 uRes, uMouse;
uniform float uTime, uFly, uMix, uLift, uDepthAmt;
uniform sampler2D tImgA, tSkyA, tDepA, tTxtA, tImgB, tSkyB, tDepB, tTxtB;
uniform vec2 uSizeA, uSizeB, uFitA, uFitB;
uniform vec3 uFogA, uFogB;

float rnd(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5453); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(rnd(i), rnd(i + vec2(1., 0.)), f.x), mix(rnd(i + vec2(0., 1.)), rnd(i + vec2(1., 1.)), f.x), f.y);
}
float clouds(vec2 p){ float s = 0., amp = .5; for (int i = 0; i < 5; i++){ s += amp * vnoise(p); p = p * 2.07 + vec2(11.7, 5.3); amp *= .5; } return s; }

// screen uv -> image uv for an object-fit: cover image, with zoom (fit.x) and vertical shift (fit.y)
vec2 fitUv(vec2 s, vec2 size, vec2 fit){
  float sa = uRes.x / uRes.y, ia = size.x / size.y;
  vec2 k = sa > ia ? vec2(1., ia / sa) : vec2(sa / ia, 1.);
  return (s - .5) * k / fit.x + .5 + vec2(0., fit.y);
}

// outside the photo, hold a flat average of that edge so one pixel row is not stretched into stripes
vec3 photo(sampler2D img, sampler2D sky, vec2 uv){
  if (uv.x > .002 && uv.x < .998 && uv.y > .002 && uv.y < .998) return texture2D(img, uv).rgb;
  float y = clamp(uv.y, .004, .996);
  vec3 acc = vec3(0.);
  for (int i = 0; i < 8; i++) acc += texture2D(img, vec2((float(i) + .5) / 8., y)).rgb;
  return acc / 8.;
}

vec3 render(sampler2D img, sampler2D sky, sampler2D dep, sampler2D txt, vec2 size, vec2 fit,
            vec2 s, float zoom, float fly, float lift, vec3 fog, float txtOp){
  vec2 c = vec2(.5);
  vec2 par = uMouse * vec2(.03, -.022) * uDepthAmt;
  float d = .3; vec2 uv = s;
  // a few fixed-point steps so near ground zooms faster than far peaks
  for (int i = 0; i < 4; i++){
    vec2 q = c + (s - c) / (zoom * (1. + fly * (.22 + .45 * d)));
    q.y += lift * (d - .25) * .09 * uDepthAmt;
    uv = fitUv(q, size, fit) + par * (d - .28);
    d = uv.y < .002 ? 0. : pow(texture2D(dep, uv).r, .6);
  }
  vec3 col = photo(img, sky, uv);

  // light sharpen at rest, radial motion blur while flying
  vec2 px = 1. / size;
  vec3 ring = photo(img, sky, uv + vec2(px.x, 0.)) + photo(img, sky, uv - vec2(px.x, 0.)) + photo(img, sky, uv + vec2(0., px.y)) + photo(img, sky, uv - vec2(0., px.y));
  col = clamp(col + (col - ring * .25) * .65 * (1. - clamp(fly * 2., 0., 1.)), 0., 1.);
  float mb = smoothstep(.32, .8, fly);
  if (mb > .001){
    vec2 dir = uv - fitUv(c, size, fit); vec3 acc = col;
    for (int i = 1; i < 7; i++) acc += photo(img, sky, uv - dir * fly * .014 * float(i));
    col = mix(col, acc / 7., mb);
  }

  // headline: full in sky, soft ghost over land so the whole word stays readable
  float skyAmt = uv.y < .002 ? 1. : texture2D(sky, uv).r;
  float e = .0065;
  skyAmt = max(skyAmt, max(texture2D(sky, uv - vec2(0., e)).r, max(texture2D(sky, uv + vec2(e, -e * .5)).r, texture2D(sky, uv + vec2(-e, -e * .5)).r)));
  float lum = (col.r + col.g + col.b) * .333;
  float blueSky = smoothstep(0.02, 0.12, col.b - max(col.r, col.g));
  float cloudSky = smoothstep(0.72, 0.9, lum);
  skyAmt *= max(max(blueSky, cloudSky), smoothstep(0.5, 0.72, lum));
  vec2 tuv = c + (s - c) / (zoom * (1. + fly * .24)) - par * .16;
  tuv.y -= lift * .03 * uDepthAmt;
  vec4 t = texture2D(txt, tuv);
  float wordSky = smoothstep(.08, .28, skyAmt);
  float wordLand = (1. - wordSky) * .42; // faint through peaks so FAROE / WADI RUM still read
  col = mix(col, t.rgb, t.a * txtOp * max(wordSky, wordLand));

  // drifting haze, thicker on far layers and while flying
  float n = clouds(vec2(uv.x * 3. + uTime * .025, uv.y * 7. + uTime * .01));
  float haze = (1. - d) * .04 * n + fly * fly * .4 * n + fly * fly * d * .95;
  col = mix(col, fog, clamp(haze, 0., .65));

  // cloud streaks rushing past the edges
  vec2 r = (s - c) * vec2(uRes.x / uRes.y, 1.);
  float rad = length(r); vec2 dr = r / max(rad, .001);
  float streak = clouds(dr * 2.2 + vec2(3.1, 1.7) + dr * (rad * 3.5 - uTime * .3 - fly * 3.5));
  col = mix(col, fog, clamp(streak * smoothstep(.18, .85, rad) * fly * fly * 1.6, 0., .92));
  return col;
}

void main(){
  vec2 s = vUv;
  vec3 col = render(tImgA, tSkyA, tDepA, tTxtA, uSizeA, uFitA, s, 1., uFly, uLift, uFogA, 1. - uFly * .75);
  if (uMix > 0.){
    float k = 1. - pow(1. - uMix, 3.);
    vec3 nxt = render(tImgB, tSkyB, tDepB, tTxtB, uSizeB, uFitB, s, 1. + .5 * (1. - k), (1. - k) * .55, 0., uFogB, smoothstep(.45, 1., uMix));
    // cloudy dissolve with a bright fog seam
    float n = clouds(s * vec2(2.6, 1.8) + 7.3);
    float m = smoothstep(n - .14, n + .14, uMix * 1.35 - .2);
    float seam = 1. - abs(m * 2. - 1.);
    vec3 fog = mix(uFogA, uFogB, m);
    col = mix(col, nxt, m);
    col = mix(col, fog * 1.03, seam * .85);
    col = mix(col, fog, pow(sin(3.14159 * clamp(uMix * 1.15, 0., 1.)), 2.) * .5);
  }
  vec2 v = s - .5;
  col *= 1. - dot(v, v) * .35;
  gl_FragColor = vec4(col, 1.);
}`;

export type SceneSide = {
  data: SceneData;
  zoom: number;
  shift: number;
  tImg: WebGLTexture;
  tSky: WebGLTexture;
  tDep: WebGLTexture;
  tTxt: WebGLTexture;
};

export type DrawParams = {
  w: number;
  h: number;
  mx: number;
  my: number;
  time: number;
  fly: number;
  mix: number;
  lift: number;
  a: SceneSide;
  b: SceneSide;
};

export function createRenderer(cv: HTMLCanvasElement) {
  const gl = cv.getContext('webgl', { antialias: false, premultipliedAlpha: false, alpha: false });
  if (!gl) return null;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) throw new Error('createShader failed');
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.bindAttribLocation(prog, 0, 'aPos');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(prog)); return null; }
  gl.useProgram(prog);
  const U: Record<string, WebGLUniformLocation | null> = {};
  ['uRes', 'uMouse', 'uTime', 'uFly', 'uMix', 'uLift', 'uDepthAmt', 'uSizeA', 'uSizeB', 'uFitA', 'uFitB', 'uFogA', 'uFogB',
    'tImgA', 'tSkyA', 'tDepA', 'tTxtA', 'tImgB', 'tSkyB', 'tDepB', 'tTxtB'].forEach((n) => { U[n] = gl.getUniformLocation(prog, n); });
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const texture = (src: TexImageSource) => {
    const t = gl.createTexture();
    if (!t) throw new Error('createTexture failed');
    gl.bindTexture(gl.TEXTURE_2D, t);
    ([[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const)
      .forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    return t;
  };
  const bind = (name: string, tex: WebGLTexture, unit: number) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(U[name], unit); };

  return {
    gl, texture,
    resize(w: number, h: number) { gl.viewport(0, 0, w, h); },
    draw(p: DrawParams) {
      gl.useProgram(prog);
      gl.uniform2f(U.uRes, p.w, p.h);
      gl.uniform2f(U.uMouse, p.mx, p.my);
      gl.uniform1f(U.uTime, p.time);
      gl.uniform1f(U.uFly, p.fly);
      gl.uniform1f(U.uMix, p.mix);
      gl.uniform1f(U.uLift, p.lift);
      gl.uniform1f(U.uDepthAmt, 1);
      const sides: [string, SceneSide, number][] = [['A', p.a, 0], ['B', p.b, 4]];
      sides.forEach(([k, s, u]) => {
        gl.uniform2f(U['uSize' + k], s.data.w, s.data.h);
        gl.uniform2f(U['uFit' + k], s.zoom, s.shift);
        gl.uniform3f(U['uFog' + k], ...s.data.fog);
        bind('tImg' + k, s.tImg, u); bind('tSky' + k, s.tSky, u + 1); bind('tDep' + k, s.tDep, u + 2); bind('tTxt' + k, s.tTxt, u + 3);
      });
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}
