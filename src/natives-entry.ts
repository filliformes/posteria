// Posteria's native sources: seven of Palinopsia's engines (GPL-3.0-or-later, Filliformes),
// bundled from Palinopsia's own code by tools/build.mjs. What Posteria does not have
// (audio input, the dome, the camera finder, the Sonify synth) is stood in for by src/stubs/.
import { ModelSource } from 'pal/engine/ModelSource'
import { ReliefSource } from 'pal/engine/ReliefSource'
import { FurSource } from 'pal/engine/FurSource'
import { LatticeSource } from 'pal/engine/LatticeSource'
import { AutomataSource } from 'pal/engine/AutomataSource'
import { MarbleSource } from 'pal/engine/MarbleSource'
import { DiffusionSource } from 'pal/engine/DiffusionSource'

const MAKE: Record<string, (gl: WebGL2RenderingContext, w: number, h: number) => any> = {
  'gen-model': (gl, w, h) => new ModelSource(gl, w, h),
  'gen-relief': (gl, w, h) => new ReliefSource(gl, w, h),
  'gen-fur': (gl, w, h) => new FurSource(gl, w, h),
  'gen-lattice': (gl, w, h) => new LatticeSource(gl, w, h),
  'gen-automata': (gl, w, h) => new AutomataSource(gl, w, h),
  'gen-marble': (gl, w, h) => new MarbleSource(gl, w, h),
  'gen-diffuse': (gl, w, h) => new DiffusionSource(gl, w, h)
}
export const IDS = Object.keys(MAKE)
export function make(id: string, gl: WebGL2RenderingContext, w: number, h: number) { const f = MAKE[id]; return f ? f(gl, w, h) : null }
export { collectEngines, enginesReady } from 'pal/engine/organicGL'
