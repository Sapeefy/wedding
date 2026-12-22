/**
 * Generates a seamless 24-second stereo WAV instrumental track in memory
 * (a tender 6/8 slow wedding-waltz progression in G major with warm piano & ambient pad)
 * and returns an Object URL suitable for a standard <audio> element.
 */

interface NoteEvent {
  startSec: number;
  freq: number;
  durationSec: number;
  amp: number;
  pan: number;
}

interface PadChord {
  startSec: number;
  endSec: number;
  freqs: number[];
}

// 8 bars of 6/8 at 60 dotted-quarter BPM (1 bar = 3.0s, 8 bars = 24.0s exact)
const LOOP_DURATION_SEC = 24;
const SAMPLE_RATE = 22050;

const CHORDS: PadChord[] = [
  {startSec: 0, endSec: 3, freqs: [196.0, 246.94, 293.66, 392.0]}, // G
  {startSec: 3, endSec: 6, freqs: [164.81, 246.94, 293.66, 392.0]}, // Em7
  {startSec: 6, endSec: 9, freqs: [130.81, 196.0, 246.94, 329.63]}, // Cmaj7
  {startSec: 9, endSec: 12, freqs: [146.83, 220.0, 293.66, 369.99]}, // D
  {startSec: 12, endSec: 15, freqs: [196.0, 246.94, 293.66, 392.0]}, // G
  {startSec: 15, endSec: 18, freqs: [164.81, 196.0, 246.94, 329.63]}, // Em
  {startSec: 18, endSec: 21, freqs: [130.81, 196.0, 261.63, 329.63]}, // C
  {startSec: 21, endSec: 24, freqs: [146.83, 220.0, 293.66, 369.99]}, // D
];

