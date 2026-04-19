export class AudioProcessor {
  async load(file: string) { return { samples: new Float32Array(1024), duration: 10 }; }
  normalize(samples: Float32Array) { return samples.map(s => s / 32768); }
  generateWaveform(samples: Float32Array, width: number) { return new Float32Array(width); }
}
export class PitchShift { shift(samples: Float32Array, semitones: number) { return samples; } }
export class Effects { reverb(samples: Float32Array) { return samples; } delay(samples: Float32Array) { return samples; } }
export default AudioProcessor;
