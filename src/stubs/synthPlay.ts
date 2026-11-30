// Sonify's synth is not in Posteria: the drawings stay silent.
export const defaultSynth = () => ({} as Record<string, unknown>)
export class SynthPlayer { [k: string]: any; constructor() { return new Proxy(this, { get: (t, p) => (p in t ? (t as any)[p] : () => undefined) }) } }
