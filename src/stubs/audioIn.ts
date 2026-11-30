// Posteria has no audio input: every feature reads silence.
export const audioBus = { feature: (_n: string, _b?: number) => 0 }
export const AUDIO_BANDS = 8
