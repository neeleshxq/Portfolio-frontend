import { useEffect, useRef } from "react";
export default function HeroAurora({ theme }: { theme: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme); themeRef.current = theme;
  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false })!;
    const VERT = "attribute vec2 a_pos;\nvoid main() { gl_Position = vec4(a_pos, 0.0, 1.0); }";
    const FRAG = `precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_dark;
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
  for (int i = 0; i < 5; i++) {
    v += amp * noise(p);
    p = rot * p * 2.03 + vec2(11.3, 7.7);
    amp *= 0.52;
  }
  return v;
}
float curtain(vec2 p, float baseY, float seed, float t) {
  float warp = fbm(vec2(p.x * 0.85 + seed, t * 0.055 + seed * 1.7));
  float warp2 = fbm(vec2(p.x * 0.38 - seed, t * 0.035 - seed));
  float centre = baseY + (warp - 0.5) * 0.52 + (warp2 - 0.5) * 0.34;
  float d = p.y - centre;
  float body = d < 0.0 ? exp(d * 7.5) : exp(-d * 2.1);
  float patches = 0.45 + 0.85 * fbm(vec2(p.x * 0.7 + seed * 2.3, t * 0.045 + seed));
  float breathe = 0.82 + 0.18 * sin(t * 0.22 + seed * 4.0);
  return body * patches * breathe;
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = u_time;
  vec2 q = vec2(
    fbm(p * 1.15 + vec2(0.0, t * 0.03)),
    fbm(p * 1.15 + vec2(5.2, 1.3 - t * 0.025))
  );
  vec2 wp = p + (q - 0.5) * 0.42;
  float cGreen  = curtain(wp, 0.66, 0.0, t);
  float cTeal   = curtain(wp, 0.50, 3.7, t * 0.9);
  float cViolet = curtain(wp, 0.34, 7.9, t * 0.8);
  vec3 darkBg     = vec3(0.016, 0.027, 0.039);
  vec3 darkGreen  = vec3(0.13, 0.95, 0.50);
  vec3 darkTeal   = vec3(0.08, 0.85, 0.78);
  vec3 darkViolet = vec3(0.49, 0.30, 1.00);
  vec3 darkCol = darkBg
    + darkGreen  * cGreen  * 0.62
    + darkTeal   * cTeal   * 0.50
    + darkViolet * cViolet * 0.52;
  float vig = smoothstep(1.25, 0.35, length(uv - vec2(0.5, 0.55)));
  darkCol *= 0.72 + 0.38 * vig;
  vec3 lightBg     = vec3(0.969, 0.973, 0.949);
  vec3 lightGreen  = vec3(0.32, 0.86, 0.44);
  vec3 lightTeal   = vec3(0.20, 0.78, 0.74);
  vec3 lightViolet = vec3(0.60, 0.46, 0.96);
  vec3 lightCol = lightBg
    - (vec3(1.0) - lightGreen)  * min(cGreen, 1.0)  * 0.58
    - (vec3(1.0) - lightTeal)   * min(cTeal, 1.0)   * 0.48
    - (vec3(1.0) - lightViolet) * min(cViolet, 1.0) * 0.42;
  darkCol = darkCol / (1.0 + darkCol * 0.18);
  vec3 col = mix(lightCol, darkCol, u_dark);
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
    let darkMix = themeRef.current === "dark" ? 1 : 0, raf = 0;
    const parent = canvas.parentElement!;
    const resize = () => { const dpr = Math.min(window.devicePixelRatio || 1, 1.5); const r = parent.getBoundingClientRect(); canvas.width = Math.max(1, Math.round(r.width * dpr)); canvas.height = Math.max(1, Math.round(r.height * dpr)); gl.viewport(0, 0, canvas.width, canvas.height); };
    resize(); window.addEventListener("resize", resize);
    const start = performance.now();
    const loop = () => {
      darkMix += ((themeRef.current === "dark" ? 1 : 0) - darkMix) * 0.14;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (performance.now() - start) / 1000);
      gl.uniform1f(uDark, darkMix);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="hero-aurora" aria-hidden="true" />;
}
