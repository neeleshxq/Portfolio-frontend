import { useEffect, useRef } from "react";

export default function HeroChrome({ theme }: { theme: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;
  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { alpha: true })!;
    const vs = `attribute vec2 a_pos;void main(){gl_Position=vec4(a_pos,0.0,1.0);}`;
    const fs = `precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_dark;
uniform vec2 u_mouse;
uniform float u_strength;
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
float heightAt(vec2 p) {
  float t = u_time;
  vec2 q = vec2(
    fbm(p * 1.35 + vec2(0.0, t * 0.022)),
    fbm(p * 1.35 + vec2(5.2, 1.3 - t * 0.019))
  );
  vec2 r = vec2(
    fbm(p * 1.35 + q * 1.9 + vec2(1.7, 9.2) + t * 0.015),
    fbm(p * 1.35 + q * 1.9 + vec2(8.3, 2.8) - t * 0.013)
  );
  float h = fbm(p * 1.35 + r * 2.2);
  float aspect = u_res.x / u_res.y;
  vec2 mp = vec2(u_mouse.x * aspect, u_mouse.y);
  float d = length(p - mp);
  float ripple = sin(d * 30.0 - t * 4.5) * exp(-d * 3.0) * 0.16 * u_strength;
  float bulge = exp(-d * d * 5.0) * 0.38 * u_strength;
  return h + ripple + bulge;
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float e = 0.014;
  float h = heightAt(p);
  float gx = (heightAt(p + vec2(e, 0.0)) - h) / e;
  float gy = (heightAt(p + vec2(0.0, e)) - h) / e;
  vec3 n = normalize(vec3(-gx * 0.32, -gy * 0.32, 1.0));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 refl = reflect(-viewDir, n);
  float env = refl.y * 0.5 + 0.5;
  float flow = h * 3.6 + env * 2.6 + refl.x * 0.8;
  float band = 0.5 + 0.5 * sin(flow * 6.28318);
  float chrome = smoothstep(0.08, 0.92, band);
  float ridge = pow(1.0 - abs(band * 2.0 - 1.0), 6.0);
  vec3 lightDir = normalize(vec3(-0.4, 0.7, 0.6));
  float spec = pow(max(dot(reflect(-lightDir, n), viewDir), 0.0), 60.0);
  vec3 green = vec3(0.71, 0.95, 0.42);
  vec3 darkCol = mix(vec3(0.012, 0.02, 0.024), vec3(0.1, 0.14, 0.15),
                     smoothstep(0.0, 0.55, chrome));
  darkCol = mix(darkCol, vec3(0.75, 0.82, 0.8),
                smoothstep(0.78, 0.99, chrome) * 0.85);
  darkCol += vec3(0.0, 0.09, 0.08) * smoothstep(0.3, 0.7, chrome) * (1.0 - chrome);
  darkCol += green * (ridge * 0.1 + spec * 0.35);
  vec3 lightCol = mix(vec3(0.78, 0.83, 0.79), vec3(1.0, 1.0, 1.0),
                      smoothstep(0.05, 0.6, chrome));
  lightCol = mix(lightCol, vec3(0.42, 0.48, 0.44),
                 smoothstep(0.72, 1.0, chrome) * 0.55);
  lightCol += vec3(0.3, 0.49, 0.1) * (ridge * 0.06 + spec * 0.18);
  float vig = smoothstep(1.3, 0.35, length(uv - vec2(0.5, 0.52)));
  darkCol *= 0.62 + 0.48 * vig;
  lightCol *= 0.94 + 0.06 * vig;
  vec3 col = mix(lightCol, darkCol, u_dark);
  vec2 mp = vec2(u_mouse.x * aspect, u_mouse.y);
  float md = length(p - mp);
  col += green * exp(-md * md * 4.0) * 0.08 * u_strength * (0.35 + 0.65 * u_dark);
  gl_FragColor = vec4(col, 1.0);
}`;
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog); gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    let mx = .5, my = .55, tx = .5, ty = .55, strength = .4, sTarget = .4, lastMove = 0, raf = 0, darkMix = themeRef.current === "dark" ? 1 : 0;
    const parent = canvas.parentElement!;
    const onMove = (e: PointerEvent) => { const r = parent.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = 1 - (e.clientY - r.top) / r.height; sTarget = 1; lastMove = performance.now(); };
    parent.addEventListener("pointermove", onMove);
    const resize = () => { const r = parent.getBoundingClientRect(); const dpr = Math.min(window.devicePixelRatio || 1, 1.25); canvas.width = r.width * dpr; canvas.height = r.height * dpr; gl.viewport(0, 0, canvas.width, canvas.height); };
    resize(); window.addEventListener("resize", resize);
    const start = performance.now();
    const loop = () => {
      const now = performance.now(); const t = (now - start) / 1000;
      if (now - lastMove > 3500) { tx = 0.5 + 0.28 * Math.sin(t * 0.35); ty = 0.55 + 0.18 * Math.sin(t * 0.53 + 1.3); sTarget = 0.4; }
      mx += (tx - mx) * 0.08; my += (ty - my) * 0.08;
      strength += (sTarget - strength) * 0.05;
      darkMix += ((themeRef.current === "dark" ? 1 : 0) - darkMix) * 0.08;
      gl.uniform1f(u("u_time"), t); gl.uniform2f(u("u_mouse"), mx, my);
      gl.uniform1f(u("u_dark"), darkMix); gl.uniform1f(u("u_strength"), strength);
      gl.uniform2f(u("u_res"), canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); parent.removeEventListener("pointermove", onMove); window.removeEventListener("resize", resize); };
  }, []);
  return (<><canvas ref={ref} className="hero-chrome" aria-hidden="true" /><div className="chrome-shade" aria-hidden="true" /></>);
}
