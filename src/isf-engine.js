// Posteria's shader engine: runs Palinopsia's ISF sources and effects in the browser.
//
// The ISF runtime is the `interactive-shader-format` package (ISC, Michael Feldstein),
// the same one Palinopsia runs. Three pieces are adapted from Palinopsia
// (GPL-3.0-or-later, Vincent Fillion / Filliformes):
//   - the texture bridge (src/renderer/src/engine/isfTextureBridge.ts): image inputs
//     fed from GL textures, bound at draw time, unknown inputs skipped, programs freed;
//   - the redirectable context (Compositor.ts makeRedirectableGL): the runtime's final
//     pass is sent into our own framebuffer instead of the canvas;
//   - the integrated phases (engine/phases.ts, imported as is): PH_ uniforms.
// Bundled by tools/build.mjs into docs/isf.js (global PISF).

import ISFRenderer from 'isf/ISFRenderer.js'
import { tickPhases } from 'pal/engine/phases.ts'

const TEX = '__posteriaTexture'
const handle = (texture, width, height) => ({ [TEX]: true, texture, width, height })

const quarantine = new WeakMap() // one VAO per context, where deletions can't reset the default VAO's attribute 0
function patchRuntime(blankFor) {
  const proto = ISFRenderer.prototype
  if (proto.__posteria) return
  proto.__posteria = true
  const origDate = proto.setDateUniforms
  proto.setDateUniforms = function () {
    origDate.call(this)
    if (typeof this.__timeSec === 'number') this.setValue('TIME', this.__timeSec)
    const t = typeof this.__timeSec === 'number' ? this.__timeSec : Number(this.uniforms?.TIME?.value ?? 0)
    tickPhases(this, t)
    if (this.uniforms && 'DOME_FILL' in this.uniforms) this.setValue('DOME_FILL', 0)
    if (this.uniforms && 'DOME_GRAIN' in this.uniforms) this.setValue('DOME_GRAIN', 0)
  }
  const origSetup = proto.setupGL
  proto.setupGL = function () { this.__setup = true; try { origSetup.call(this) } finally { this.__setup = false } }
  const origCleanup = proto.cleanup
  proto.cleanup = function () {
    const gl = this.gl; let vao = null
    if (gl && gl.createVertexArray) { vao = quarantine.get(gl); if (!vao) { vao = gl.createVertexArray(); quarantine.set(gl, vao) } gl.bindVertexArray(vao) }
    try {
      origCleanup.call(this)
      this.program?.cleanup?.(); this.program = undefined
      if (!this.__setup) { this.paintProgram?.cleanup?.(); this.paintProgram = undefined }
    } finally { if (gl && vao) gl.bindVertexArray(null) }
  }
  const isBuffer = (r, name) => (r.renderBuffers || []).some((b) => b.name === name)
  const origDraw = proto.draw
  proto.draw = function (dest) {
    const us = this.uniforms
    if (us) {
      const gl = this.gl; const blank = blankFor(gl)
      this.program.use()
      let unit = this.renderBuffers?.length ?? 0
      for (const name in us) {
        const u = us[name]
        if (u.type !== 't' || isBuffer(this, name)) continue
        const loc = this.program.getUniformLocation(name)
        if (!loc) continue
        const v = u.value
        const tex = v && v[TEX] ? v.texture : v && u.textureLoaded && u.texture ? u.texture.texture : blank
        gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(loc, unit); unit++
      }
    }
    origDraw.call(this, dest)
  }
  const origSet = proto.setValue
  proto.setValue = function (name, value) { if (!this.uniforms?.[name]) return; origSet.call(this, name, value) }
  const origPush = proto.pushTexture
  proto.pushTexture = function (uniform) {
    const v = uniform.value
    if (v && v[TEX]) {
      this.setValue(`_${uniform.name}_imgSize`, [v.width, v.height])
      this.setValue(`_${uniform.name}_imgRect`, [0, 0, 1, 1])
      this.setValue(`_${uniform.name}_flip`, false)
      return
    }
    origPush.call(this, uniform)
  }
}

function redirectable(gl) {
  const state = { redirect: null }
  const cache = new Map()
  const proxy = new Proxy(gl, {
    get(t, prop) {
      if (prop === 'bindFramebuffer') return (k, fbo) => t.bindFramebuffer(k, fbo === null ? state.redirect : fbo)
      if (prop === 'bindTexture') return (k, tex) => { if (tex !== null) t.bindTexture(k, tex) }
      const v = t[prop]
      if (typeof v === 'function') { let b = cache.get(prop); if (!b) { b = v.bind(t); cache.set(prop, b) } return b }
      return v
    }
  })
  return { gl: proxy, state }
}

