# WaveForm 🎵

**Audio Processing** - Waveforms, effects, pitch.

## Features

- **📊 Waveform** - Generate waveform data
- **🎛️ Effects** - Reverb, delay
- **🎵 Pitch** - Pitch shifting

## Installation

```bash
npm install waveform
```

## Usage

```typescript
import { AudioProcessor } from 'waveform';

const audio = new AudioProcessor();

// Load audio
const samples = await audio.load('song.mp3');

// Normalize
const normalized = audio.normalize(samples);

// Waveform
const waveform = audio.generateWaveform(samples, 1000);
```

## License

MIT
