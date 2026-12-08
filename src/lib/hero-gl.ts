// Hero photo through WebGL2: drifting valley mist, depth parallax, slow push-in, fine grain.
const VERT = `#version 300 es
in vec2 p; out vec2 vUv;
void main(){ vUv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTex; uniform vec2 uRes, uImg, uMouse; uniform float uT, uScroll, uIn;

float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++){ v += a * n(p); p *= 2.02; a *= .5; } return v; }
float fbm2(vec2 p){ return .5 * n(p) + .25 * n(p * 2.02); }

void main(){
  // cover fit
  float ra = uRes.x / uRes.y, ia = uImg.x / uImg.y;
  vec2 uv = vUv;
  vec2 sc = ra > ia ? vec2(1., ia / ra) : vec2(ra / ia, 1.);
  uv = (uv - .5) * sc;
  // slow push-in on load + scroll
  float zoom = 1.08 - .06 * uIn + .05 * uScroll;
  uv /= zoom;
  // depth: lower in frame = closer = moves more
  float depth = smoothstep(.95, .1, vUv.y);
  uv += uMouse * vec2(.012, .008) * (.25 + depth);
  uv.y += uScroll * .04 * (1. - depth);
  uv += .5;
  // a breath of wind in the foreground grass
  uv.x += (n(vec2(uv.x * 8., uT * .6)) - .5) * .003 * depth;

  vec3 c = texture(uTex, uv).rgb;

  // drifting mist in the valley band
  vec2 mp = vec2(uv.x * 3. + uT * .025, uv.y * 6.);
  float m = fbm(mp + fbm2(mp * .7 - uT * .02));
  float band = smoothstep(.18, .42, vUv.y) * smoothstep(.72, .46, vUv.y);
  float mist = smoothstep(.45, .85, m) * band * .32;
  c = mix(c, vec3(.94, .94, .92), mist);

  // gentle light bloom from the cursor, like haze catching sun
  vec2 lm = (uMouse * .5 + .5);
  float glow = smoothstep(.6, 0., distance(vUv * vec2(ra, 1.), lm * vec2(ra, 1.)));
  c += vec3(1., .98, .94) * glow * .05;

  // grain + faint vignette
  float g = h(vUv * uRes + fract(uT) * 100.) - .5;
  c += g * .018;
  c *= mix(1., smoothstep(1.25, .35, length(vUv - .5)), .25);
  o = vec4(c, 1.);
}`;

export function heroGL(canvas: HTMLCanvasElement, imgEl: HTMLImageElement) {
  const gl = canvas.getContext('webgl2', { antialias: false, premultipliedAlpha: false });
  if (!gl) return null;
  const g = gl;
  const sh = (type: number, src: string) => { const s = g.createShader(type)!; g.shaderSource(s, src); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(s) || 'shader'); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const u = { res: U('uRes'), img: U('uImg'), mouse: U('uMouse'), t: U('uT'), scroll: U('uScroll'), in: U('uIn') };

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgEl);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.uniform2f(u.img, imgEl.naturalWidth, imgEl.naturalHeight);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let raf = 0;
  let scroll = 0, intro = 0, running = true;
  const t0 = performance.now();

  const size = () => {
    // the photo is soft and grainy: 1.25x is visually identical and shades ~60% fewer pixels than 2x
    const dpr = Math.min(devicePixelRatio, 1.25);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.res, canvas.width, canvas.height);
  };
  size();
  addEventListener('resize', size);
  let lastMove = performance.now(), lastDraw = 0;
  const onMove = (e: PointerEvent) => {
    lastMove = performance.now();
    mouse.tx = (e.clientX / innerWidth) * 2 - 1;
    mouse.ty = -((e.clientY / innerHeight) * 2 - 1);
  };
  addEventListener('pointermove', onMove, { passive: true });

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (!running) return;
    // full rate while the cursor moves, ~30fps once idle (the mist drifts slowly)
    if (now - lastMove > 1500 && now - lastDraw < 32) return;
    lastDraw = now;
    const t = (now - t0) / 1000;
    intro += (1 - intro) * 0.02;
    mouse.x += (mouse.tx - mouse.x) * 0.045;
    mouse.y += (mouse.ty - mouse.y) * 0.045;
    gl.uniform1f(u.t, t);
    gl.uniform1f(u.in, intro);
    gl.uniform1f(u.scroll, scroll);
    gl.uniform2f(u.mouse, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  raf = requestAnimationFrame(loop);
  canvas.classList.add('is-ready');
  return {
    setScroll: (v: number) => { scroll = v; },
    setRunning: (v: boolean) => { running = v; },
    destroy: () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', onMove); },
  };
}
