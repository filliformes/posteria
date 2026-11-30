// Palinopsia's shared multisample buffer assumes one composition size. Posteria can run two
// engines at different sizes (background and middle), so it keeps one buffer per size instead
// of rebuilding the single one twice a frame. Same interface as engine/sharedMsaa.ts.
export interface Msaa { gl: WebGL2RenderingContext; gen: number; w: number; h: number; fbo: WebGLFramebuffer; rb: WebGLRenderbuffer[]; samples: number }
const bufs = new Map<string, Msaa>()
let users = 0
export function acquireMsaa(): void { users++ }
export function msaaBuffer(gl: WebGL2RenderingContext, w: number, h: number): Msaa {
  const key = w + 'x' + h; const have = bufs.get(key)
  if (have && have.gl === gl) return have
  const samples = Math.max(1, Math.min(4, (gl.getParameter(gl.MAX_SAMPLES) as number) || 4))
  const fbo = gl.createFramebuffer()!, c = gl.createRenderbuffer()!, ds = gl.createRenderbuffer()!
  gl.bindRenderbuffer(gl.RENDERBUFFER, c); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.RGBA8, w, h)
  gl.bindRenderbuffer(gl.RENDERBUFFER, ds); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH24_STENCIL8, w, h)
  gl.bindRenderbuffer(gl.RENDERBUFFER, null)
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c)
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, ds)
  gl.bindFramebuffer(gl.FRAMEBUFFER, null)
  const m: Msaa = { gl, gen: 0, w, h, fbo, rb: [c, ds], samples }
  bufs.set(key, m); while (bufs.size > 3) { const [k, old] = bufs.entries().next().value!; free(old); bufs.delete(k) }
  return m
}
function free(m: Msaa) { m.gl.deleteFramebuffer(m.fbo); for (const r of m.rb) m.gl.deleteRenderbuffer(r) }
export function releaseMsaa(gl: WebGL2RenderingContext): void {
  users = Math.max(0, users - 1)
  if (!users) { for (const m of bufs.values()) if (m.gl === gl) free(m); bufs.clear() }
}
