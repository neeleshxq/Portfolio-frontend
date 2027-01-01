import { useEffect, useRef } from "react";

export default function HeroChrome({ theme }: { theme: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;
  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { alpha: true })!;
    const vs = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
    const fs = `precision highp float;varying vec2 v;uniform float t;uniform vec2 m;uniform float dark;uniform vec2 res;
float hash(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 q){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(q);q=q*2.03+11.7;a*=.5;}return s;}
void main(){
 vec2 uv=v; vec2 asp=vec2(res.x/res.y,1.);
 vec2 q=uv*asp;
 float d=length((uv-m)*asp);
 float ripple=sin(d*28.-t*3.)*exp(-d*4.5)*.12;
 vec2 warp=vec2(fbm(q*2.2+t*.05),fbm(q*2.2+5.2-t*.04));
 vec2 p=q+(warp-.5)*1.4+ripple*normalize(uv-m+1e-4);
 float n=fbm(p*3.);
 float chrome=smoothstep(.25,.85,n);
 float spec=pow(smoothstep(.55,.95,fbm(p*4.+2.)),3.);
 vec3 darkCol=mix(vec3(.016,.027,.039),vec3(.55,.62,.68),chrome*.55)+spec*vec3(.35);
 darkCol+=vec3(.10,.35,.55)*pow(chrome,3.)*.35+vec3(.45,.25,.05)*pow(1.-chrome,3.)*.18;
 vec3 lightCol=mix(vec3(.969,.973,.949),vec3(.72,.76,.74),chrome*.6)-spec*vec3(.12);
 lightCol+=vec3(.05,.12,.18)*pow(chrome,3.)*.25+vec3(.18,.10,.02)*pow(1.-chrome,3.)*.12;
 vec3 col=mix(lightCol,darkCol,dark);
 float centreShade=smoothstep(.75,.15,length(uv-vec2(.5,.45)));
 col=mix(col,col*(dark>.5?.72:1.04),centreShade*.55);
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
    let mx = .5, my = .5, tx = .5, ty = .5, raf = 0;
    const parent = canvas.parentElement!;
    const onMove = (e: PointerEvent) => { const r = parent.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = 1 - (e.clientY - r.top) / r.height; };
    parent.addEventListener("pointermove", onMove);
    const resize = () => { const r = parent.getBoundingClientRect(); canvas.width = r.width; canvas.height = r.height; gl.viewport(0, 0, canvas.width, canvas.height); };
    resize(); window.addEventListener("resize", resize);
    const start = performance.now();
    const loop = () => {
      const t = (performance.now() - start) / 1000;
      if (!window.matchMedia("(hover:hover)").matches) { tx = .5 + Math.sin(t * .35) * .28; ty = .5 + Math.cos(t * .27) * .22; }
      mx += (tx - mx) * .06; my += (ty - my) * .06;
      gl.uniform1f(u("t"), t); gl.uniform2f(u("m"), mx, my);
      gl.uniform1f(u("dark"), themeRef.current === "dark" ? 1 : 0);
      gl.uniform2f(u("res"), canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); parent.removeEventListener("pointermove", onMove); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="hero-chrome" aria-hidden="true" />;
}
