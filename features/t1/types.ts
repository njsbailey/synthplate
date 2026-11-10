
export enum AppMode {
  OVERVIEW = 'OVERVIEW',
  SECONDARY = 'SECONDARY',      // CTRL + functions
  BANK_PATTERN = 'BANK_PATTERN', // Bank/Pattern selection
  TRACK_EDIT = 'TRACK_EDIT',     // Step editing mode
  CYCLE = 'CYCLE',               // Cycle/Progression mode
  GLOBAL = 'GLOBAL',             // Global settings
}

export enum ControlId {
  // Row 1 Knobs (Top)
  KNOB_STEPS = 'KNOB_STEPS',
  KNOB_PULSES = 'KNOB_PULSES',
  KNOB_CYCLES = 'KNOB_CYCLES',
  KNOB_DIVISION = 'KNOB_DIVISION',
  KNOB_VELOCITY = 'KNOB_VELOCITY',
  KNOB_SUSTAIN = 'KNOB_SUSTAIN',
  KNOB_PITCH = 'KNOB_PITCH',
  KNOB_LENGTH = 'KNOB_LENGTH',
  KNOB_TEMPO = 'KNOB_TEMPO',

  // Row 2 Knobs (Bottom)
  KNOB_REPEATS = 'KNOB_REPEATS',
  KNOB_TIME = 'KNOB_TIME',
  KNOB_VOICING = 'KNOB_VOICING',
  KNOB_RANGE = 'KNOB_RANGE',
  KNOB_GROOVE = 'KNOB_GROOVE',
  KNOB_TIMING = 'KNOB_TIMING',
  KNOB_HARMONY = 'KNOB_HARMONY',
  KNOB_CHANNEL = 'KNOB_CHANNEL',
  KNOB_RANDOM = 'KNOB_RANDOM',

  // Pads (1-16) - Left Side Grid
  PAD_1 = 'PAD_1', PAD_2 = 'PAD_2', PAD_3 = 'PAD_3', PAD_4 = 'PAD_4',
  PAD_5 = 'PAD_5', PAD_6 = 'PAD_6', PAD_7 = 'PAD_7', PAD_8 = 'PAD_8',
  PAD_9 = 'PAD_9', PAD_10 = 'PAD_10', PAD_11 = 'PAD_11', PAD_12 = 'PAD_12',
  PAD_13 = 'PAD_13', PAD_14 = 'PAD_14', PAD_15 = 'PAD_15', PAD_16 = 'PAD_16',

  // Control Buttons - Right Side Grid
  BTN_PLAY = 'BTN_PLAY',
  BTN_PATTERN = 'BTN_PATTERN',
  BTN_CLEAR = 'BTN_CLEAR',
  BTN_CTRL = 'BTN_CTRL',
  
  BTN_BANK = 'BTN_BANK',
  BTN_GLOBAL = 'BTN_GLOBAL',
  BTN_TEMP = 'BTN_TEMP',
  BTN_MUTE = 'BTN_MUTE',

  // Rear Panel
  MIDI_DIN = 'MIDI_DIN',
  MIDI_USB = 'MIDI_USB',
  CV_GATE = 'CV_GATE',
}

export interface ControlInfo {
  id: ControlId;
  label: string;
  description: string;
  secondaryFunction?: string;
  bankPatternFunction?: string;
  trackEditFunction?: string;
  cycleFunction?: string;
  globalFunction?: string;
  color: string;
  shortLabel?: string;
}
