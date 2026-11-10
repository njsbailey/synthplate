import { ControlId, ControlInfo } from './types';

export const ST_COLORS = {
  orange: '#e1a22b',
  white: '#dfe1e6',
  red: '#ff3d3d',
  green: '#46ff68',
  dark: '#222325',
  blue: '#4DBCE9',
};

export const CONTROLS: Record<ControlId, ControlInfo> = {
  // --- ENCODERS ---
  [ControlId.KNOB_MAIN]: {
    id: ControlId.KNOB_MAIN,
    label: 'MAIN VOLUME',
    color: ST_COLORS.white,
    description: 'Controls master analog stereo output and headphone output level.',
  },
  [ControlId.KNOB_LEVEL]: {
    id: ControlId.KNOB_LEVEL,
    label: 'LEVEL / DATA',
    color: ST_COLORS.white,
    description:
      'Adjusts track volume for the active digital or analog voice (1–12) or scrolls menu lists.',
    funcDescription:
      'SOUND BROWSER (FUNC + LEVEL): Opens the +Drive Sound Browser to audition and load synth presets.',
    gridDescription:
      'SOUND LOCK: Hold any step trigger and turn LEVEL/DATA to lock a completely different synth preset to that step!',
  },
  [ControlId.KNOB_A]: {
    id: ControlId.KNOB_A,
    label: 'DATA ENCODER A',
    color: ST_COLORS.white,
    description:
      'Controls the top-left parameter on the OLED screen (e.g., Pitch/Tune in SYN, Note in TRIG, Attack in FLTR).',
    funcDescription: 'SNAP VALUE (FUNC + TURN): Jumps between semitones or octave intervals.',
    gridDescription: 'PARAMETER LOCK: Hold any step trigger and turn Encoder A to lock pitch or synthesis parameters.',
    globalDescription: 'MIDI CONFIG: Navigates MIDI configuration sub-menus.',
  },
  [ControlId.KNOB_B]: {
    id: ControlId.KNOB_B,
    label: 'DATA ENCODER B',
    color: ST_COLORS.white,
    description:
      'Controls the second top-row parameter (e.g., Sweep Time in SYN, Velocity in TRIG, Filter Decay in FLTR).',
    funcDescription: 'SNAP VALUE (FUNC + TURN): Snaps parameter to quantized detents.',
    gridDescription: 'PARAMETER LOCK: Hold a step trigger and turn Encoder B to lock value.',
    globalDescription: 'MIDI CHANNELS: Assigns MIDI channels for Tracks 1–4.',
  },
  [ControlId.KNOB_C]: {
    id: ControlId.KNOB_C,
    label: 'DATA ENCODER C',
    color: ST_COLORS.white,
    description:
      'Controls the third top-row parameter (e.g., FM/Harmonic Depth in SYN, Gate Length in TRIG, Filter Sustain in FLTR).',
    funcDescription: 'SNAP VALUE (FUNC + TURN): Snaps parameter to key landmarks.',
    gridDescription: 'PARAMETER LOCK: Hold a step trigger and turn Encoder C to lock value.',
    globalDescription: 'MIDI CHANNELS: Assigns MIDI channels for Tracks 5–8.',
  },
  [ControlId.KNOB_D]: {
    id: ControlId.KNOB_D,
    label: 'DATA ENCODER D',
    color: ST_COLORS.white,
    description:
      'Controls the top-right parameter (e.g., Decay/Color in SYN, Trig Probability/Condition in TRIG, Release in FLTR).',
    funcDescription: 'SNAP VALUE (FUNC + TURN): Snaps parameter to musical intervals.',
    gridDescription: 'TRIG CONDITION: Hold a step trigger in TRIG page and turn Encoder D to lock probability or A:B ratios.',
    globalDescription: 'MIDI CHANNELS: Assigns MIDI channels for Tracks 9–12.',
  },
  [ControlId.KNOB_E]: {
    id: ControlId.KNOB_E,
    label: 'DATA ENCODER E',
    color: ST_COLORS.white,
    description:
      'Controls the bottom-left parameter (e.g., Filter Cutoff Frequency in FLTR or Analog Drive in FX Block).',
    funcDescription: 'CONTROL ALL (TRK + TURN): Hold [TRK] and turn Encoder E to sweep Filter Cutoff across all 12 synth tracks!',
    gridDescription: 'PARAMETER LOCK: Hold a step trigger and turn Encoder E to lock Filter Cutoff per step.',
    globalDescription: 'MIDI PORT CONFIG: Selects Output Port routing (MIDI DIN, USB, or MIDI+USB).',
  },
  [ControlId.KNOB_F]: {
    id: ControlId.KNOB_F,
    label: 'DATA ENCODER F',
    color: ST_COLORS.white,
    description:
      'Controls the second bottom-row parameter (e.g., Filter Resonance in FLTR or Detune/Symmetry in SYN).',
    funcDescription: 'SNAP VALUE (FUNC + TURN): Snaps parameter to key detents.',
    gridDescription: 'PARAMETER LOCK: Hold a step trigger and turn Encoder F to lock Resonance per step.',
    globalDescription: 'MIDI PORT CONFIG: Selects Input Port source (MIDI DIN, USB, or MIDI+USB).',
  },
  [ControlId.KNOB_G]: {
    id: ControlId.KNOB_G,
    label: 'DATA ENCODER G',
    color: ST_COLORS.white,
    description:
      'Controls the third bottom-row parameter (e.g., Filter Type/Slope in FLTR or Noise/Punch in SYN).',
    funcDescription: 'SNAP VALUE (FUNC + TURN): Snaps parameter to quantized steps.',
    gridDescription: 'PARAMETER LOCK: Hold a step trigger and turn Encoder G to lock value.',
    globalDescription: 'MIDI SYNC: Toggles Clock Send and Clock Receive.',
  },
  [ControlId.KNOB_H]: {
    id: ControlId.KNOB_H,
    label: 'DATA ENCODER H',
    color: ST_COLORS.white,
    description:
      'Controls the bottom-right parameter (e.g., Filter Envelope Depth in FLTR or Overdrive in AMP).',
    funcDescription: 'SNAP VALUE (FUNC + TURN): Snaps bipolar depth to 0 or +/-64.',
    gridDescription: 'PARAMETER LOCK: Hold a step trigger and turn Encoder H to lock value.',
    globalDescription: 'MIDI SYNC: Toggles Transport and Program Change Send/Receive.',
  },

  // --- TOP PAGE BUTTONS ---
  [ControlId.BTN_TRIG]: {
    id: ControlId.BTN_TRIG,
    label: 'TRIG PAGE',
    color: ST_COLORS.white,
    description:
      'Selects the TRIG parameter page (Note, Velocity, Length, Trig Condition/Probability, Filter/LFO Trig switches).',
    funcDescription: 'QUANTIZE (FUNC + TRIG): Opens track and global note quantization settings.',
  },
  [ControlId.BTN_SRC]: {
    id: ControlId.BTN_SRC,
    label: 'SYN PAGE (MACHINE)',
    color: ST_COLORS.white,
    description:
      'Selects the SYNTHESIS page. Double-press to open the Machine list (over 35 digital and analog drum/melodic synth engines, plus Swarm, SY Bits, and Chord).',
    funcDescription: 'MACHINE SELECT (FUNC + SYN): Directly opens the Machine list for the active track.',
  },
  [ControlId.BTN_FLTR]: {
    id: ControlId.BTN_FLTR,
    label: 'FLTR PAGE',
    color: ST_COLORS.white,
    description:
      'Selects the FILTER page (Multi-mode digital filter + base-width filter on Tracks 1–8; true analog multi-mode filter on Tracks 9–11 and Analog FX Track).',
    funcDescription: 'FILTER ROUTING (FUNC + FLTR): Configures filter routing and key tracking.',
  },
  [ControlId.BTN_AMP]: {
    id: ControlId.BTN_AMP,
    label: 'AMP PAGE',
    color: ST_COLORS.white,
    description:
      'Selects the AMPLIFIER page (ADSR/AHD Envelope, Overdrive, Delay Send, Reverb Send, Pan, and Volume).',
    funcDescription: 'EUCLIDEAN SEQUENCER (FUNC + AMP): Engages the dual-generator Euclidean sequencer for the active track.',
  },
  [ControlId.BTN_FX]: {
    id: ControlId.BTN_FX,
    label: 'FX PAGE (DELAY & REVERB)',
    color: ST_COLORS.white,
    description:
      'Edits global Stereo Delay and Reverb parameters (or Analog Drive/Filter Envelope when the FX Track is selected).',
    funcDescription:
      'ANALOG FX ROUTING (FUNC + FX): Opens the Analog FX Block routing matrix—toggle Trigs 1–12 and Ext In to send tracks through the analog drive & filter!',
  },
  [ControlId.BTN_MOD]: {
    id: ControlId.BTN_MOD,
    label: 'LFO PAGE',
    color: ST_COLORS.white,
    description:
      'Selects the dual LFO modulation pages (2 assignable LFOs per track, including the Analog FX Track!).',
    funcDescription: 'MIXER (FUNC + LFO): Opens the internal 12-track + External Input level mixer.',
  },

  // --- FUNCTION ROW ---
  [ControlId.BTN_FUNC]: {
    id: ControlId.BTN_FUNC,
    label: 'FUNC (MODIFIER)',
    color: ST_COLORS.red,
    description:
      'Primary modifier key. Hold [FUNC] to access all secondary functions printed below buttons.',
  },
  [ControlId.BTN_PERFORM]: {
    id: ControlId.BTN_PERFORM,
    label: 'FX TRACK (ANALOG BLOCK)',
    color: ST_COLORS.orange,
    description:
      'Selects the dedicated 13th Track: the Analog FX Block! Sequence rhythmic filter p-locks, analog VCA ducking (pseudo-sidechain), and analog drive automation.',
    funcDescription: 'FX ROUTING: Hold [FUNC] + [FX] to choose which tracks pass through the Analog FX Block.',
  },
  [ControlId.BTN_SAVE_PROJ]: {
    id: ControlId.BTN_SAVE_PROJ,
    label: 'SAVE PROJECT',
    color: ST_COLORS.white,
    description: 'Quick-saves the active project to the +Drive.',
    funcDescription: 'PROJECT MENU: Opens Project Manager to load/manage projects.',
  },
  [ControlId.BTN_SAMPLES]: {
    id: ControlId.BTN_SAMPLES,
    label: 'TRIG MODIFIERS (MOD)',
    color: ST_COLORS.white,
    description:
      'Activates Trig Modifiers mode! Assign Trigs 13–16 to expressive Retrig (Ratchet) speeds, 4-level Velocity steps, or custom Parameter Macros.',
    funcDescription: 'MODIFIER SETUP (FUNC + MOD): Configures Retrig rate, Velocity levels, and macro targets for Modifiers A & B.',
  },
  [ControlId.BTN_TAP]: {
    id: ControlId.BTN_TAP,
    label: 'TEMPO / TAP',
    color: ST_COLORS.white,
    description: 'Opens the Tempo & Swing menu. Hold [FUNC] and tap 4+ times for live Tap Tempo.',
    funcDescription: 'METRONOME (FUNC + TEMPO): Toggles the click track.',
  },

  // --- UTILITY ---
  [ControlId.BTN_COPY]: {
    id: ControlId.BTN_COPY,
    label: 'REC / COPY',
    color: ST_COLORS.red,
    description: 'Toggles Grid Recording Mode (solid red) or Live Recording Mode ([REC] + [PLAY]).',
    funcDescription: 'COPY (FUNC + REC): Copies the active Pattern, Track, Page, or held Step Trigger.',
  },
  [ControlId.BTN_CLEAR]: {
    id: ControlId.BTN_CLEAR,
    label: 'PLAY / CLEAR',
    color: ST_COLORS.green,
    description: 'Starts or pauses the sequencer transport.',
    funcDescription: 'CLEAR (FUNC + PLAY): Clears the active Pattern, Track, Page, or held Step Trigger.',
  },
  [ControlId.BTN_PASTE]: {
    id: ControlId.BTN_PASTE,
    label: 'STOP / PASTE',
    color: ST_COLORS.white,
    description: 'Stops the sequencer transport. Double-press to silence FX tails.',
    funcDescription: 'PASTE (FUNC + STOP): Pastes the copied Pattern, Track, Page, or Step Trigger.',
  },
  [ControlId.BTN_KB]: {
    id: ControlId.BTN_KB,
    label: 'KEYBOARD / SCALE',
    color: ST_COLORS.white,
    description: 'Toggles the 2-octave Chromatic or Scale-folded keyboard on the 16 Trig keys.',
    funcDescription: 'KB SETUP (FUNC + KB): Selects musical scale, root note, and chord mode.',
  },

  // --- MODES ---
  [ControlId.BTN_TRK]: {
    id: ControlId.BTN_TRK,
    label: 'TRK / MUTE / CTRL-ALL',
    color: ST_COLORS.white,
    description:
      'Hold [TRK] + press Trig 1–12 to select a track. Hold [TRK] + turn any encoder for CONTROL ALL across all 12 synth tracks!',
    funcDescription: 'MUTE MODE (FUNC + TRK): Enters Global Mute Mode (green) or Pattern Mute Mode (purple).',
  },
  [ControlId.BTN_PTN]: {
    id: ControlId.BTN_PTN,
    label: 'PTN / BANK',
    color: ST_COLORS.white,
    description: 'Hold [PTN] + press Trig 1–16 to switch patterns.',
    funcDescription: 'BANK SELECT (FUNC + PTN): Press [FUNC] + [PTN] + Trig 1–8 to select Banks A–H.',
  },
  [ControlId.BTN_SONG]: {
    id: ControlId.BTN_SONG,
    label: 'SONG MODE',
    color: ST_COLORS.white,
    description: 'Toggles Song Mode playback.',
    funcDescription: 'SONG EDIT (FUNC + SONG): Opens the Song Mode arrangement editor.',
  },
  [ControlId.BTN_SETTINGS]: {
    id: ControlId.BTN_SETTINGS,
    label: 'SETTINGS / GLOBAL',
    color: ST_COLORS.white,
    description: 'Opens System, MIDI Config, and Overbridge settings.',
    globalDescription: 'Interactive MIDI Configuration Hub (see MIDI Guide below).',
  },

  // --- NAV ---
  [ControlId.BTN_YES]: {
    id: ControlId.BTN_YES,
    label: 'YES / TEMP SAVE',
    color: ST_COLORS.white,
    description: 'Confirms menu selection or previews sounds.',
    funcDescription: 'TEMP SAVE (FUNC + YES): Saves pattern state to temporary memory for live performance mangling.',
  },
  [ControlId.BTN_NO]: {
    id: ControlId.BTN_NO,
    label: 'NO / RELOAD',
    color: ST_COLORS.white,
    description: 'Exits menu or cancels dialog.',
    funcDescription: 'INSTANT RELOAD (FUNC + NO): Instantly restores pattern to last Temp-Save state!',
  },
  [ControlId.BTN_PAGE]: {
    id: ControlId.BTN_PAGE,
    label: 'PAGE / FILL',
    color: ST_COLORS.white,
    description: 'Cycles through pattern pages (1–4, up to 64 steps). Hold during playback to trigger FILL conditions.',
    funcDescription: 'SCALE SETUP (FUNC + PAGE): Configures pattern length and per-track polymeter dividers.',
  },
  [ControlId.BTN_UP]: {
    id: ControlId.BTN_UP,
    label: 'UP / RATCHET +',
    color: ST_COLORS.white,
    description: 'Navigates up in menus or transposes keyboard octave up.',
  },
  [ControlId.BTN_DOWN]: {
    id: ControlId.BTN_DOWN,
    label: 'DOWN / RATCHET -',
    color: ST_COLORS.white,
    description: 'Navigates down in menus or transposes keyboard octave down.',
  },
  [ControlId.BTN_LEFT]: {
    id: ControlId.BTN_LEFT,
    label: 'LEFT / MICRO-TIMING',
    color: ST_COLORS.white,
    description: 'Navigates left. Hold a Step Trig + Left/Right to nudge Micro-Timing.',
  },
  [ControlId.BTN_RIGHT]: {
    id: ControlId.BTN_RIGHT,
    label: 'RIGHT / MICRO-TIMING',
    color: ST_COLORS.white,
    description: 'Navigates right. Hold a Step Trig + Left/Right to nudge Micro-Timing.',
  },

  // --- TRIGS 1-16 ---
  [ControlId.TRIG_1]: { id: ControlId.TRIG_1, label: 'TRIG 1 (DIGITAL TRK 1)', color: ST_COLORS.red, description: 'Track 1: 8-Voice Digital Synth/Drum Engine (BD, SD, Tone, Chord, SY Bits, Swarm).', gridDescription: 'Step 1 Trigger. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 1 Mute.' },
  [ControlId.TRIG_2]: { id: ControlId.TRIG_2, label: 'TRIG 2 (DIGITAL TRK 2)', color: ST_COLORS.orange, description: 'Track 2: Digital Synth/Drum Engine or MIDI Track.', gridDescription: 'Step 2 Trigger.', muteDescription: 'Toggles Track 2 Mute.' },
  [ControlId.TRIG_3]: { id: ControlId.TRIG_3, label: 'TRIG 3 (DIGITAL TRK 3)', color: ST_COLORS.white, description: 'Track 3: Digital Synth/Drum Engine or MIDI Track.', gridDescription: 'Step 3 Trigger.', muteDescription: 'Toggles Track 3 Mute.' },
  [ControlId.TRIG_4]: { id: ControlId.TRIG_4, label: 'TRIG 4 (DIGITAL TRK 4)', color: ST_COLORS.red, description: 'Track 4: Digital Synth/Drum Engine or MIDI Track.', gridDescription: 'Step 4 Trigger.', muteDescription: 'Toggles Track 4 Mute.' },
  [ControlId.TRIG_5]: { id: ControlId.TRIG_5, label: 'TRIG 5 (DIGITAL TRK 5)', color: ST_COLORS.white, description: 'Track 5: Digital Synth/Drum Engine or MIDI Track.', gridDescription: 'Step 5 Trigger.', muteDescription: 'Toggles Track 5 Mute.' },
  [ControlId.TRIG_6]: { id: ControlId.TRIG_6, label: 'TRIG 6 (DIGITAL TRK 6)', color: ST_COLORS.white, description: 'Track 6: Digital Synth/Drum Engine or MIDI Track.', gridDescription: 'Step 6 Trigger.', muteDescription: 'Toggles Track 6 Mute.' },
  [ControlId.TRIG_7]: { id: ControlId.TRIG_7, label: 'TRIG 7 (DIGITAL TRK 7)', color: ST_COLORS.white, description: 'Track 7: Digital Synth/Drum Engine or MIDI Track.', gridDescription: 'Step 7 Trigger.', muteDescription: 'Toggles Track 7 Mute.' },
  [ControlId.TRIG_8]: { id: ControlId.TRIG_8, label: 'TRIG 8 (DIGITAL TRK 8)', color: ST_COLORS.white, description: 'Track 8: Digital Synth/Drum Engine or MIDI Track.', gridDescription: 'Step 8 Trigger.', muteDescription: 'Toggles Track 8 Mute.' },
  [ControlId.TRIG_9]: { id: ControlId.TRIG_9, label: 'TRIG 9 (ANALOG DRUM/VCO 9)', color: ST_COLORS.red, description: 'Track 9: True Analog Voice (BD Hard/Classic/FM, SD Hard, SY Dual VCO, Impulse).', gridDescription: 'Step 9 Trigger.', muteDescription: 'Toggles Analog Track 9 Mute.' },
  [ControlId.TRIG_10]: { id: ControlId.TRIG_10, label: 'TRIG 10 (ANALOG DRUM/VCO 10)', color: ST_COLORS.white, description: 'Track 10: True Analog Voice (BD, SD, RS, CP, Dual VCO, Acid Raw).', gridDescription: 'Step 10 Trigger.', muteDescription: 'Toggles Analog Track 10 Mute.' },
  [ControlId.TRIG_11]: { id: ControlId.TRIG_11, label: 'TRIG 11 (ANALOG DRUM/VCO 11)', color: ST_COLORS.red, description: 'Track 11: True Analog Voice (BD, SD, BT, LT, Dual VCO).', gridDescription: 'Step 11 Trigger.', muteDescription: 'Toggles Analog Track 11 Mute.' },
  [ControlId.TRIG_12]: { id: ControlId.TRIG_12, label: 'TRIG 12 (ANALOG CYMBAL/HH 12)', color: ST_COLORS.orange, description: 'Track 12: Dedicated Analog Cymbal / Hi-Hat / Metallic Noise Voice (CH, OH, CY, CB, UT).', gridDescription: 'Step 12 Trigger.', muteDescription: 'Toggles Analog Track 12 Mute.' },
  [ControlId.TRIG_13]: { id: ControlId.TRIG_13, label: 'TRIG 13 (MODIFIER 1)', color: ST_COLORS.white, description: 'Trig Modifier 1: Retrig / Velocity / Custom Parameter Macro trigger.', gridDescription: 'Step 13 Trigger.', muteDescription: 'Modifier 1 Pad.' },
  [ControlId.TRIG_14]: { id: ControlId.TRIG_14, label: 'TRIG 14 (MODIFIER 2)', color: ST_COLORS.red, description: 'Trig Modifier 2: Retrig / Velocity / Custom Parameter Macro trigger.', gridDescription: 'Step 14 Trigger.', muteDescription: 'Modifier 2 Pad.' },
  [ControlId.TRIG_15]: { id: ControlId.TRIG_15, label: 'TRIG 15 (MODIFIER 3)', color: ST_COLORS.red, description: 'Trig Modifier 3: Retrig / Velocity / Custom Parameter Macro trigger.', gridDescription: 'Step 15 Trigger.', muteDescription: 'Modifier 3 Pad.' },
  [ControlId.TRIG_16]: { id: ControlId.TRIG_16, label: 'TRIG 16 (MODIFIER 4)', color: ST_COLORS.green, description: 'Trig Modifier 4: Retrig / Velocity / Custom Parameter Macro trigger.', gridDescription: 'Step 16 Trigger.', muteDescription: 'Modifier 4 Pad.' },

  // --- PORTS ---
  [ControlId.PORTS_AUDIO]: {
    id: ControlId.PORTS_AUDIO,
    label: 'BALANCED AUDIO I/O',
    color: ST_COLORS.white,
    description:
      'Balanced 1/4" TRS Stereo Main Out, Stereo External Audio In (routable through the Analog FX Block!), and Headphone Out.',
  },
  [ControlId.PORTS_MIDI]: {
    id: ControlId.PORTS_MIDI,
    label: 'MIDI IN / OUT / THRU & USB',
    color: ST_COLORS.white,
    description:
      '5-Pin DIN MIDI In, Out, and Thru plus USB Audio/MIDI & Overbridge multi-track DAW integration.',
  },

  // UNUSED IN SVG
  [ControlId.BTN_REC]: { id: ControlId.BTN_REC, label: 'REC', color: ST_COLORS.red, description: 'Recording' },
  [ControlId.BTN_PLAY]: { id: ControlId.BTN_PLAY, label: 'PLAY', color: ST_COLORS.white, description: 'Play' },
  [ControlId.BTN_STOP]: { id: ControlId.BTN_STOP, label: 'STOP', color: ST_COLORS.white, description: 'Stop' },
  [ControlId.BTN_BANK]: { id: ControlId.BTN_BANK, label: 'BANK', color: ST_COLORS.white, description: 'Bank' },
};

