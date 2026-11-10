import { ControlId, ControlInfo } from './types';

const S1_COLORS = {
  red: '#ff3d3d',
  green: '#46ff68',
  blue: '#4DBCE9',
  white: '#ffffff',
  yellow: '#e1a22b',
};

export const CONTROLS: Record<ControlId, ControlInfo> = {
  // === DISPLAY ===
  [ControlId.DISPLAY]: {
    id: ControlId.DISPLAY,
    label: 'DISPLAY / SYSTEM MENU',
    color: S1_COLORS.red,
    description:
      '4-character 7-segment LED display showing parameter values, BPM, step numbers, and system menu abbreviations.',
    shiftFunction:
      'MENU NAVIGATION: Use [TEMPO/VALUE] to scroll menu items, [PAD 2 (ENTER)] to confirm, and [PAD 1 (EXIT)] to back out.',
    menuDetail: 'MIDI CONFIGURATION',
  },

  // === KNOBS ===
  [ControlId.KNOB_VOL]: {
    id: ControlId.KNOB_VOL,
    label: 'VOLUME',
    midiCc: 'Analog Master Out',
    color: S1_COLORS.white,
    description: 'Controls master analog stereo output and headphone volume.',
  },
  [ControlId.KNOB_TEMPO]: {
    id: ControlId.KNOB_TEMPO,
    label: 'TEMPO / VALUE',
    color: S1_COLORS.white,
    description:
      'Turn to set internal BPM or scroll through system/sound menu parameters. Press encoder to tap tempo.',
    shiftFunction:
      'FINE VALUE (SHIFT + TURN): Adjusts tempo in 0.1 BPM increments or scrolls deep menu lists rapidly.',
  },

  // OSCILLATOR
  [ControlId.KNOB_OSC_WAVE]: {
    id: ControlId.KNOB_OSC_WAVE,
    label: 'OSC WAVE / DRAW',
    midiCc: 'CC 19 (Sub) / CC 20 (Saw)',
    color: S1_COLORS.blue,
    description:
      'Mixes or morphs oscillator waveforms (Square, Sawtooth, Sub-Oscillator, and Custom Drawn waves).',
    shiftFunction:
      'OSC DRAW / SUB TYPE: Adjusts sub-oscillator octave (-1 Oct, -2 Oct, Pulse) or custom drawn wave morphing.',
  },
  [ControlId.KNOB_OSC_COLOR]: {
    id: ControlId.KNOB_OSC_COLOR,
    label: 'OSC COLOR / PW',
    midiCc: 'CC 15 (Pulse Width)',
    color: S1_COLORS.blue,
    description:
      'Controls Pulse Width (PW) for the Square wave or detune/riser spread for the Sawtooth oscillator.',
    shiftFunction:
      'PWM SOURCE (SHIFT + COLOR): Selects Pulse Width Modulation source (Manual, LFO, or Envelope).',
  },
  [ControlId.KNOB_OSC_CHOP]: {
    id: ControlId.KNOB_OSC_CHOP,
    label: 'OSC RANGE / CHOP',
    midiCc: 'CC 14 (Range) / CC 102 (Chop)',
    color: S1_COLORS.blue,
    description:
      'Selects Oscillator Octave Range (64\', 32\', 16\', 8\', 4\', 2\') using the stepped encoder.',
    shiftFunction:
      'OSC CHOP / COMB: Introduces digital harmonic overtone chopping and metallic comb-filtering.',
  },
  [ControlId.KNOB_NOISE]: {
    id: ControlId.KNOB_NOISE,
    label: 'NOISE LEVEL',
    midiCc: 'CC 23',
    color: S1_COLORS.blue,
    description:
      'Blends white or pink noise into the oscillator mixer for percussive transients and breathy synth pads.',
    shiftFunction:
      'NOISE MODE (SHIFT + NOISE): Toggles between Pink Noise and White Noise spectra.',
  },

  // FILTER
  [ControlId.KNOB_FLT_CUTOFF]: {
    id: ControlId.KNOB_FLT_CUTOFF,
    label: 'FILTER CUTOFF',
    midiCc: 'CC 74',
    color: S1_COLORS.green,
    description:
      'Controls the 24dB/oct SH-101 modeled Low-Pass Filter cutoff frequency.',
    shiftFunction:
      'HPF CUTOFF (SHIFT + CUTOFF): Adjusts the secondary High-Pass Filter cutoff to tighten bass frequencies.',
  },
  [ControlId.KNOB_FLT_RES]: {
    id: ControlId.KNOB_FLT_RES,
    label: 'FILTER RESONANCE',
    midiCc: 'CC 71',
    color: S1_COLORS.green,
    description:
      'Boosts harmonic emphasis at the filter cutoff frequency up into pure self-oscillation.',
    shiftFunction:
      'KEY TRACKING (SHIFT + RES): Sets how strongly filter cutoff tracks keyboard pitch (0–100%).',
  },
  [ControlId.KNOB_FLT_ENV]: {
    id: ControlId.KNOB_FLT_ENV,
    label: 'FILTER ENV DEPTH',
    midiCc: 'CC 24',
    color: S1_COLORS.green,
    description:
      'Controls how deeply the ADSR envelope modulates the Low-Pass Filter cutoff.',
    shiftFunction:
      'ENV POLARITY (SHIFT + ENV): Inverts the filter envelope contour for pluck vs swell shapes.',
  },

  // LFO
  [ControlId.KNOB_LFO_RATE]: {
    id: ControlId.KNOB_LFO_RATE,
    label: 'LFO RATE',
    midiCc: 'CC 03',
    color: S1_COLORS.yellow,
    description:
      'Sets the modulation speed of the Low Frequency Oscillator (into audio-rate FM speeds when turned high).',
    shiftFunction:
      'TEMPO SYNC (SHIFT + LFO RATE): Locks LFO rate to rhythmic clock subdivisions.',
  },
  [ControlId.KNOB_LFO_PITCH]: {
    id: ControlId.KNOB_LFO_PITCH,
    label: 'LFO WAVE / PITCH MOD',
    midiCc: 'CC 12 (Wave) / CC 17 (Mod)',
    color: S1_COLORS.yellow,
    description:
      'Selects LFO Waveform (Sine, Triangle, Saw, Square, Sample & Hold, Noise) and Pitch vibrato depth.',
    shiftFunction:
      'LFO MODE (SHIFT + LFO WAVE): Switches LFO between Normal and ultra-fast Audio-Rate FM.',
  },
  [ControlId.KNOB_LFO_FILTER]: {
    id: ControlId.KNOB_LFO_FILTER,
    label: 'LFO TO FILTER',
    midiCc: 'CC 25',
    color: S1_COLORS.green,
    description: 'Sets LFO modulation depth applied to the Filter Cutoff.',
    shiftFunction:
      'LFO KEY TRIG (SHIFT + LFO FILTER): Toggles whether the LFO phase resets on each key press.',
  },

  // ENV
  [ControlId.KNOB_ENV_A]: {
    id: ControlId.KNOB_ENV_A,
    label: 'ENV ATTACK',
    midiCc: 'CC 73',
    color: S1_COLORS.white,
    description: 'Sets Envelope Attack time from snappy 1ms plucks to slow pad swells.',
    shiftFunction: 'AMP ENV MODE: Selects whether VCA follows the ADSR Envelope or a snappy Gate.',
  },
  [ControlId.KNOB_ENV_D]: {
    id: ControlId.KNOB_ENV_D,
    label: 'ENV DECAY',
    midiCc: 'CC 75',
    color: S1_COLORS.white,
    description: 'Sets the time for the envelope to fall from peak to the Sustain level.',
    shiftFunction: 'TRIG MODE: Selects Envelope retriggering behavior (Gate, Trig, or LFO+Gate).',
  },
  [ControlId.KNOB_ENV_S]: {
    id: ControlId.KNOB_ENV_S,
    label: 'ENV SUSTAIN',
    midiCc: 'CC 30',
    color: S1_COLORS.white,
    description: 'Sets the held sustain level while a key or sequencer gate remains active.',
    shiftFunction: 'PORTAMENTO TIME (CC 05): Adjusts pitch glide rate between consecutive notes.',
  },
  [ControlId.KNOB_ENV_R]: {
    id: ControlId.KNOB_ENV_R,
    label: 'ENV RELEASE',
    midiCc: 'CC 72',
    color: S1_COLORS.white,
    description: 'Sets the release tail time after a note is released.',
    shiftFunction: 'VOICE MODE: Switches between Polyphonic (4-voice), Unison, Chord, and Mono modes.',
  },

  // FX
  [ControlId.KNOB_FX_DELAY]: {
    id: ControlId.KNOB_FX_DELAY,
    label: 'DELAY LEVEL',
    midiCc: 'CC 92',
    color: S1_COLORS.red,
    description: 'Adjusts stereo delay send level.',
    shiftFunction: 'DELAY TIME (CC 90): Sets delay time or clock-synced subdivision.',
  },
  [ControlId.KNOB_FX_REVERB]: {
    id: ControlId.KNOB_FX_REVERB,
    label: 'REVERB / CHORUS',
    midiCc: 'CC 91 (Reverb) / CC 93 (Chorus)',
    color: S1_COLORS.red,
    description: 'Adjusts master studio reverb send level.',
    shiftFunction: 'CHORUS TYPE & LEVEL: Configures classic Roland JUNO/SH stereo chorus depth (Types 1–4).',
  },

  // === PADS (1-16) ===
  [ControlId.PAD_1]: {
    id: ControlId.PAD_1,
    label: 'PAD 1 (C / EXIT)',
    color: S1_COLORS.white,
    description: 'Step 1 trigger & Keyboard Note C.',
    shiftFunction: 'EXIT: Exits the current sub-menu or cancels an operation.',
  },
  [ControlId.PAD_2]: {
    id: ControlId.PAD_2,
    label: 'PAD 2 (C# / ENTER)',
    color: S1_COLORS.white,
    description: 'Step 2 trigger & Keyboard Note C#.',
    shiftFunction: 'ENTER: Confirms menu selection or enters sub-parameter list.',
  },
  [ControlId.PAD_3]: {
    id: ControlId.PAD_3,
    label: 'PAD 3 (D / SHUFFLE)',
    color: S1_COLORS.white,
    description: 'Step 3 trigger & Keyboard Note D.',
    shiftFunction: 'SHUFFLE: Adjusts pattern swing/shuffle (-50 to +50).',
  },
  [ControlId.PAD_4]: {
    id: ControlId.PAD_4,
    label: 'PAD 4 (D# / LAST STEP)',
    color: S1_COLORS.white,
    description: 'Step 4 trigger & Keyboard Note D#.',
    shiftFunction: 'LAST STEP: Sets the active pattern length (1 to 64 steps).',
  },
  [ControlId.PAD_5]: {
    id: ControlId.PAD_5,
    label: 'PAD 5 (E / OSC DRAW)',
    color: S1_COLORS.white,
    description: 'Step 5 trigger & Keyboard Note E.',
    shiftFunction: 'OSC DRAW: Opens custom waveform drawing mode on the 16 pads (SW / Step / Slope).',
  },
  [ControlId.PAD_6]: {
    id: ControlId.PAD_6,
    label: 'PAD 6 (F / OSC CHOP)',
    color: S1_COLORS.white,
    description: 'Step 6 trigger & Keyboard Note F.',
    shiftFunction: 'OSC CHOP: Configures harmonic oscillator chopping and metallic overtones.',
  },
  [ControlId.PAD_7]: {
    id: ControlId.PAD_7,
    label: 'PAD 7 (F# / KEYBOARD)',
    color: S1_COLORS.white,
    description: 'Step 7 trigger & Keyboard Note F#.',
    shiftFunction: 'FINE / KYBD: Configures Fine Tune, Scale Quantization, and Keyboard Velocity.',
  },
  [ControlId.PAD_8]: {
    id: ControlId.PAD_8,
    label: 'PAD 8 (G / ARP ON)',
    color: S1_COLORS.white,
    description: 'Step 8 trigger & Keyboard Note G.',
    shiftFunction: 'ARP ON/OFF: Toggles the onboard Arpeggiator.',
  },
  [ControlId.PAD_9]: {
    id: ControlId.PAD_9,
    label: 'PAD 9 (G# / ARP SET)',
    color: S1_COLORS.white,
    description: 'Step 9 trigger & Keyboard Note G#.',
    shiftFunction: 'ARP SETTINGS: Selects Arpeggiator direction (Up, Down, Up&Down, Random) and division.',
  },
  [ControlId.PAD_10]: {
    id: ControlId.PAD_10,
    label: 'PAD 10 (A / PROBABILITY)',
    color: S1_COLORS.white,
    description: 'Step 10 trigger & Keyboard Note A.',
    shiftFunction: 'PROBABILITY: Sets global or per-step trigger probability (0–100%).',
  },
  [ControlId.PAD_11]: {
    id: ControlId.PAD_11,
    label: 'PAD 11 (A# / SUBSTEP)',
    color: S1_COLORS.white,
    description: 'Step 11 trigger & Keyboard Note A#.',
    shiftFunction: 'SUBSTEP / RATCHET: Adds 2x, 3x, or 4x sub-step ratchets to active steps.',
  },
  [ControlId.PAD_12]: {
    id: ControlId.PAD_12,
    label: 'PAD 12 (B / MOTION)',
    color: S1_COLORS.white,
    description: 'Step 12 trigger & Keyboard Note B.',
    shiftFunction: 'MOTION REC: Toggles parameter automation recording or clears recorded motion.',
  },
  [ControlId.PAD_13]: {
    id: ControlId.PAD_13,
    label: 'PAD 13 (HIGH C / DELAY)',
    color: S1_COLORS.white,
    description: 'Step 13 trigger & Keyboard High C.',
    shiftFunction: 'DELAY MENU: Configures Delay Time, Sync, Feedback, and Low/High Damp.',
  },
  [ControlId.PAD_14]: {
    id: ControlId.PAD_14,
    label: 'PAD 14 (C# / REVERB & CHORUS)',
    color: S1_COLORS.white,
    description: 'Step 14 trigger & Keyboard High C#.',
    shiftFunction: 'REVERB & CHORUS MENU: Selects Reverb Type, Time, and JUNO Chorus Mode (1–4).',
  },
  [ControlId.PAD_15]: {
    id: ControlId.PAD_15,
    label: 'PAD 15 (D / GLOBAL MENU)',
    color: S1_COLORS.yellow,
    description: 'Step 15 trigger & Keyboard High D.',
    shiftFunction:
      'SYSTEM & MIDI MENU: Opens Global Settings (MIDI Rx/Tx Channel, Clock Sync, Soft Thru, Auto Off).',
    menuDetail: 'MIDI CONFIGURATION',
  },
  [ControlId.PAD_16]: {
    id: ControlId.PAD_16,
    label: 'PAD 16 (D# / WRITE)',
    color: S1_COLORS.white,
    description: 'Step 16 trigger & Keyboard High D#.',
    shiftFunction: 'WRITE: Saves current patch and 64-step sequence to one of the 64 pattern slots.',
  },

  [ControlId.BTN_SHIFT]: {
    id: ControlId.BTN_SHIFT,
    label: 'SHIFT MODIFIER',
    color: S1_COLORS.red,
    description:
      'Hold [SHIFT] while turning any knob or pressing Pads 1–16 to access secondary parameters (printed in gold/yellow on the panel).',
    shiftFunction: 'Click to return to primary Overview mode.',
  },
};

