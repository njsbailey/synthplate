export enum AppMode {
  OVERVIEW = 'OVERVIEW',
  PREAMP = 'PREAMP',
  MONITOR = 'MONITOR',
}

export enum ControlId {
  INPUT_JACK_1 = 'INPUT_JACK_1',
  INPUT_JACK_2 = 'INPUT_JACK_2',

  BTN_SEL_1 = 'BTN_SEL_1',
  BTN_SEL_2 = 'BTN_SEL_2',
  BTN_SEL_3 = 'BTN_SEL_3',
  BTN_SEL_4 = 'BTN_SEL_4',
  BTN_SEL_5 = 'BTN_SEL_5',
  BTN_SEL_6 = 'BTN_SEL_6',
  BTN_SEL_7 = 'BTN_SEL_7',
  BTN_SEL_8 = 'BTN_SEL_8',

  KNOB_INPUT = 'KNOB_INPUT',
  BTN_LINK = 'BTN_LINK',
  BTN_48V = 'BTN_48V',
  BTN_INST = 'BTN_INST',
  BTN_AUTO = 'BTN_AUTO',
  BTN_SAFE = 'BTN_SAFE',
  BTN_AIR = 'BTN_AIR',

  BTN_ALT = 'BTN_ALT',
  BTN_DIM = 'BTN_DIM',
  BTN_MUTE = 'BTN_MUTE',
  BTN_TALK = 'BTN_TALK',
  KNOB_OUTPUT = 'KNOB_OUTPUT',

  KNOB_HP_1 = 'KNOB_HP_1',
  KNOB_HP_2 = 'KNOB_HP_2',

  SWITCH_POWER = 'SWITCH_POWER',

  METER_DISPLAY = 'METER_DISPLAY',
}

export interface ControlInfo {
  id: ControlId;
  label: string;
  description: string;
  secondaryFunction?: string;
  color: string;
}
