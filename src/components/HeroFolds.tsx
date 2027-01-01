import { useEffect, useRef } from "react";
export default function HeroFolds({ theme }: { theme: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme); themeRef.current = theme;
  useEffect(() => {
    const canvas = ref.current!;
    const section = canvas.parentElement!;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false })!;
    const VERT = "attribute vec2 a_pos;\nvoid main() { gl_Position = vec4(a_pos, 0.0, 1.0); }";
    const FRAG = `precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_dark;
uniform vec2 u_vel;
uniform vec4 u_trail[64];
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.55;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += amp * noise(p);
    p = rot * p * 2.03 + vec2(11.3, 7.7);
    amp *= 0.52;
  }
  return v;
}
float trailMask(vec2 uv) {
  float aspect = u_res.x / u_res.y;
  vec2 q = vec2(uv.x * aspect, uv.y);
  float m = 0.0;
  for (int i = 0; i < 64; i++) {
    vec4 pt = u_trail[i];
    if (pt.w > 0.001) {
      vec2 c = vec2(pt.x * aspect, pt.y);
      vec2 d = q - c;
      float a = pt.w * exp(-dot(d, d) / (2.0 * pt.z * pt.z));
      m = 1.0 - (1.0 - m) * (1.0 - clamp(a, 0.0, 1.0));
    }
  }
  return smoothstep(0.015, 0.92, m);
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  float t = u_time * 0.4;
  vec2 p = vec2(uv.x * aspect, uv.y) / 0.9;
  float mask = trailMask(uv);
  vec2 wp = p + u_vel * mask * 0.045
          + vec2(noise(p * 1.4 + t * 0.3), noise(p * 1.4 + 7.0 - t * 0.25)) * mask * 0.035;
  vec3 bgDark = vec3(0.043, 0.051, 0.063);
  vec3 bgLight = vec3(0.969, 0.973, 0.961);
  vec2 nrm = vec2(0.616, 0.788);
  vec2 dirv = vec2(0.788, -0.616);
  float along = dot(wp, dirv);
  float warp = (fbm(vec2(along * 0.9, dot(wp, nrm) * 0.35) + vec2(t * 0.16, -t * 0.10)) - 0.5) * 1.5
             + (noise(vec2(along * 2.2, t * 0.22)) - 0.5) * 0.35;
  float s = dot(wp, nrm) * 11.0 + warp;
  float ph = s * 6.28318;
  float base = 0.5 + 0.5 * sin(ph);
  float slope = cos(ph);
  float lum = pow(base, 2.6) * 0.62 + pow(base, 14.0) * 0.75;
  lum *= 0.72 + 0.55 * fbm(vec2(along * 0.8 + 3.1, dot(wp, nrm) * 0.5 - t * 0.08));
  float crest = pow(base, 5.0);
  float blueSide = crest * smoothstep(0.05, 0.85, slope);
  float amberSide = crest * smoothstep(0.05, 0.85, -slope);
  vec3 fringe = vec3(0.10, 0.38, 1.00) * blueSide * 0.34
           + vec3(0.25, 0.85, 1.00) * blueSide * 0.12
           + vec3(1.00, 0.52, 0.14) * amberSide * 0.30;
  lum += (hash(gl_FragCoord.xy) - 0.5) * 0.05;
  lum = clamp(lum, 0.0, 1.15);
  vec3 darkPattern = mix(vec3(0.0902), vec3(0.93, 0.95, 0.97), pow(clamp(lum, 0.0, 1.0), 1.15)) + fringe;
  float lc = clamp(lum, 0.0, 1.0);
  vec3 lightPattern = mix(vec3(0.565, 0.659, 0.620), vec3(0.973, 0.980, 0.941), pow(lc, 0.85));
  lightPattern = mix(lightPattern, vec3(0.435, 0.612, 0.675), clamp(blueSide, 0.0, 1.0) * 0.42);
  lightPattern = mix(lightPattern, vec3(0.914, 0.706, 0.494), clamp(amberSide, 0.0, 1.0) * 0.42);
  vec3 pattern = mix(lightPattern, darkPattern, u_dark);
  vec3 bg = mix(bgLight, bgDark, u_dark);
  vec3 col = mix(bg, pattern, mask);
  gl_FragColor = vec4(col, 1.0);
}`;
    const compile = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog); gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uDark = gl.getUniformLocation(prog, "u_dark");
    const uVel = gl.getUniformLocation(prog, "u_vel");
    const uTrail = gl.getUniformLocation(prog, "u_trail[0]");
    const MAX_POINTS = 64, TRAIL_LIFE = 950;
    let points: {x:number;y:number;t0:number;r:number}[] = [];
    let last: {x:number;y:number}|null = null, lastTime = 0;
    let vel = { x: 0, y: 0 };
    let darkMix = themeRef.current === "dark" ? 1 : 0, raf = 0;
    const resize = () => { const r = canvas.getBoundingClientRect(); canvas.width = Math.max(1, Math.round(r.width)); canvas.height = Math.max(1, Math.round(r.height)); gl.viewport(0, 0, canvas.width, canvas.height); };
    resize(); window.addEventListener("resize", resize);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);
    const stamp = (clientX: number, clientY: number) => {
      const now = performance.now();
      const rect = canvas.getBoundingClientRect();
      const px = clientX - rect.left, py = clientY - rect.top;
      if (px < 0 || px > rect.width || py < 0 || py > rect.height) { last = null; return; }
      if (!last) { last = { x: px, y: py }; lastTime = now; return; }
      const dx = px - last.x, dy = py - last.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 3) return;
      const dt = Math.max(8, now - lastTime);
      const speed = dist / dt * 1000;
      const radius = Math.min(0.17, 0.085 + speed * 0.000045);
      vel.x = dx / dist * Math.min(1, speed / 1400);
      vel.y = -dy / dist * Math.min(1, speed / 1400);
      const steps = Math.max(1, Math.min(24, Math.floor(dist / 13)));
      for (let k = 1; k <= steps; k++) {
        const f = k / steps;
        points.push({ x: (last.x + dx*f)/rect.width, y: 1 - (last.y + dy*f)/rect.height, t0: now, r: radius });
      }
      if (points.length > MAX_POINTS) points.splice(0, points.length - MAX_POINTS);
      last = { x: px, y: py }; lastTime = now;
    };
    const onMove = (e: PointerEvent) => stamp(e.clientX, e.clientY);
    const onDown = (e: PointerEvent) => { last = null; stamp(e.clientX, e.clientY); };
    const release = () => { last = null; };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    section.addEventListener("pointerup", release);
    section.addEventListener("pointercancel", release);
    section.addEventListener("pointerleave", release);
    const trailData = new Float32Array(MAX_POINTS * 4);
    const start = performance.now();
    const loop = () => {
      const now = performance.now();
      darkMix += ((themeRef.current === "dark" ? 1 : 0) - darkMix) * 0.10;
      vel.x *= 0.92; vel.y *= 0.92;
      points = points.filter(pt => now - pt.t0 < TRAIL_LIFE);
      trailData.fill(0);
      const n = Math.min(MAX_POINTS, points.length);
      for (let i = 0; i < n; i++) {
        const pt = points[points.length - 1 - i];
        const age = (now - pt.t0) / TRAIL_LIFE;
        const fade = Math.pow(Math.max(0, 1 - age), 1.7);
        trailData[i*4] = pt.x; trailData[i*4+1] = pt.y; trailData[i*4+2] = pt.r; trailData[i*4+3] = 1.5 * fade;
      }
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - start) / 1000 + 13.7);
      gl.uniform1f(uDark, darkMix);
      gl.uniform2f(uVel, vel.x, vel.y);
      gl.uniform4fv(uTrail, trailData);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); resizeObserver.disconnect(); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerdown", onDown); section.removeEventListener("pointerup", release); section.removeEventListener("pointercancel", release); section.removeEventListener("pointerleave", release); };
  }, []);
  return <canvas ref={ref} className="hero-aurora" aria-hidden="true" />;
}
