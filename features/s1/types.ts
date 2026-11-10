export enum AppMode {
  OVERVIEW = 'OVERVIEW',
  SHIFT = 'SHIFT',
  MENU = 'MENU',
}

export enum ControlId {
  KNOB_VOL = 'KNOB_VOL',
  KNOB_TEMPO = 'KNOB_TEMPO',

  KNOB_OSC_WAVE = 'KNOB_OSC_WAVE',
  KNOB_OSC_COLOR = 'KNOB_OSC_COLOR',
  KNOB_OSC_CHOP = 'KNOB_OSC_CHOP',
  KNOB_NOISE = 'KNOB_NOISE',

  KNOB_FLT_CUTOFF = 'KNOB_FLT_CUTOFF',
  KNOB_FLT_RES = 'KNOB_FLT_RES',
  KNOB_FLT_ENV = 'KNOB_FLT_ENV',

  KNOB_LFO_RATE = 'KNOB_LFO_RATE',
  KNOB_LFO_PITCH = 'KNOB_LFO_PITCH',
  KNOB_LFO_FILTER = 'KNOB_LFO_FILTER',

  KNOB_ENV_A = 'KNOB_ENV_A',
  KNOB_ENV_D = 'KNOB_ENV_D',
  KNOB_ENV_S = 'KNOB_ENV_S',
  KNOB_ENV_R = 'KNOB_ENV_R',

  KNOB_FX_DELAY = 'KNOB_FX_DELAY',
  KNOB_FX_REVERB = 'KNOB_FX_REVERB',

  PAD_1 = 'PAD_1',
  PAD_2 = 'PAD_2',
  PAD_3 = 'PAD_3',
  PAD_4 = 'PAD_4',
  PAD_5 = 'PAD_5',
  PAD_6 = 'PAD_6',
  PAD_7 = 'PAD_7',
  PAD_8 = 'PAD_8',
  PAD_9 = 'PAD_9',
  PAD_10 = 'PAD_10',
  PAD_11 = 'PAD_11',
  PAD_12 = 'PAD_12',
  PAD_13 = 'PAD_13',
  PAD_14 = 'PAD_14',
  PAD_15 = 'PAD_15',
  PAD_16 = 'PAD_16',

  BTN_SHIFT = 'BTN_SHIFT',
  DISPLAY = 'DISPLAY',
}

export interface ControlInfo {
  id: ControlId;
  label: string;
  midiCc?: string;
  description: string;
  shiftFunction?: string;
  menuDetail?: string;
  color: string;
}
