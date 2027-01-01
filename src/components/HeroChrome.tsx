import { useEffect, useRef } from "react";

export default function HeroChrome({ theme }: { theme: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;
  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { alpha: true })!;
    const vs = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
    const fs = `precision highp float;varying vec2 v;uniform float t;uniform vec2 m;uniform float dark;uniform float u_strength;uniform vec2 res;
float hash(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 q){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(q);q=q*2.03+11.7;a*=.5;}return s;}
void main(){
 vec2 uv=v; float aspect=res.x/res.y;
 vec2 p=vec2(uv.x*aspect,uv.y);
 vec2 mp=vec2(m.x*aspect,m.y);
 float d=length(p-mp);
 float ripple=sin(d*30.0-t*4.5)*exp(-d*3.0)*0.16*u_strength;
 float bulge=exp(-d*d*5.0)*0.38*u_strength;
 vec2 dir=(p-mp)/max(d,1e-4);
 vec2 q=p*1.35+vec2(fbm(p*1.35+t*.03),fbm(p*1.35+5.2-t*.025))*1.2+dir*(ripple+bulge*.3);
 vec2 r=q+vec2(fbm(q+t*.02),fbm(q+3.7-t*.018))*1.1;
 float h=fbm(r*1.35);
 float env=fbm(p*1.1-t*.015);
 vec2 refl=vec2(fbm(r*2.+1.3),fbm(r*2.+7.9));
 float flow=h*3.6+env*2.6+refl.x*0.8;
 float band=0.5+0.5*sin(flow*6.28318);
 float chrome=band;
 float ridge=pow(band,6.);
 float spec=pow(smoothstep(.7,1.,band),2.);
 vec3 darkCol=mix(vec3(0.012,0.02,0.024),vec3(0.1,0.14,0.15),chrome);
 darkCol+=vec3(0.75,0.82,0.8)*smoothstep(0.78,0.99,chrome)*0.85;
 darkCol+=vec3(.05,.18,.16)*pow(chrome,2.)*.5;
 darkCol+=vec3(.714,.953,.42)*(ridge*0.1+spec*0.35);
 float vig=smoothstep(1.15,.25,length(uv-.5));
 darkCol*=0.62+0.48*vig;
 vec3 lightCol=mix(vec3(0.78,0.83,0.79),vec3(1.),chrome);
 lightCol=mix(lightCol,vec3(0.42,0.48,0.44),smoothstep(0.78,0.99,chrome)*0.55);
 lightCol+=vec3(.30,.49,.10)*(ridge*0.06+spec*0.12);
 vec3 col=mix(lightCol,darkCol,dark);
 col+=vec3(.714,.953,.42)*exp(-d*d*6.)*0.08*u_strength*dark;
 gl_FragColor=vec4(col,1.);
}`;
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog); gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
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
      gl.uniform1f(u("t"), t); gl.uniform2f(u("m"), mx, my);
      gl.uniform1f(u("dark"), darkMix); gl.uniform1f(u("u_strength"), strength);
      gl.uniform2f(u("res"), canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); parent.removeEventListener("pointermove", onMove); window.removeEventListener("resize", resize); };
  }, []);
  return (<><canvas ref={ref} className="hero-chrome" aria-hidden="true" /><div className="chrome-shade" aria-hidden="true" /></>);
}
