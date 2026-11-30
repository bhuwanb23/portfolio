import { useEffect, useRef } from "react";
import { mouse } from "../hooks/useMouse";
import { useTheme } from "../hooks/useTheme";

const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;

const FRAG = `
precision highp float;
uniform vec2 r; uniform float t; uniform vec2 m;
uniform vec3 bg; uniform vec3 c1; uniform vec3 c2; uniform vec3 fg; uniform float k;

float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  float a = hash(i), b = hash(i+vec2(1.,0.)), c = hash(i+vec2(0.,1.)), d = hash(i+vec2(1.,1.));
  vec2 u = f*f*(3.-2.*f);
  return mix(a,b,u.x) + (c-a)*u.y*(1.-u.x) + (d-b)*u.x*u.y;
}
float fbm(vec2 p){
  float v = 0., a = .5;
  mat2 rot = mat2(.8,-.6,.6,.8);
  for(int i=0;i<5;i++){ v += a*noise(p); p = rot*p*2.02; a *= .5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / r;
  float s = min(r.x, r.y);
  vec2 p = (gl_FragCoord.xy - .5*r)/s;
  vec2 mm = (m*r - .5*r)/s;
  float d = length(p - mm);

  // mouse repels / bends the field
  p += normalize(p-mm+1e-4) * .09 * exp(-d*d*5.);

  vec2 q = vec2(fbm(p*1.4 + vec2(0., t*.07)), fbm(p*1.4 + vec2(5.2,1.3) - t*.05));
  vec2 w = vec2(fbm(p*1.6 + 3.*q + vec2(1.7,9.2) + .12*t), fbm(p*1.6 + 3.*q + vec2(8.3,2.8) + .1*t));
  float f = fbm(p*1.3 + 3.2*w);
  f += exp(-d*d*7.) * .28;

  vec3 col = bg;
  col = mix(col, c1, smoothstep(.38,.92,f) * k);
  col = mix(col, c2, smoothstep(.25,.75,w.x) * smoothstep(.28,.85,f) * k * .95);

  // topographic contour lines
  float ln = abs(fract(f*13.) - .5);
  float line = smoothstep(.465, .5, ln);
  col = mix(col, fg, line * .09 * smoothstep(.25,.7,f));

  // fade to page background toward the bottom + edges
  float fade = smoothstep(.0, .5, uv.y);
  col = mix(bg, col, fade);
  gl_FragColor = vec4(col, 1.);
}`;

type V3 = [number, number, number];
const palettes: Record<"dark" | "light", { bg: V3; c1: V3; c2: V3; fg: V3; k: number }> = {
  dark: { bg: [0.031, 0.031, 0.039], c1: [1.0, 0.36, 0.14], c2: [0.42, 0.36, 1.0], fg: [1, 1, 1], k: 0.55 },
  light: { bg: [0.953, 0.941, 0.914], c1: [1.0, 0.56, 0.36], c2: [0.62, 0.56, 1.0], fg: [0, 0, 0], k: 0.82 },
};

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const target = useRef(palettes[theme]);
  target.current = palettes[theme];

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uR = U("r"), uT = U("t"), uM = U("m"), uBg = U("bg"), uC1 = U("c1"), uC2 = U("c2"), uFg = U("fg"), uK = U("k");

    const cur = { ...palettes[theme], bg: [...palettes[theme].bg] as V3, c1: [...palettes[theme].c1] as V3, c2: [...palettes[theme].c2] as V3, fg: [...palettes[theme].fg] as V3 };
    const sm = { x: 0.5, y: 0.5 };

    const scale = 0.55;
    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = Math.max(2, Math.floor(w * scale));
      canvas.height = Math.max(2, Math.floor(h * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(canvas);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now();
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const tg = target.current;
      cur.bg = [...tg.bg] as V3; // snap: must always match page background
      (["c1", "c2", "fg"] as const).forEach((key) => {
        for (let i = 0; i < 3; i++) cur[key][i] = lerp(cur[key][i], tg[key][i], 0.08);
      });
      cur.k = lerp(cur.k, tg.k, 0.08);
      sm.x = lerp(sm.x, mouse.x, 0.05);
      sm.y = lerp(sm.y, 1 - mouse.y, 0.05);
      const time = reduce ? 10 : (performance.now() - start) / 1000;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, time);
      gl.uniform2f(uM, sm.x, sm.y);
      gl.uniform3fv(uBg, cur.bg);
      gl.uniform3fv(uC1, cur.c1);
      gl.uniform3fv(uC2, cur.c2);
      gl.uniform3fv(uFg, cur.fg);
      gl.uniform1f(uK, cur.k);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />;
}