export const S1_MANUAL_SECTIONS = [
  {
    title: 'Roland S-1 Tweak Synth Architecture (ACB SH-101 Engine)',
    content:
      'The Roland S-1 is a 4-voice polyphonic synthesizer powered by Analog Circuit Behavior (ACB) modeling of the classic Roland SH-101. It expands on the original monophonic legend by adding 4-voice polyphony (Poly, Unison, Chord, and Mono modes), Oscillator Drawing (OSC DRAW), Harmonic Chopping (OSC CHOP), a 64-step motion sequencer, D-Motion gyroscope control, and lush stereo Chorus, Delay, and Reverb.',
  },
  {
    title: 'Custom Waveform Drawing (OSC DRAW) & Harmonic Chopping (OSC CHOP)',
    content:
      'Hold SHIFT + PAD 5 (DRAW) to design custom oscillator waveforms directly on the 16 step pads. Turn the knobs to adjust the amplitude of each wave segment, and switch between stepped waves (for crunchy PPG/wavetable timbres) and sloped interpolation. Hold SHIFT + PAD 6 (CHOP) to slice the oscillator cycle into rhythmic overtones and metallic comb-like harmonics.',
  },
  {
    title: '64-Step Sequencer, Parameter Locks, Probability & Ratchets',
    content:
      'The S-1 sequencer stores 64 patterns of up to 64 steps each. In Step mode, hold any step pad (1–16) and play notes on the mini-keyboard or turn any front-panel knob (Cutoff, Resonance, LFO Rate, Delay) to parameter-lock values to that specific step. Hold a step and press SHIFT + PAD 10 (PROB) to assign trigger probability, or SHIFT + PAD 11 (SUB) to program 2x/3x/4x ratchets.',
  },
  {
    title: 'Complete MIDI CC Implementation & Clock Sync Reference',
    content:
      'Configure the MIDI Channel via SHIFT + PAD 15 (MENU) -> rCh (1–16). Key MIDI CCs include: Portamento Time (CC 5), LFO Rate (CC 3), LFO Wave (CC 12), OSC Range (CC 14), Pulse Width (CC 15), LFO Pitch Depth (CC 17), Sub Level (CC 19), Saw Level (CC 20), Noise Level (CC 23), Filter Env Depth (CC 24), LFO Filter Depth (CC 25), Env Sustain (CC 30), Resonance (CC 71), Env Release (CC 72), Env Attack (CC 73), Filter Cutoff (CC 74), Env Decay (CC 75), Reverb Level (CC 91), Delay Level (CC 92), and Chorus Level (CC 93).',
  },
];