// Gentle 6/8 arpeggio eighth-note pulse (0.5s per eighth note)
const MELODY_NOTES: NoteEvent[] = [
  // Bar 1: G
  {startSec: 0.0, freq: 196.0, durationSec: 2.5, amp: 0.22, pan: -0.25},
  {startSec: 0.5, freq: 293.66, durationSec: 2.0, amp: 0.17, pan: 0.1},
  {startSec: 1.0, freq: 392.0, durationSec: 2.2, amp: 0.2, pan: 0.2},
  {startSec: 1.5, freq: 493.88, durationSec: 2.4, amp: 0.23, pan: -0.1},
  {startSec: 2.0, freq: 392.0, durationSec: 1.8, amp: 0.16, pan: 0.15},
  {startSec: 2.5, freq: 293.66, durationSec: 1.8, amp: 0.15, pan: -0.15},

  // Bar 2: Em7
  {startSec: 3.0, freq: 164.81, durationSec: 2.5, amp: 0.22, pan: -0.2},
  {startSec: 3.5, freq: 246.94, durationSec: 2.0, amp: 0.17, pan: 0.15},
  {startSec: 4.0, freq: 392.0, durationSec: 2.2, amp: 0.2, pan: -0.1},
  {startSec: 4.5, freq: 587.33, durationSec: 2.4, amp: 0.23, pan: 0.2},
  {startSec: 5.0, freq: 493.88, durationSec: 1.9, amp: 0.18, pan: -0.1},
  {startSec: 5.5, freq: 392.0, durationSec: 1.8, amp: 0.15, pan: 0.15},

  // Bar 3: Cmaj7
  {startSec: 6.0, freq: 130.81, durationSec: 2.5, amp: 0.22, pan: -0.22},
  {startSec: 6.5, freq: 261.63, durationSec: 2.0, amp: 0.17, pan: 0.12},
  {startSec: 7.0, freq: 329.63, durationSec: 2.1, amp: 0.2, pan: -0.1},
  {startSec: 7.5, freq: 493.88, durationSec: 2.4, amp: 0.23, pan: 0.18},
  {startSec: 8.0, freq: 392.0, durationSec: 1.9, amp: 0.17, pan: -0.12},
  {startSec: 8.5, freq: 329.63, durationSec: 1.8, amp: 0.15, pan: 0.12},

  // Bar 4: D
  {startSec: 9.0, freq: 146.83, durationSec: 2.5, amp: 0.22, pan: -0.2},
  {startSec: 9.5, freq: 220.0, durationSec: 2.0, amp: 0.17, pan: 0.15},
  {startSec: 10.0, freq: 369.99, durationSec: 2.2, amp: 0.2, pan: -0.1},
  {startSec: 10.5, freq: 440.0, durationSec: 2.3, amp: 0.22, pan: 0.2},
  {startSec: 11.0, freq: 369.99, durationSec: 1.8, amp: 0.16, pan: -0.15},
  {startSec: 11.5, freq: 293.66, durationSec: 1.8, amp: 0.15, pan: 0.15},

  // Bar 5: G (higher warm melody lift)
  {startSec: 12.0, freq: 196.0, durationSec: 2.5, amp: 0.22, pan: -0.22},
  {startSec: 12.5, freq: 293.66, durationSec: 2.0, amp: 0.17, pan: 0.12},
  {startSec: 13.0, freq: 493.88, durationSec: 2.2, amp: 0.21, pan: -0.1},
  {startSec: 13.5, freq: 587.33, durationSec: 2.4, amp: 0.24, pan: 0.18},
  {startSec: 14.0, freq: 493.88, durationSec: 1.9, amp: 0.18, pan: -0.12},
  {startSec: 14.5, freq: 392.0, durationSec: 1.8, amp: 0.15, pan: 0.15},

  // Bar 6: Em
  {startSec: 15.0, freq: 164.81, durationSec: 2.5, amp: 0.22, pan: -0.2},
  {startSec: 15.5, freq: 246.94, durationSec: 2.0, amp: 0.17, pan: 0.15},
  {startSec: 16.0, freq: 329.63, durationSec: 2.2, amp: 0.2, pan: -0.1},
  {startSec: 16.5, freq: 659.25, durationSec: 2.4, amp: 0.23, pan: 0.2},
  {startSec: 17.0, freq: 587.33, durationSec: 1.9, amp: 0.18, pan: -0.12},
  {startSec: 17.5, freq: 493.88, durationSec: 1.8, amp: 0.15, pan: 0.12},

  // Bar 7: C
  {startSec: 18.0, freq: 130.81, durationSec: 2.5, amp: 0.22, pan: -0.22},
  {startSec: 18.5, freq: 261.63, durationSec: 2.0, amp: 0.17, pan: 0.15},
  {startSec: 19.0, freq: 392.0, durationSec: 2.2, amp: 0.2, pan: -0.1},
  {startSec: 19.5, freq: 523.25, durationSec: 2.4, amp: 0.23, pan: 0.18},
  {startSec: 20.0, freq: 493.88, durationSec: 1.9, amp: 0.18, pan: -0.12},
  {startSec: 20.5, freq: 392.0, durationSec: 1.8, amp: 0.15, pan: 0.12},

  // Bar 8: D resolving softly back to G
  {startSec: 21.0, freq: 146.83, durationSec: 2.5, amp: 0.22, pan: -0.2},
  {startSec: 21.5, freq: 293.66, durationSec: 2.0, amp: 0.17, pan: 0.15},
  {startSec: 22.0, freq: 440.0, durationSec: 2.2, amp: 0.21, pan: -0.1},
  {startSec: 22.5, freq: 369.99, durationSec: 2.3, amp: 0.2, pan: 0.18},
  {startSec: 23.0, freq: 293.66, durationSec: 1.9, amp: 0.16, pan: -0.12},
  {startSec: 23.5, freq: 246.94, durationSec: 1.8, amp: 0.14, pan: 0.12},
];

export interface RomanticTrackAudioData {
  left: Float32Array;
  right: Float32Array;
  sampleRate: number;
}

let cachedTrackData: RomanticTrackAudioData | null = null;
let cachedTrackUrl: string | null = null;

function writeAscii(view: DataView, offset: number, text: string) {
  for (let i = 0; i < text.length; i++) {
    view.setUint8(offset + i, text.charCodeAt(i));
  }
}

