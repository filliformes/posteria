// Sonify's synth is not in Posteria. Relief and Diffusion use its player as a motion tracker
// ("moving things"): with no sound and no live layer here, it tracks nothing.
export const defaultSynth = () => ({} as Record<string, unknown>)
export class SynthPlayer {
  reset(): void {}
  step(_inp: unknown): { ev: unknown[]; mods: unknown[] } { return { ev: [], mods: [] } }
  playingThings(_mode: string, _radial: (x: number, y: number) => number): Array<{ id: number; x: number; y: number; place: number; hz: number }> { return [] }
}
