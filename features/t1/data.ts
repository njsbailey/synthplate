import { ControlId, ControlInfo } from './types';

export const T1_COLORS = {
  orange: '#FF6B00',
  cyan: '#00E5FF',
  magenta: '#FF00FF',
  green: '#00FF66',
  white: '#FFFFFF',
  pink: '#FF69B4',
  blue: '#38BDF8',
  yellow: '#FFCC00',
  gray: '#94A3B8',
  dark: '#111111',
};

export const CONTROLS: Record<ControlId, ControlInfo> = {
  // ==================== ROW 1 KNOBS ====================
  [ControlId.KNOB_STEPS]: {
    id: ControlId.KNOB_STEPS,
    label: 'STEPS',
    shortLabel: 'STEPS',
    color: T1_COLORS.orange,
    description:
      'Sets the number of steps in the active Euclidean cycle (1–16 steps per page, expandable up to 64 steps). Hold [VALUE] or press+turn to adjust.',
    secondaryFunction:
      'VELOCITY (CTRL + STEPS): Sets the base MIDI note velocity (1–127) for all triggers on the selected track.',
    trackEditFunction:
      'Step Edit: Hold any active step pad and turn STEPS to parameter-lock velocity or step subdivisions.',
    cycleFunction:
      'Cycle Scope: Adjusts step density for the specifically selected Cycle variation.',
    globalFunction: 'System: Displays firmware build and step engine quantization grid.',
  },
  [ControlId.KNOB_PULSES]: {
    id: ControlId.KNOB_PULSES,
    label: 'PULSES',
    shortLabel: 'PULSES',
    color: T1_COLORS.orange,
    description:
      'Distributes active triggers (pulses) as evenly as possible across the active STEPS using Bjorklund’s Euclidean algorithm.',
    secondaryFunction:
      'ROTATE (CTRL + PULSES): Rotates the Euclidean pattern forward or backward by step increments without altering interval spacing.',
    trackEditFunction:
      'Manual Toggle: Tap pads 1–16 while viewing PULSES to add or remove non-Euclidean manual step triggers.',
    cycleFunction:
      'Cycle Pulses: Locks a distinct pulse count into the selected Cycle slot for generative fills.',
  },
  [ControlId.KNOB_CYCLES]: {
    id: ControlId.KNOB_CYCLES,
    label: 'CYCLES',
    shortLabel: 'CYCLES',
    color: T1_COLORS.orange,
    description:
      'Sets the number of sub-cycles (1–16) within the track loop, enabling evolving multi-bar chord progressions and rhythmic turnarounds.',
    secondaryFunction:
      'CYCLE EDIT (CTRL + CYCLES): Selects individual Cycle pages on the 16 pads so parameters can be locked per bar.',
    cycleFunction:
      'Hold a Cycle pad and turn any parameter knob to offset Pitch, Pulses, or Voicing for that specific repetition.',
  },
  [ControlId.KNOB_DIVISION]: {
    id: ControlId.KNOB_DIVISION,
    label: 'DIVISION',
    shortLabel: 'DIV',
    color: T1_COLORS.orange,
    description:
      'Sets the track clock division relative to master tempo (1/1, 1/2, 1/4, 1/8, 1/16, 1/32, plus triplet and dotted ratios).',
    secondaryFunction:
      'SYNC MODE (CTRL + DIVISION): Selects whether division changes occur immediately (free) or quantized to the next bar.',
    globalFunction: 'Clock Resolution: Configures PPQN sync ratio for analog Clock In/Out.',
  },
  [ControlId.KNOB_VELOCITY]: {
    id: ControlId.KNOB_VELOCITY,
    label: 'VELOCITY / PROB',
    shortLabel: 'VEL',
    color: T1_COLORS.green,
    description:
      'Adjusts accent depth and dynamic velocity contour applied by the active Groove template.',
    secondaryFunction:
      'PROBABILITY (CTRL + VELOCITY): Sets the global percentage chance (0–100%) that any scheduled pulse or note trigger will fire.',
    trackEditFunction:
      'Hold a step pad and turn VELOCITY to lock per-step trigger probability.',
  },
  [ControlId.KNOB_SUSTAIN]: {
    id: ControlId.KNOB_SUSTAIN,
    label: 'SUSTAIN',
    shortLabel: 'SUS',
    color: T1_COLORS.green,
    description:
      'Controls MIDI Note-Off gate length from short staccato triggers (1%) to tied drone notes (100% legato).',
    secondaryFunction:
      'GLIDE / LEGATO (CTRL + SUSTAIN): Enables overlapping note gates to trigger mono-synth portamento slides.',
  },
  [ControlId.KNOB_PITCH]: {
    id: ControlId.KNOB_PITCH,
    label: 'PITCH',
    shortLabel: 'PITCH',
    color: T1_COLORS.blue,
    description:
      'Transposes the root note or chord inversion of the track within the active musical scale. Also toggles notes on the 16-pad keyboard.',
    secondaryFunction:
      'HARMONY (CTRL + PITCH): Shifts chord voicing inversions and diatonic intervals across the scale.',
    trackEditFunction:
      'Hold a step pad and turn PITCH to lock custom melodic notes or chords to individual steps.',
  },
  [ControlId.KNOB_LENGTH]: {
    id: ControlId.KNOB_LENGTH,
    label: 'LENGTH',
    shortLabel: 'LEN',
    color: T1_COLORS.white,
    description:
      'Sets the phrase reset boundary (polymeter length) after which the track resets to step 1.',
    secondaryFunction:
      'QUANTIZE (CTRL + LENGTH): Snaps micro-timed steps and humanization back toward the strict division grid.',
  },
  [ControlId.KNOB_TEMPO]: {
    id: ControlId.KNOB_TEMPO,
    label: 'TEMPO',
    shortLabel: 'TEMPO',
    color: T1_COLORS.white,
    description:
      'Sets the global project tempo (BPM). Pads display a visual binary/numeric readout of the current BPM.',
    secondaryFunction:
      'FINE BPM (CTRL + TEMPO): Adjusts tempo in 0.1 BPM increments or nudges phase alignment.',
    globalFunction:
      'Master Clock: Configures internal BPM vs external USB/DIN/Link clock priority.',
  },

  // ==================== ROW 2 KNOBS ====================
  [ControlId.KNOB_REPEATS]: {
    id: ControlId.KNOB_REPEATS,
    label: 'REPEATS',
    shortLabel: 'RPT',
    color: T1_COLORS.orange,
    description:
      'Generates note repeats (ratchets / arpeggiator strokes) after each primary Euclidean pulse.',
    secondaryFunction:
      'REPEAT OFFSET (CTRL + REPEATS): Shifts the start delay of the repeat burst or applies a decaying velocity slope.',
  },
  [ControlId.KNOB_TIME]: {
    id: ControlId.KNOB_TIME,
    label: 'TIME',
    shortLabel: 'TIME',
    color: T1_COLORS.orange,
    description:
      'Sets the time subdivision spacing for note REPEATS (independent of the main track DIVISION).',
    secondaryFunction:
      'PACE (CTRL + TIME): Accelerates or decelerates the speed of repeats over time (bouncing ball / exponential ratchets).',
  },
  [ControlId.KNOB_VOICING]: {
    id: ControlId.KNOB_VOICING,
    label: 'VOICING',
    shortLabel: 'VOICE',
    color: T1_COLORS.cyan,
    description:
      'Determines how multi-note chords and repeats are voiced (Polyphonic chord, Up/Down Arpeggio, Diverge, Converge, or Random).',
    secondaryFunction:
      'STYLE (CTRL + VOICING): Selects secondary algorithmic arpeggio permutations and octave foldback behavior.',
  },
  [ControlId.KNOB_RANGE]: {
    id: ControlId.KNOB_RANGE,
    label: 'RANGE',
    shortLabel: 'RNG',
    color: T1_COLORS.cyan,
    description:
      'Expands pitch movement across octaves and scale degrees, turning static chords into wide generative melodies.',
    secondaryFunction:
      'PHRASE (CTRL + RANGE): Adjusts the looping LFO/sloped contour that traverses the defined pitch range.',
  },
  [ControlId.KNOB_GROOVE]: {
    id: ControlId.KNOB_GROOVE,
    label: 'GROOVE',
    shortLabel: 'DYN',
    color: T1_COLORS.green,
    description:
      'Selects and scales dynamic velocity accent templates (e.g., 4/4 backbeat, tresillo, shaker humanize, crescendo).',
    secondaryFunction:
      'ACCENT CURVE (CTRL + GROOVE): Morphs the dynamic response curve between subtle ghost notes and hard accents.',
  },
  [ControlId.KNOB_TIMING]: {
    id: ControlId.KNOB_TIMING,
    label: 'TIMING',
    shortLabel: 'TIME',
    color: T1_COLORS.green,
    description:
      'Applies swing, shuffle, or drunken micro-timing offsets to steps and repeats.',
    secondaryFunction:
      'TRACK DELAY (CTRL + TIMING): Shifts the entire track earlier or later in milliseconds for tight hardware latency compensation.',
  },
  [ControlId.KNOB_HARMONY]: {
    id: ControlId.KNOB_HARMONY,
    label: 'HARMONY / SCALE',
    shortLabel: 'HARM',
    color: T1_COLORS.blue,
    description:
      'Rotates harmonic intervals and modal voicings across the active notes on the track.',
    secondaryFunction:
      'SCALE SELECT (CTRL + HARMONY): Uses Pads 1–7 to select musical scales (Major, Minor, Dorian, Phrygian, Pentatonic, Whole Tone, User) and root key.',
  },
  [ControlId.KNOB_CHANNEL]: {
    id: ControlId.KNOB_CHANNEL,
    label: 'CHANNEL',
    shortLabel: 'CH',
    color: T1_COLORS.white,
    description:
      'Assigns the outgoing MIDI Channel (1–16) for the selected track using Pads 1–16.',
    secondaryFunction:
      'PORT ROUTING (CTRL + CHANNEL): Selects physical output buses (USB MIDI, TRS DIN MIDI, CV/Gate channels, or Wi-Fi Ableton Link).',
    globalFunction:
      'MIDI Filter: Configures global MIDI input channel filtering and Program Change reception.',
  },
  [ControlId.KNOB_RANDOM]: {
    id: ControlId.KNOB_RANDOM,
    label: 'RANDOM',
    shortLabel: 'RND',
    color: T1_COLORS.magenta,
    description:
      'Global bipolar randomizer. Hold ANY knob and turn RANDOM to inject controlled, scale-quantized LFO/random modulation into that specific parameter!',
    secondaryFunction:
      'RANDOM RATE (CTRL + RANDOM): Sets the clock division speed at which the random modulation stream mutates.',
  },

  // ==================== PADS ====================
  [ControlId.PAD_1]: {
    id: ControlId.PAD_1,
    label: 'PAD 1 (TRACK 1)',
    color: T1_COLORS.orange,
    description: 'Selects Track 1. Double-tap to latch Track View. Hold + turn knobs to edit Track 1 parameters.',
    secondaryFunction: 'CTRL + Pad 1: Selects Major (Ionian) Scale in Scale Menu.',
    bankPatternFunction: 'Selects Bank 1 or Pattern 1.',
    trackEditFunction: 'Toggles Step 1 on/off in the Euclidean/Step grid.',
    cycleFunction: 'Selects Cycle 1 for per-bar parameter locking.',
  },
  [ControlId.PAD_2]: {
    id: ControlId.PAD_2,
    label: 'PAD 2 (TRACK 2)',
    color: T1_COLORS.orange,
    description: 'Selects Track 2. Hold multiple pads simultaneously to multi-edit tracks at once.',
    secondaryFunction: 'CTRL + Pad 2: Selects Minor (Aeolian) Scale in Scale Menu.',
    bankPatternFunction: 'Selects Bank 2 or Pattern 2.',
    trackEditFunction: 'Toggles Step 2 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 2 for per-bar parameter locking.',
  },
  [ControlId.PAD_3]: {
    id: ControlId.PAD_3,
    label: 'PAD 3 (TRACK 3)',
    color: T1_COLORS.orange,
    description: 'Selects Track 3. Supports Euclidean drum, mono synth, or poly chord sequencing.',
    secondaryFunction: 'CTRL + Pad 3: Selects Harmonic Minor Scale in Scale Menu.',
    bankPatternFunction: 'Selects Bank 3 or Pattern 3.',
    trackEditFunction: 'Toggles Step 3 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 3.',
  },
  [ControlId.PAD_4]: {
    id: ControlId.PAD_4,
    label: 'PAD 4 (TRACK 4)',
    color: T1_COLORS.orange,
    description: 'Selects Track 4.',
    secondaryFunction: 'CTRL + Pad 4: Selects Dorian Scale in Scale Menu.',
    bankPatternFunction: 'Selects Bank 4 or Pattern 4.',
    trackEditFunction: 'Toggles Step 4 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 4.',
  },
  [ControlId.PAD_5]: {
    id: ControlId.PAD_5,
    label: 'PAD 5 (TRACK 5)',
    color: T1_COLORS.orange,
    description: 'Selects Track 5.',
    secondaryFunction: 'CTRL + Pad 5: Selects Phrygian Scale in Scale Menu.',
    bankPatternFunction: 'Selects Bank 5 or Pattern 5.',
    trackEditFunction: 'Toggles Step 5 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 5.',
  },
  [ControlId.PAD_6]: {
    id: ControlId.PAD_6,
    label: 'PAD 6 (TRACK 6)',
    color: T1_COLORS.orange,
    description: 'Selects Track 6.',
    secondaryFunction: 'CTRL + Pad 6: Selects Pentatonic Minor Scale in Scale Menu.',
    bankPatternFunction: 'Selects Bank 6 or Pattern 6.',
    trackEditFunction: 'Toggles Step 6 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 6.',
  },
  [ControlId.PAD_7]: {
    id: ControlId.PAD_7,
    label: 'PAD 7 (TRACK 7)',
    color: T1_COLORS.orange,
    description: 'Selects Track 7.',
    secondaryFunction: 'CTRL + Pad 7: Selects Chromatic / User Custom Scale.',
    bankPatternFunction: 'Selects Bank 7 or Pattern 7.',
    trackEditFunction: 'Toggles Step 7 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 7.',
  },
  [ControlId.PAD_8]: {
    id: ControlId.PAD_8,
    label: 'PAD 8 (TRACK 8)',
    color: T1_COLORS.orange,
    description: 'Selects Track 8.',
    bankPatternFunction: 'Selects Bank 8 or Pattern 8.',
    trackEditFunction: 'Toggles Step 8 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 8.',
  },
  [ControlId.PAD_9]: {
    id: ControlId.PAD_9,
    label: 'PAD 9 (TRACK 9)',
    color: T1_COLORS.orange,
    description: 'Selects Track 9.',
    bankPatternFunction: 'Selects Bank 9 or Pattern 9.',
    trackEditFunction: 'Toggles Step 9 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 9.',
  },
  [ControlId.PAD_10]: {
    id: ControlId.PAD_10,
    label: 'PAD 10 (TRACK 10)',
    color: T1_COLORS.orange,
    description: 'Selects Track 10.',
    bankPatternFunction: 'Selects Bank 10 or Pattern 10.',
    trackEditFunction: 'Toggles Step 10 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 10.',
  },
  [ControlId.PAD_11]: {
    id: ControlId.PAD_11,
    label: 'PAD 11 (TRACK 11)',
    color: T1_COLORS.orange,
    description: 'Selects Track 11.',
    bankPatternFunction: 'Selects Bank 11 or Pattern 11.',
    trackEditFunction: 'Toggles Step 11 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 11.',
  },
  [ControlId.PAD_12]: {
    id: ControlId.PAD_12,
    label: 'PAD 12 (TRACK 12)',
    color: T1_COLORS.orange,
    description: 'Selects Track 12.',
    bankPatternFunction: 'Selects Bank 12 or Pattern 12.',
    trackEditFunction: 'Toggles Step 12 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 12.',
  },
  [ControlId.PAD_13]: {
    id: ControlId.PAD_13,
    label: 'PAD 13 (TRACK 13)',
    color: T1_COLORS.orange,
    description: 'Selects Track 13.',
    bankPatternFunction: 'Selects Bank 13 or Pattern 13.',
    trackEditFunction: 'Toggles Step 13 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 13.',
  },
  [ControlId.PAD_14]: {
    id: ControlId.PAD_14,
    label: 'PAD 14 (TRACK 14)',
    color: T1_COLORS.orange,
    description: 'Selects Track 14.',
    bankPatternFunction: 'Selects Bank 14 or Pattern 14.',
    trackEditFunction: 'Toggles Step 14 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 14.',
  },
  [ControlId.PAD_15]: {
    id: ControlId.PAD_15,
    label: 'PAD 15 (TRACK 15)',
    color: T1_COLORS.orange,
    description: 'Selects Track 15.',
    bankPatternFunction: 'Selects Bank 15 or Pattern 15.',
    trackEditFunction: 'Toggles Step 15 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 15.',
  },
  [ControlId.PAD_16]: {
    id: ControlId.PAD_16,
    label: 'PAD 16 (TRACK 16)',
    color: T1_COLORS.orange,
    description: 'Selects Track 16.',
    bankPatternFunction: 'Selects Bank 16 or Pattern 16.',
    trackEditFunction: 'Toggles Step 16 on/off in the Step grid.',
    cycleFunction: 'Selects Cycle 16.',
  },

  // ==================== BUTTONS ====================
  [ControlId.BTN_PLAY]: {
    id: ControlId.BTN_PLAY,
    label: 'PLAY / STOP',
    color: T1_COLORS.green,
    description: 'Starts or stops the master internal sequencer transport.',
    secondaryFunction: 'CTRL + PLAY: Restarts pattern from Step 1 without stopping external clock sync.',
  },
  [ControlId.BTN_PATTERN]: {
    id: ControlId.BTN_PATTERN,
    label: 'PATTERN',
    color: T1_COLORS.blue,
    description: 'Hold and press Pads 1–16 to switch or chain patterns within the active bank.',
    secondaryFunction: 'SELECT (CTRL + PATTERN): Queues pattern changes to launch at the end of the bar.',
    bankPatternFunction: 'Hold PATTERN and press sequential pads to create an automated multi-pattern chain.',
  },
  [ControlId.BTN_CLEAR]: {
    id: ControlId.BTN_CLEAR,
    label: 'CLEAR / COPY',
    color: T1_COLORS.gray,
    description: 'Hold CLEAR + tap a Track, Step, Cycle, or Pattern pad to reset it to default.',
    secondaryFunction: 'COPY / PASTE (CTRL + CLEAR): Hold CTRL + CLEAR, tap source pad, then tap destination pad to duplicate any track, cycle, or pattern!',
  },
  [ControlId.BTN_CTRL]: {
    id: ControlId.BTN_CTRL,
    label: 'CTRL (MODIFIER)',
    color: T1_COLORS.yellow,
    description: 'Primary modifier key. Hold [CTRL] to access all secondary functions printed underneath the knobs and buttons.',
    secondaryFunction: 'Active Modifier: Unlocks Velocity, Rotate, Probability, Harmony, Scale, and Copy/Save.',
  },
  [ControlId.BTN_BANK]: {
    id: ControlId.BTN_BANK,
    label: 'BANK / SAVE',
    color: T1_COLORS.blue,
    description: 'Hold BANK + tap Pads 1–16 to load one of the 16 project banks.',
    secondaryFunction: 'SAVE (CTRL + BANK): Hold CTRL + BANK and tap the active Bank pad to permanently save your project to non-volatile flash.',
    bankPatternFunction: 'Each of the 16 Banks stores 16 Patterns (256 total patterns).',
  },
  [ControlId.BTN_GLOBAL]: {
    id: ControlId.BTN_GLOBAL,
    label: 'GLOBAL',
    color: T1_COLORS.white,
    description: 'Virtual reference for global MIDI routing, Wi-Fi Ableton Link, and CV calibration.',
  },
  [ControlId.BTN_TEMP]: {
    id: ControlId.BTN_TEMP,
    label: 'TEMP',
    color: T1_COLORS.cyan,
    description:
      'Performance Macro Snapshot! Hold [TEMP] while twisting any combination of knobs or muting tracks; the moment you release [TEMP], the pattern snaps back to its saved state.',
    secondaryFunction: 'LATCH TEMP (CTRL + TEMP): Commits your temporary live performance tweaks permanently into the pattern.',
  },
  [ControlId.BTN_MUTE]: {
    id: ControlId.BTN_MUTE,
    label: 'MUTE',
    color: T1_COLORS.pink,
    description: 'Hold MUTE (or double-tap to latch Mute Mode) and tap Pads 1–16 to mute or unmute tracks.',
    secondaryFunction: 'QUANTIZED MUTE (CTRL + MUTE): Queues track mutes to toggle cleanly on the next bar downbeat.',
  },

  // ==================== REAR PANEL ====================
  [ControlId.MIDI_DIN]: {
    id: ControlId.MIDI_DIN,
    label: 'MIDI TRS (TYPE A)',
    color: T1_COLORS.gray,
    description: '3.5mm TRS MIDI Type-A In, Out, and Thru ports for hardware synths and drum machines.',
  },
  [ControlId.MIDI_USB]: {
    id: ControlId.MIDI_USB,
    label: 'USB-C HOST / DEVICE',
    color: T1_COLORS.gray,
    description: 'USB-C port supporting class-compliant MIDI, power, and T-1 Config desktop companion app.',
  },
  [ControlId.CV_GATE]: {
    id: ControlId.CV_GATE,
    label: 'CV & GATE I/O',
    color: T1_COLORS.gray,
    description: '6 configurable analog CV/Gate/Modulation outputs plus Clock Sync In/Out for Eurorack modular rigs.',
  },
};