export function getRomanticTrackAudioData(): RomanticTrackAudioData {
  if (cachedTrackData) {
    return cachedTrackData;
  }

  const totalSamples = LOOP_DURATION_SEC * SAMPLE_RATE;
  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  for (const chord of CHORDS) {
    const startSample = Math.floor(chord.startSec * SAMPLE_RATE);
    const fadeSec = 0.65;
    const renderSec = chord.endSec - chord.startSec + fadeSec;
    const renderSamples = Math.floor(renderSec * SAMPLE_RATE);

    for (let i = 0; i < renderSamples; i++) {
      const t = i / SAMPLE_RATE;
      const chordLen = chord.endSec - chord.startSec;

      let env = 1;
      if (t < fadeSec) {
        env = 0.5 - 0.5 * Math.cos((Math.PI * t) / fadeSec);
      } else if (t > chordLen) {
        const outT = Math.min(1, (t - chordLen) / fadeSec);
        env = 0.5 + 0.5 * Math.cos(Math.PI * outT);
      }

      let sampleL = 0;
      let sampleR = 0;

      for (let fIdx = 0; fIdx < chord.freqs.length; fIdx++) {
        const f = chord.freqs[fIdx];
        const phase = 2 * Math.PI * f * t;
        const detuneL = 2 * Math.PI * (f + 0.35) * t;
        const detuneR = 2 * Math.PI * (f - 0.35) * t;
        sampleL +=
          Math.sin(detuneL) +
          0.18 * Math.sin(2 * phase) +
          0.05 * Math.sin(3 * phase);
        sampleR +=
          Math.sin(detuneR) +
          0.18 * Math.sin(2 * phase) +
          0.05 * Math.sin(3 * phase);
      }

      const idx = (startSample + i) % totalSamples;
      const gain = 0.055 * env;
      left[idx] += sampleL * gain;
      right[idx] += sampleR * gain;
    }
  }

  for (const note of MELODY_NOTES) {
    const startSample = Math.floor(note.startSec * SAMPLE_RATE);
    const noteSamples = Math.floor(note.durationSec * SAMPLE_RATE);
    const attackSec = 0.025;
    const gainL = note.amp * 1.35 * Math.cos(((note.pan + 1) * Math.PI) / 4);
    const gainR = note.amp * 1.35 * Math.sin(((note.pan + 1) * Math.PI) / 4);

    for (let i = 0; i < noteSamples; i++) {
      const t = i / SAMPLE_RATE;
      const attack = t < attackSec ? t / attackSec : 1;
      const decay = Math.exp(-t * 1.35);
      const endFade =
        t > note.durationSec - 0.15
          ? Math.max(0, (note.durationSec - t) / 0.15)
          : 1;
      const env = attack * decay * endFade;

      const w = 2 * Math.PI * note.freq * t;
      const tone =
        Math.sin(w) +
        0.28 * Math.exp(-t * 2.4) * Math.sin(2 * w) +
        0.08 * Math.exp(-t * 3.8) * Math.sin(3 * w);

      const idx = (startSample + i) % totalSamples;
      left[idx] += tone * env * gainL;
      right[idx] += tone * env * gainR;
    }
  }

  const wetL = new Float32Array(totalSamples);
  const wetR = new Float32Array(totalSamples);
  const taps = [
    {delaySec: 0.375, gain: 0.24, cross: true},
    {delaySec: 0.75, gain: 0.14, cross: false},
    {delaySec: 1.125, gain: 0.08, cross: true},
  ];

  for (let i = 0; i < totalSamples; i++) {
    let l = left[i];
    let r = right[i];
    for (const tap of taps) {
      const d = Math.floor(tap.delaySec * SAMPLE_RATE);
      const srcIdx = (i - d + totalSamples) % totalSamples;
      l += (tap.cross ? right[srcIdx] : left[srcIdx]) * tap.gain;
      r += (tap.cross ? left[srcIdx] : right[srcIdx]) * tap.gain;
    }
    wetL[i] = Math.tanh(l * 0.92) * 0.88;
    wetR[i] = Math.tanh(r * 0.92) * 0.88;
  }

  cachedTrackData = {
    left: wetL,
    right: wetR,
    sampleRate: SAMPLE_RATE,
  };
  return cachedTrackData;
}

export function getRomanticTrackUrl(): string {
  if (cachedTrackUrl) {
    return cachedTrackUrl;
  }

  const {left, right, sampleRate} = getRomanticTrackAudioData();
  const totalSamples = left.length;
  const numChannels = 2;
  const bytesPerSample = 2;
  const dataSize = totalSamples * numChannels * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  writeAscii(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeAscii(view, 8, 'WAVE');
  writeAscii(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * bytesPerSample, true);
  view.setUint16(32, numChannels * bytesPerSample, true);
  view.setUint16(34, 16, true);
  writeAscii(view, 36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    const cl = Math.max(-1, Math.min(1, left[i]));
    const cr = Math.max(-1, Math.min(1, right[i]));
    view.setInt16(offset, cl < 0 ? cl * 0x8000 : cl * 0x7fff, true);
    view.setInt16(offset + 2, cr < 0 ? cr * 0x8000 : cr * 0x7fff, true);
    offset += 4;
  }

  const blob = new Blob([buffer], {type: 'audio/wav'});
  cachedTrackUrl = URL.createObjectURL(blob);
  return cachedTrackUrl;
}
