
export enum AppMode {
  OVERVIEW = 'OVERVIEW',
  FUNC = 'FUNC',         // Secondary functions (orange text)
  GRID_REC = 'GRID_REC', // Step sequencing
  MUTE = 'MUTE',         // Mute mode
  CHROMATIC = 'CHROMATIC', // Keyboard mode
  GLOBAL = 'GLOBAL',     // System/MIDI settings
}

export enum ControlId {
  // Encoders
  KNOB_MAIN = 'KNOB_MAIN',
  KNOB_LEVEL = 'KNOB_LEVEL',
  KNOB_A = 'KNOB_A',
  KNOB_B = 'KNOB_B',
  KNOB_C = 'KNOB_C',
  KNOB_D = 'KNOB_D',
  KNOB_E = 'KNOB_E',
  KNOB_F = 'KNOB_F',
  KNOB_G = 'KNOB_G',
  KNOB_H = 'KNOB_H',

  // Page Buttons
  BTN_TRIG = 'BTN_TRIG',
  BTN_SRC = 'BTN_SRC',
  BTN_FLTR = 'BTN_FLTR',
  BTN_AMP = 'BTN_AMP',
  BTN_FX = 'BTN_FX',
  BTN_MOD = 'BTN_MOD',

  // Function / Utility / Modes
  BTN_FUNC = 'BTN_FUNC',
  BTN_TRK = 'BTN_TRK',     // Mute Mode
  BTN_PTN = 'BTN_PTN',     // Bank
  BTN_BANK = 'BTN_BANK',   // (Reserved)
  BTN_SONG = 'BTN_SONG',   // Song Edit
  BTN_KB = 'BTN_KB',       // KB Setup
  BTN_SETTINGS = 'BTN_SETTINGS', 

  // Secondary Row
  BTN_PERFORM = 'BTN_PERFORM',
  BTN_SAVE_PROJ = 'BTN_SAVE_PROJ',
  BTN_SAMPLES = 'BTN_SAMPLES',
  BTN_TAP = 'BTN_TAP',

  // Editing
  BTN_COPY = 'BTN_COPY',
  BTN_CLEAR = 'BTN_CLEAR',
  BTN_PASTE = 'BTN_PASTE',

  // Navigation / Action
  BTN_YES = 'BTN_YES',
  BTN_NO = 'BTN_NO',
  BTN_PAGE = 'BTN_PAGE',
  BTN_UP = 'BTN_UP',       
  BTN_DOWN = 'BTN_DOWN',   // Trig Mode
  BTN_LEFT = 'BTN_LEFT',   // MicroTime -
  BTN_RIGHT = 'BTN_RIGHT', // MicroTime +

  // Transport (Reserved if needed later)
  BTN_PLAY = 'BTN_PLAY',
  BTN_STOP = 'BTN_STOP',
  BTN_REC = 'BTN_REC',

  // Trigs
  TRIG_1 = 'TRIG_1', TRIG_2 = 'TRIG_2', TRIG_3 = 'TRIG_3', TRIG_4 = 'TRIG_4',
  TRIG_5 = 'TRIG_5', TRIG_6 = 'TRIG_6', TRIG_7 = 'TRIG_7', TRIG_8 = 'TRIG_8',
  TRIG_9 = 'TRIG_9', TRIG_10 = 'TRIG_10', TRIG_11 = 'TRIG_11', TRIG_12 = 'TRIG_12',
  TRIG_13 = 'TRIG_13', TRIG_14 = 'TRIG_14', TRIG_15 = 'TRIG_15', TRIG_16 = 'TRIG_16',

  // Ports
  PORTS_AUDIO = 'PORTS_AUDIO',
  PORTS_MIDI = 'PORTS_MIDI',
}

export interface ControlInfo {
  id: ControlId;
  label: string;
  description: string;
  funcDescription?: string; 
  muteDescription?: string;
  gridDescription?: string;
  globalDescription?: string; 
  color: string;
}