// The runtime throws compile errors as Error(object): reach the text inside.
function errText(e) {
  if (!e) return ''; const m = e.message !== undefined ? e.message : e
  if (typeof m === 'string' && m !== '[object Object]') return m
  try { return typeof m === 'object' ? (m.message || JSON.stringify(m)) : String(m) } catch (x) { return String(m) }
}

export function createEngine() {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, premultipliedAlpha: false, alpha: true, antialias: false })
  if (!gl) return null
  // The extensions Palinopsia's engines expect (float render targets, linear float reads, float blending).
  ;['EXT_color_buffer_float', 'EXT_color_buffer_half_float', 'OES_texture_float_linear', 'OES_texture_half_float_linear', 'EXT_float_blend', 'KHR_parallel_shader_compile'].forEach((x) => gl.getExtension(x))
  let blank = null
  const blankFor = () => {
    if (blank) return blank
    blank = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, blank)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); return blank
  }
  patchRuntime(blankFor)
  const R = redirectable(gl)
  const renderers = new Map()
  const errors = new Map()
  const targets = new Map()

  // Silence for the shaders' audio input: waveform row (0) at rest, spectrum row (1) empty.
  const audio = (() => {
    const t = gl.createTexture(); const d = new Uint8Array(256 * 2 * 4)
    for (let i = 0; i < 256; i++) d.set([128, 128, 128, 255], i * 4)
    for (let i = 256; i < 512; i++) d.set([0, 0, 0, 255], i * 4)
    gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, d)
    setParams(t); return handle(t, 256, 2)
  })()
  function setParams(t) {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  }
  function target(key, w, h) {
    let t = targets.get(key)
    if (t && t.w === w && t.h === h) return t
    if (t) { gl.deleteFramebuffer(t.fbo); gl.deleteTexture(t.tex) }
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); setParams(tex)
    const fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    t = { tex, fbo, w, h }; targets.set(key, t); return t
  }
  // The runtime's textures set UNPACK_FLIP_Y and leave it on; the native engines upload data that must not flip.
  const unflip = () => { gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4) }
  const used = new Set() // keys drawn since the last sweep
  function renderer(key, source) {
    let r = renderers.get(key)
    if (r && r.__src === source) return r.valid ? r : null
    if (r) { try { r.cleanup() } catch (e) {} }
    r = new ISFRenderer(R.gl)
    try { r.loadSource(source) } catch (e) { r.valid = false; r.error = e }
    r.__src = source; renderers.set(key, r)
    if (!r.valid) { errors.set(key, errText(r.error) || 'compile error'); return null }
    return r
  }
  // One step: a shader drawn into the target `key`, reading `input` (a handle) as inputImage.
  function step(key, source, values, time, w, h, input, images) {
    used.add(key) // a shader that does not compile stays known as such until its source changes
    const r = renderer(key, source); if (!r) return null
    for (const n in values) { const v = values[n]; if (v !== undefined && v !== null) r.setValue(n, v) }
    if (r.uniforms.inputImage) r.setValue('inputImage', input || handle(blankFor(), 1, 1))
    if (r.uniforms.audioTex) r.setValue('audioTex', audio)
    if (images) for (const n in images) if (r.uniforms[n]) r.setValue(n, images[n])
    r.__timeSec = time
    const t = target(key + '#out', w, h); used.add(key)
    R.state.redirect = t.fbo; gl.bindFramebuffer(gl.FRAMEBUFFER, t.fbo)
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
    let ok = true
    try { r.draw({ width: w, height: h }); errors.delete(key) } catch (e) { errors.set(key, errText(e)); ok = false }
    R.state.redirect = null; gl.bindFramebuffer(gl.FRAMEBUFFER, null); unflip()
    return ok ? handle(t.tex, w, h) : null
  }
  // A chain: [{key, source, values, images}] ; the first may be a source or null when `input` is given.
  function chain(steps, time, w, h, input) {
    let cur = input || null
    for (const s of steps) { const out = step(s.key, s.source, s.values, time, w, h, cur, s.images); if (out) cur = out }
    return cur
  }
  // Copy a handle's texture (any texture: a target, an upload) to the canvas, for drawImage.
  // The canvas only grows, so two sizes in one frame don't reallocate it; the picture sits at
  // its bottom-left in GL terms, which is (0, canvas.height - h) for drawImage.
  let readFbo = null
  function present(h) {
    if (canvas.width < h.width || canvas.height < h.height) { canvas.width = Math.max(canvas.width, h.width); canvas.height = Math.max(canvas.height, h.height) }
    if (!readFbo) readFbo = gl.createFramebuffer()
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, readFbo)
    gl.framebufferTexture2D(gl.READ_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, h.texture, 0)
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null)
    gl.blitFramebuffer(0, 0, h.width, h.height, 0, 0, h.width, h.height, gl.COLOR_BUFFER_BIT, gl.NEAREST)
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null)
    return { canvas, sx: 0, sy: canvas.height - h.height, w: h.width, h: h.height }
  }
  // A picture (canvas / bitmap) as a texture, uploaded flipped into GL orientation.
  const uploads = new Map()
  function freeUpload(key) { const u = uploads.get(key); if (u) { gl.deleteTexture(u.tex); uploads.delete(key) } }
  function upload(key, img) {
    let u = uploads.get(key)
    if (!u) { u = { tex: gl.createTexture() }; uploads.set(key, u) }
    gl.bindTexture(gl.TEXTURE_2D, u.tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
    setParams(u.tex); u.h = handle(u.tex, img.width, img.height); return u.h
  }
  // Palinopsia's native engines (docs/natives.js, global PNAT): one per key, made at a fixed
  // working size and kept across preview and export, so what grows or is drawn in it stays.
  const natives = new Map()
  const failedNat = new Map() // key -> id whose engine could not be made: not retried every frame
  function native(key, id, values, time, w, h, side, ops) {
    const N = window.PNAT; if (!N) return null
    if (failedNat.get(key) === id + ':' + w + 'x' + h) { used.add(key); return null }
    let n = natives.get(key)
    if (n && (n.id !== id || n.w !== w || n.h !== h)) { try { n.src.dispose() } catch (e) {} natives.delete(key); n = null }
    if (!n) {
      try { const made = N.collectEngines(() => N.make(id, gl, w, h)); n = { id, w, h, src: made.value, engines: made.engines } }
      catch (e) { errors.set(key, String(e.message || e)); failedNat.set(key, id + ':' + w + 'x' + h); used.add(key); return null }
      natives.set(key, n); errors.delete(key); failedNat.delete(key)
    }
    const t = target(key + '#out', w, h); used.add(key)
    gl.bindFramebuffer(gl.FRAMEBUFFER, t.fbo); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
    if (n.engines.length && !N.enginesReady(n.engines)) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); return handle(t.tex, w, h) }
    unflip(); let ok = true
    try {
      n.src.update(values)
      if (n.src.handOps) n.src.handOps(ops) // the hand-made log: a new engine replays it whole
      if (n.src.feed) n.src.feed(audio.texture, side ? side.texture : null)
      n.src.render(t.fbo, time); errors.delete(key)
    } catch (e) { errors.set(key, errText(e)); ok = false }
    // Leave the context as the ISF runtime expects it.
    gl.bindVertexArray(null); gl.useProgram(null); gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    ;[gl.BLEND, gl.DEPTH_TEST, gl.CULL_FACE, gl.SCISSOR_TEST, gl.STENCIL_TEST].forEach((c) => gl.disable(c))
    gl.depthMask(true); gl.colorMask(true, true, true, true); gl.activeTexture(gl.TEXTURE0); unflip()
    return ok ? handle(t.tex, w, h) : null
  }
  const nativeOf = (key) => natives.get(key)?.src || null
  function freeTarget(key) { const t = targets.get(key + '#out'); if (t) { gl.deleteFramebuffer(t.fbo); gl.deleteTexture(t.tex); targets.delete(key + '#out') } }
  function dropNative(key) { const n = natives.get(key); if (n) { try { n.src.dispose() } catch (e) {} natives.delete(key) } freeTarget(key) }
  // Free every renderer, engine and target not drawn since the last sweep (a removed effect, a hidden picture).
  function sweep() {
    for (const [k, r] of renderers) if (!used.has(k)) { try { r.cleanup() } catch (e) {} renderers.delete(k); freeTarget(k); errors.delete(k) }
    for (const k of [...natives.keys()]) if (!used.has(k)) dropNative(k)
    for (const k of [...failedNat.keys()]) if (!used.has(k)) failedNat.delete(k)
    used.clear()
  }
  return { gl, canvas, step, chain, present, upload, freeUpload, sweep, errors, handle, native, nativeOf, dropNative }
}

export function parseHeader(src) {
  const a = src.indexOf('/*'), b = src.indexOf('*/')
  try { return JSON.parse(src.slice(a + 2, b)) } catch (e) { return { INPUTS: [] } }
}
