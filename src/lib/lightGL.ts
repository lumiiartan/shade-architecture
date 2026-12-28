/**
 * Blends a day render into its dusk twin on the GPU. The daylight falls first,
 * then the lamps come on one area at a time. A plain crossfade would do both at once.
 */
const vert = `attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
const frag = `precision mediump float;varying vec2 v;uniform sampler2D a,b,m;uniform float t,k;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=texture2D(a,v).rgb,e=texture2D(b,v).rgb;
vec3 low=min(e,d*vec3(.52,.6,.7));
vec3 c=mix(d,low,smoothstep(0.,.62,t));
float s=.42+n(v*vec2(13.,8.))*.34;
c=mix(c,e,smoothstep(s,s+.2,t));
float g=k>.5?texture2D(m,v).r:1.;gl_FragColor=vec4(c*g,g);}`;

export type LightGL = { draw(t: number): void; resize(): void; destroy(): void };

export function createLightGL(canvas: HTMLCanvasElement, day: HTMLImageElement, dusk: HTMLImageElement, mask?: HTMLImageElement): LightGL | null {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vert));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  [day, dusk, mask].forEach((img, i) => {
    if (!img) return;
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.uniform1i(gl.getUniformLocation(prog, "abm"[i]), i);
  });
  gl.uniform1f(gl.getUniformLocation(prog, "k"), mask ? 1 : 0);
  const ut = gl.getUniformLocation(prog, "t");
  let last = 0;

  const api: LightGL = {
    draw(t) {
      last = t;
      gl.uniform1f(ut, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    resize() {
      const w = Math.min(day.naturalWidth || 2400, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
      const h = Math.round((w * canvas.clientHeight) / Math.max(1, canvas.clientWidth));
      if (!w || (canvas.width === w && canvas.height === h)) return;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      api.draw(last);
    },
    destroy() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
  api.resize();
  return api;
}

export const loaded = (img: HTMLImageElement) =>
  img.complete && img.naturalWidth ? img.decode().catch(() => {}) : new Promise<void>((r) => { img.addEventListener("load", () => r(), { once: true }); img.addEventListener("error", () => r(), { once: true }); });