export const SYNTAKT_MANUAL_SECTIONS = [
  {
    title: '12-Track Hybrid Architecture (8 Digital + 4 Analog Voices)',
    content:
      'Syntakt fuses 8 digital synthesis tracks (Tracks 1–8: FM percussion, wavetable/chord synths, physical modeling, and supersaw swarms) with 4 true analog tracks: Tracks 9–11 feature analog drum and Dual VCO monosynth circuits with analog multi-mode filters, while Track 12 is a dedicated analog cymbal, hi-hat, and metallic noise engine.',
  },
  {
    title: 'The 13th Track: Sequenceable Analog FX Block & Ducking',
    content:
      'Press [FX TRACK] to select Syntakt’s secret weapon: a dedicated stereo Analog Drive, Analog Multi-Mode Filter, Analog VCA, and Delay/Reverb bus with its own 64-step sequencer and 2 LFOs! Press [FUNC] + [FX] to choose which tracks (1–12, Delay, Reverb, or External Audio Inputs) pass through the Analog FX Block. Place triggers on the FX Track sequencer with an inverted AMP envelope to create rhythmic sidechain-style pumping without an external compressor.',
  },
  {
    title: 'Expressive Trig Modifiers (Retrigs, Velocity & Custom Macros)',
    content:
      'Press the [MOD] (Modifiers) button to turn Trigs 13–16 into four expressive performance pads for the selected track. In Retrig mode, holding Trigs 13–16 fires 1/8, 1/16, 1/32, or 1/64 drum rolls. In Velocity mode, they trigger 4 distinct velocity levels (ghost notes to hard accents). In Trig Mode A/B, they trigger custom 4-parameter sound design macros.',
  },
  {
    title: 'Control All, Sound Locks & Instant Pattern Reload',
    content:
      'In Grid Recording mode, hold any step trigger and turn the [LEVEL/DATA] encoder to lock a completely different synth preset ("Sound Lock") from the Sound Pool onto a single step—letting one track play kick, snare, bass, and chord stabs in the same bar. Hold [TRK] and turn any parameter encoder to morph all digital or analog tracks simultaneously, then press [FUNC] + [NO] to snap back to your saved pattern.',
  },
];
