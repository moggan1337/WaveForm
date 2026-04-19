# WaveForm 🎵

[![npm version](https://img.shields.io/npm/v/waveform.svg)](https://www.npmjs.com/package/waveform)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](#)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

> A powerful audio processing library for JavaScript/TypeScript applications. Generate waveforms, apply effects, and manipulate pitch with ease.

WaveForm is a lightweight, dependency-free audio processing library designed for modern web applications. Whether you're building an audio editor, music visualizer, or podcast platform, WaveForm provides the tools you need to process and visualize audio data efficiently.

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Usage Examples](#usage-examples)
  - [Basic Audio Processing](#basic-audio-processing)
  - [Waveform Generation](#waveform-generation)
  - [Applying Effects](#applying-effects)
  - [Pitch Shifting](#pitch-shifting)
  - [Real-time Processing](#real-time-processing)
  - [Audio Visualization](#audio-visualization)
- [API Reference](#api-reference)
  - [AudioProcessor](#audioprocessor)
  - [PitchShift](#pitchshift)
  - [Effects](#effects)
- [Configuration](#configuration)
- [Best Practices](#best-practices)
- [TypeScript Support](#typescript-support)
- [Browser vs Node.js](#browser-vs-nodejs)
- [Performance Tips](#performance-tips)
- [Contributing](#contributing)
- [License](#license)

---

## Features

### 📊 Waveform Generation
Generate visual waveform data from audio samples with configurable resolution. Perfect for audio editors, music players, and visualization applications.

- Configurable sample resolution (bars/pixels)
- Normalized output values (0-1 range)
- Efficient memory usage with typed arrays
- Support for both mono and stereo sources

### 🎛️ Audio Effects
Apply professional-quality audio effects to your audio samples.

- **Reverb**: Add space and depth to your audio
- **Delay**: Create echo effects with configurable timing
- Extensible architecture for custom effects
- Non-destructive processing (original samples preserved)

### 🎵 Pitch Manipulation
Shift audio pitch without affecting tempo, or vice versa.

- Semitone-based pitch shifting
- Granular control over pitch adjustment
- High-quality interpolation algorithms
- Real-time processing support

### 🔧 Core Utilities
Additional tools for common audio processing tasks.

- Audio file loading and parsing
- Sample normalization
- Format conversion
- Buffer management

---

## Installation

### npm (Recommended)

```bash
npm install waveform
```

### yarn

```bash
yarn add waveform
```

### pnpm

```bash
pnpm add waveform
```

### CDN (Browser)

For browser environments, you can also use a CDN:

```html
<script type="module">
  import { AudioProcessor } from 'https://esm.sh/waveform';
</script>
```

### Requirements

- Node.js 16.x or higher (for server-side usage)
- Modern browser with ES2020 support (for client-side usage)
- TypeScript 4.0+ (optional, but recommended)

---

## Quick Start

```typescript
import { AudioProcessor, Effects, PitchShift } from 'waveform';

// Create instances
const audio = new AudioProcessor();
const effects = new Effects();
const pitch = new PitchShift();

// Load and process audio
const audioData = await audio.load('audio.mp3');
const normalized = audio.normalize(audioData.samples);
const waveform = audio.generateWaveform(normalized, 500);

// Apply effects
const withReverb = effects.reverb(normalized);

// Shift pitch by 2 semitones (up one whole step)
const shifted = pitch.shift(normalized, 2);

console.log(`Generated ${waveform.length} waveform points`);
```

---

## Usage Examples

### Basic Audio Processing

```typescript
import { AudioProcessor } from 'waveform';

async function basicProcessing() {
  const processor = new AudioProcessor();
  
  // Load an audio file
  const audio = await processor.load('path/to/audio.mp3');
  
  console.log(`Duration: ${audio.duration} seconds`);
  console.log(`Sample count: ${audio.samples.length}`);
  
  // Normalize audio to prevent clipping
  const normalized = processor.normalize(audio.samples);
  
  return normalized;
}
```

### Waveform Generation

Generate waveform data for visualization in audio players, editors, or analytics dashboards:

```typescript
import { AudioProcessor } from 'waveform';

async function generateWaveform() {
  const processor = new AudioProcessor();
  const audio = await processor.load('music.mp3');
  
  // Generate waveform with 1000 data points
  const waveform1000 = processor.generateWaveform(audio.samples, 1000);
  
  // Generate waveform for high-resolution display (4000 points)
  const waveform4k = processor.generateWaveform(audio.samples, 4000);
  
  // Generate thumbnail waveform (100 points)
  const thumbnail = processor.generateWaveform(audio.samples, 100);
  
  return {
    full: waveform1000,
    highRes: waveform4k,
    thumbnail: thumbnail
  };
}

// Example: Render waveform to canvas
function renderWaveform(canvas: HTMLCanvasElement, waveform: Float32Array) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  
  const width = canvas.width;
  const height = canvas.height;
  const barWidth = width / waveform.length;
  
  ctx.fillStyle = '#6366f1';
  
  for (let i = 0; i < waveform.length; i++) {
    const barHeight = waveform[i] * height;
    const x = i * barWidth;
    const y = (height - barHeight) / 2;
    
    ctx.fillRect(x, y, barWidth - 1, barHeight);
  }
}
```

### Applying Effects

Add professional audio effects to your tracks:

```typescript
import { Effects } from 'waveform';

async function applyEffects() {
  const effects = new Effects();
  
  // Create sample audio data (replace with real audio loading)
  const samples = new Float32Array(44100); // 1 second at 44.1kHz
  
  // Apply reverb for depth and space
  // Reverb simulates acoustic reflections in a room
  const withReverb = effects.reverb(samples);
  
  // Apply delay for echo effect
  // Delay creates a repeated echo at configurable intervals
  const withDelay = effects.delay(samples);
  
  // Chain multiple effects
  let processed = samples;
  processed = effects.reverb(processed);
  processed = effects.delay(processed);
  
  return processed;
}

// Example: Apply effects to loaded audio
async function processWithEffects(audioFile: string) {
  const audioProcessor = new AudioProcessor();
  const effects = new Effects();
  
  const audio = await audioProcessor.load(audioFile);
  const normalized = audioProcessor.normalize(audio.samples);
  
  // Create a wet/dry mix
  const dry = normalized;
  const wet = effects.reverb(effects.delay(normalized));
  
  // Mix: 60% dry, 40% wet
  const mixed = new Float32Array(dry.length);
  for (let i = 0; i < dry.length; i++) {
    mixed[i] = dry[i] * 0.6 + wet[i] * 0.4;
  }
  
  return mixed;
}
```

### Pitch Shifting

Change the pitch of audio without affecting its duration:

```typescript
import { PitchShift } from 'waveform';

async function pitchExamples() {
  const pitchShift = new PitchShift();
  
  // Load audio sample
  const audioProcessor = new AudioProcessor();
  const audio = await audioProcessor.load('vocals.mp3');
  const samples = audioProcessor.normalize(audio.samples);
  
  // Shift up by 2 semitones (major second)
  const upTwoSemitones = pitchShift.shift(samples, 2);
  
  // Shift down by 1 octave (12 semitones)
  const downOctave = pitchShift.shift(samples, -12);
  
  // Shift up by 1 octave
  const upOctave = pitchShift.shift(samples, 12);
  
  // Small adjustments for vocal tuning (just intonation)
  const slightlyFlat = pitchShift.shift(samples, -0.5);
  const slightlySharp = pitchShift.shift(samples, 0.5);
  
  return {
    upTwo: upTwoSemitones,
    downOctave: downOctave,
    upOctave: upOctave
  };
}

// Example: Create a harmonizer effect
async function createHarmonizer(audioFile: string) {
  const pitchShift = new PitchShift();
  const audioProcessor = new AudioProcessor();
  
  const audio = await audioProcessor.load(audioFile);
  const samples = audioProcessor.normalize(audio.samples);
  
  // Create harmonies at different intervals
  const harmonies = [
    pitchShift.shift(samples, 0),    // Original
    pitchShift.shift(samples, 4),    // Major third
    pitchShift.shift(samples, 7),    // Perfect fifth
    pitchShift.shift(samples, 12),   // Octave
  ];
  
  // Mix all harmonies
  const combined = new Float32Array(samples.length);
  for (let i = 0; i < samples.length; i++) {
    let sum = 0;
    for (const harmony of harmonies) {
      sum += harmony[i];
    }
    combined[i] = sum / harmonies.length;
  }
  
  return combined;
}
```

### Real-time Processing

Process audio in real-time for live applications:

```typescript
import { AudioProcessor, Effects, PitchShift } from 'waveform';

class RealTimeProcessor {
  private audioProcessor: AudioProcessor;
  private effects: Effects;
  private pitchShift: PitchShift;
  
  constructor() {
    this.audioProcessor = new AudioProcessor();
    this.effects = new Effects();
    this.pitchShift = new PitchShift();
  }
  
  // Process audio chunks in real-time
  processChunk(
    chunk: Float32Array,
    options: {
      reverb?: boolean;
      delay?: boolean;
      pitchShift?: number;
    }
  ): Float32Array {
    let processed = chunk;
    
    // Apply effects chain
    if (options.reverb) {
      processed = this.effects.reverb(processed);
    }
    
    if (options.delay) {
      processed = this.effects.delay(processed);
    }
    
    // Apply pitch shift
    if (options.pitchShift !== undefined && options.pitchShift !== 0) {
      processed = this.pitchShift.shift(processed, options.pitchShift);
    }
    
    return processed;
  }
}

// Usage with Web Audio API
async function realTimeExample(audioBuffer: AudioBuffer) {
  const processor = new RealTimeProcessor();
  
  // Process in chunks of 4096 samples
  const chunkSize = 4096;
  const channels = audioBuffer.numberOfChannels;
  const length = audioBuffer.length;
  
  const processedBuffer = new Float32Array(length);
  
  for (let offset = 0; offset < length; offset += chunkSize) {
    const end = Math.min(offset + chunkSize, length);
    const chunk = new Float32Array(end - offset);
    
    // Mix channels to mono for processing
    for (let i = 0; i < chunk.length; i++) {
      let sum = 0;
      for (let c = 0; c < channels; c++) {
        sum += audioBuffer.getChannelData(c)[offset + i];
      }
      chunk[i] = sum / channels;
    }
    
    // Process with effects
    const processed = processor.processChunk(chunk, {
      reverb: true,
      delay: false,
      pitchShift: 2
    });
    
    // Copy back to buffer
    processedBuffer.set(processed, offset);
  }
  
  return processedBuffer;
}
```

### Audio Visualization

Create stunning visualizations with waveform data:

```typescript
import { AudioProcessor } from 'waveform';

class WaveformVisualizer {
  private processor: AudioProcessor;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  
  constructor(canvas: HTMLCanvasElement) {
    this.processor = new AudioProcessor();
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
  }
  
  async visualize(audioFile: string) {
    const audio = await this.processor.load(audioFile);
    const normalized = this.processor.normalize(audio.samples);
    const waveform = this.processor.generateWaveform(normalized, this.canvas.width);
    
    this.drawWaveform(waveform);
    this.drawSpectrum(normalized);
  }
  
  private drawWaveform(data: Float32Array) {
    const { ctx, canvas } = this;
    const width = canvas.width;
    const height = canvas.height;
    const centerY = height / 2;
    
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);
    
    // Draw gradient waveform
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#6366f1');
    gradient.addColorStop(0.5, '#a855f7');
    gradient.addColorStop(1, '#ec4899');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    
    const barWidth = width / data.length;
    
    for (let i = 0; i < data.length; i++) {
      const x = i * barWidth;
      const barHeight = data[i] * height * 0.8;
      
      ctx.fillRect(
        x,
        centerY - barHeight / 2,
        barWidth - 1,
        barHeight
      );
    }
  }
  
  private drawSpectrum(samples: Float32Array) {
    // Simple spectrum visualization
    // (In production, you'd use FFT for real frequency data)
    const { ctx, canvas } = this;
    const barCount = 64;
    const barWidth = canvas.width / barCount;
    
    ctx.fillStyle = 'rgba(99, 102, 241, 0.5)';
    
    for (let i = 0; i < barCount; i++) {
      const start = Math.floor((i / barCount) * samples.length);
      const end = Math.floor(((i + 1) / barCount) * samples.length);
      
      let max = 0;
      for (let j = start; j < end; j++) {
        max = Math.max(max, Math.abs(samples[j]));
      }
      
      const barHeight = max * canvas.height * 0.3;
      ctx.fillRect(
        i * barWidth,
        canvas.height - barHeight,
        barWidth - 1,
        barHeight
      );
    }
  }
}

// Usage
const canvas = document.getElementById('visualizer') as HTMLCanvasElement;
const visualizer = new WaveformVisualizer(canvas);
await visualizer.visualize('song.mp3');
```

---

## API Reference

### AudioProcessor

The main class for loading, normalizing, and generating waveform data from audio files.

#### Constructor

```typescript
new AudioProcessor()
```

Creates a new AudioProcessor instance.

#### Methods

##### `load(file: string): Promise<AudioData>`

Loads an audio file and returns its sample data.

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| `file` | `string` | Path to the audio file |

**Returns:** `Promise<AudioData>` - Object containing samples and metadata

**Example:**
```typescript
const audio = await processor.load('audio.mp3');
console.log(audio.samples);    // Float32Array of samples
console.log(audio.duration);   // Duration in seconds
```

---

##### `normalize(samples: Float32Array): Float32Array`

Normalizes audio samples to a range of -1 to 1, preventing clipping.

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| `samples` | `Float32Array` | Raw audio samples |

**Returns:** `Float32Array` - Normalized samples

**Example:**
```typescript
const normalized = processor.normalize(rawSamples);
// All values now range from -1 to 1
```

---

##### `generateWaveform(samples: Float32Array, width: number): Float32Array`

Generates waveform data points for visualization.

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| `samples` | `Float32Array` | Audio samples (should be normalized) |
| `width` | `number` | Number of data points to generate |

**Returns:** `Float32Array` - Array of waveform values (0-1)

**Example:**
```typescript
const waveform = processor.generateWaveform(samples, 500);
// Returns array of 500 normalized amplitude values
```

---

### PitchShift

Class for shifting audio pitch without affecting duration.

#### Constructor

```typescript
new PitchShift()
```

Creates a new PitchShift instance.

#### Methods

##### `shift(samples: Float32Array, semitones: number): Float32Array`

Shifts the pitch of audio samples by the specified number of semitones.

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| `samples` | `Float32Array` | Audio samples to process |
| `semitones` | `number` | Number of semitones to shift (positive = up, negative = down) |

**Returns:** `Float32Array` - Pitch-shifted samples

**Example:**
```typescript
const pitchShift = new PitchShift();

// Shift up by 2 semitones
const upTwo = pitchShift.shift(samples, 2);

// Shift down by 1 octave (12 semitones)
const downOctave = pitchShift.shift(samples, -12);
```

---

### Effects

Class for applying audio effects like reverb and delay.

#### Constructor

```typescript
new Effects()
```

Creates a new Effects instance.

#### Methods

##### `reverb(samples: Float32Array): Float32Array`

Applies a reverb effect to audio samples, adding depth and space.

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| `samples` | `Float32Array` | Audio samples to process |

**Returns:** `Float32Array` - Samples with reverb applied

**Example:**
```typescript
const effects = new Effects();
const withReverb = effects.reverb(audioSamples);
```

---

##### `delay(samples: Float32Array): Float32Array`

Applies a delay (echo) effect to audio samples.

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| `samples` | `Float32Array` | Audio samples to process |

**Returns:** `Float32Array` - Samples with delay applied

**Example:**
```typescript
const effects = new Effects();
const withDelay = effects.delay(audioSamples);
```

---

## Configuration

### TypeScript Configuration

For best results, add to your `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  }
}
```

### ES Modules

This library uses ES modules. Ensure your `package.json` has:

```json
{
  "type": "module"
}
```

---

## Best Practices

### Memory Management

When processing large audio files, work in chunks to avoid memory issues:

```typescript
async function processLargeFile(file: string, chunkSize = 44100) {
  const processor = new AudioProcessor();
  const audio = await processor.load(file);
  
  const normalized = processor.normalize(audio.samples);
  const waveform = processor.generateWaveform(normalized, 1000);
  
  // Don't hold onto large buffers longer than needed
  return waveform;
}
```

### Error Handling

Always handle potential errors when loading files:

```typescript
async function safeLoad(file: string) {
  try {
    const processor = new AudioProcessor();
    const audio = await processor.load(file);
    return audio;
  } catch (error) {
    console.error(`Failed to load ${file}:`, error);
    throw error;
  }
}
```

---

## TypeScript Support

WaveForm is written in TypeScript and provides full type definitions out of the box.

```typescript
import { 
  AudioProcessor, 
  Effects, 
  PitchShift 
} from 'waveform';

// Full type safety
const audio = new AudioProcessor();
const effects = new Effects();
const pitch = new PitchShift();
```

---

## Browser vs Node.js

### Browser Usage

```typescript
import { AudioProcessor } from 'waveform';

const processor = new AudioProcessor();

// Works with audio loaded via fetch or ArrayBuffer
const response = await fetch('audio.mp3');
const arrayBuffer = await response.arrayBuffer();
// Process the buffer...
```

### Node.js Usage

```typescript
import { AudioProcessor } from 'waveform';
import { readFile } from 'fs/promises';

const processor = new AudioProcessor();

const buffer = await readFile('audio.mp3');
// Process the file buffer...
```

---

## Performance Tips

1. **Reuse instances**: Create processor instances once and reuse them
2. **Normalize early**: Normalize samples once before multiple operations
3. **Use appropriate resolution**: Don't generate 4000 points for a 100px display
4. **Process in chunks**: For real-time audio, process in small buffers
5. **Typed arrays**: Always use `Float32Array` for audio data

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Support

If you found this useful, please star ⭐ the repository!

For questions and discussions:
- Open an issue on [GitHub](https://github.com/yourusername/waveform/issues)
- Join our community Discord (coming soon)

---

<div align="center">
  <strong>Built with ❤️ for the audio community</strong>
  <br>
  <sub>WaveForm - Audio Processing Made Simple</sub>
</div>
