export enum AppMode {
  OVERVIEW = 'OVERVIEW',
  SECONDARY = 'SECONDARY',
  GESTURE = 'GESTURE',
  FX_SETUP = 'FX_SETUP',
  COPY_SAVE = 'COPY_SAVE',
  GLOBAL_SETTINGS = 'GLOBAL_SETTINGS',
}

export enum ControlType {
  KNOB = 'KNOB',
  BUTTON = 'BUTTON',
  FOOTSWITCH = 'FOOTSWITCH',
  PORT = 'PORT',
}

export enum ControlId {
  TILT = 'TILT',
  RATE = 'RATE',
  TIME = 'TIME',
  MIX = 'MIX',
  AMT_CHAR = 'AMT_CHAR',
  AMT_MOVE = 'AMT_MOVE',
  AMT_DIFF = 'AMT_DIFF',
  AMT_TEXT = 'AMT_TEXT',
  BTN_A = 'BTN_A',
  BTN_B = 'BTN_B',
  BTN_C = 'BTN_C',
  BTN_D = 'BTN_D',
  FS_TAP = 'FS_TAP',
  FS_BYPASS = 'FS_BYPASS',
  EXP_PORT = 'EXP_PORT',
  MIDI_PORTS = 'MIDI_PORTS',
}

export interface ControlInfo {
  id: ControlId;
  type: ControlType;
  label: string;
  subLabel?: string;
  midiCc?: string;
  description: string;
  secondaryFunction?: string;
  gestureFunction?: string;
  fxSetupFunction?: string;
  copySaveFunction?: string;
  globalFunction?: string;
  color: string;
}
