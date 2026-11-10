
export enum AppMode {
  OVERVIEW = 'OVERVIEW',
  PREAMP = 'PREAMP',
  MONITOR = 'MONITOR',
}

export enum ControlId {
  KNOB_MAIN = 'KNOB_MAIN',
  BTN_PREAMP = 'BTN_PREAMP',
  BTN_MONITOR = 'BTN_MONITOR',
  
  // Bottom Row
  BTN_1 = 'BTN_1', // INPUT / TALK
  BTN_2 = 'BTN_2', // HPF / DIM
  BTN_3 = 'BTN_3', // 48V / ALT
  BTN_4 = 'BTN_4', // PAD / FCN
  BTN_5 = 'BTN_5', // POLARITY / MONO
  BTN_6 = 'BTN_6', // LINK / MUTE

  // Meters
  METER_LEFT = 'METER_LEFT',
  METER_RIGHT = 'METER_RIGHT',
  
  // Ports (Virtual/Rear)
  PORTS_IO = 'PORTS_IO',
}

export interface ControlInfo {
  id: ControlId;
  label: string;
  description: string;
  preampFunction?: string;
  monitorFunction?: string;
  color: string;
}