export const T1_MANUAL_SECTIONS = [
  {
    title: 'Euclidean Rhythm Engine & Bjorklund Spacing',
    content:
      'Every track on the Torso T-1 starts with a Euclidean rhythm generator. Set the loop length with STEPS (1–64) and add triggers with PULSES. The T-1 automatically spaces those pulses as evenly as possible across the step grid to produce classic polyrhythms, tresillos, and clave patterns. Hold CTRL and turn PULSES (ROTATE) to shift the downbeat offset of the pattern.',
  },
  {
    title: 'Per-Parameter Random Modulation Matrix (RANDOM Knob)',
    content:
      'Unlike traditional sequencers with fixed LFOs, the T-1 allows any parameter on the faceplate to be randomized independently. Simply hold a track pad, hold down the target parameter knob (such as PITCH, SUSTAIN, REPEATS, or DIVISION), and turn the RANDOM knob clockwise for bipolar modulation or counter-clockwise for unipolar modulation. Hold CTRL + RANDOM (RATE) to set the speed of the modulation stream.',
  },
  {
    title: 'Cycles: Multi-Bar Progressions & Generative Variations',
    content:
      'Cycles allow a track to evolve across multiple bars without chaining separate patterns. Turn CYCLES to set how many sub-bars (1–16) the track cycles through. Hold CTRL + CYCLES to display the Cycle slots on Pads 1–16; hold any Cycle pad and turn PITCH, PULSES, or VOICING to parameter-lock chord changes or drum fills on specific bars (for example, a fill every 4th bar).',
  },
  {
    title: 'TEMP Performance Mode & Live Improvisation',
    content:
      'The [TEMP] button is the T-1’s signature live performance tool. Hold down [TEMP] and go wild: crank up REPEATS, transpose PITCH, increase RANDOM, or mute/solo tracks. As soon as you release [TEMP], all 16 tracks immediately revert to their original state before [TEMP] was held. If you discover a happy accident while holding [TEMP], tap [CTRL] before releasing to commit those changes permanently.',
  },
  {
    title: 'Harmonic Scales, Voicing & Repeat Arpeggiation',
    content:
      'Hold a track pad and press PITCH to view a 16-key folded keyboard on the pads, toggling chord notes on or off. Turn VOICING and RANGE to spread those chord notes across octaves, and use REPEATS + TIME + PACE to create accelerating or decelerating arpeggios and ratchets. Hold CTRL + HARMONY (SCALE) to lock the track to one of 7 scales so even extreme random pitch modulation stays 100% in key.',
  },
];
