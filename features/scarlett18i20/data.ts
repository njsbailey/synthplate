import { ControlId, ControlInfo } from './types';

const SC_RED = '#ef4444';
const SC_WHITE = '#f3f4f6';
const SC_GREEN = '#46ff68';
const SC_ORANGE = '#f59e0b';

export const CONTROLS: Record<ControlId, ControlInfo> = {
  [ControlId.INPUT_JACK_1]: {
    id: ControlId.INPUT_JACK_1,
    label: 'FRONT COMBO INPUT 1 (MIC / LINE / HI-Z)',
    color: SC_WHITE,
    description:
      'Front-panel Neutrik Combo XLR/TRS jack for Channel 1. Plugging into the front jack automatically overrides the corresponding rear Input 1 jack.',
    secondaryFunction:
      'Press [INST] to switch the 1/4" TRS center jack between balanced Line Level and High-Z electric guitar/bass instrument impedance.',
  },
  [ControlId.INPUT_JACK_2]: {
    id: ControlId.INPUT_JACK_2,
    label: 'FRONT COMBO INPUT 2 (MIC / LINE / HI-Z)',
    color: SC_WHITE,
    description:
      'Front-panel Neutrik Combo XLR/TRS jack for Channel 2. Overrides rear Input 2 when a cable is inserted.',
    secondaryFunction:
      'Link with Channel 1 via [LINK] for stereo keyboard, synth, or modeler recording.',
  },

  [ControlId.BTN_SEL_1]: {
    id: ControlId.BTN_SEL_1,
    label: 'SELECT CHANNEL 1',
    color: SC_RED,
    description:
      'Assigns the shared Input Gain encoder and preamp function buttons (48V, Inst, Auto, Safe, Air) to Analog Preamp 1.',
    secondaryFunction: 'Hold [SELECT 1] for 1 second to trigger Multi-Channel Auto Gain.',
  },
  [ControlId.BTN_SEL_2]: {
    id: ControlId.BTN_SEL_2,
    label: 'SELECT CHANNEL 2',
    color: SC_RED,
    description: 'Selects Analog Preamp 2 for gain and feature control.',
  },
  [ControlId.BTN_SEL_3]: {
    id: ControlId.BTN_SEL_3,
    label: 'SELECT CHANNEL 3',
    color: SC_RED,
    description: 'Selects rear-panel Analog Preamp 3 (69dB ultra-low-noise 4th Gen preamp).',
  },
  [ControlId.BTN_SEL_4]: {
    id: ControlId.BTN_SEL_4,
    label: 'SELECT CHANNEL 4',
    color: SC_RED,
    description: 'Selects rear-panel Analog Preamp 4.',
  },
  [ControlId.BTN_SEL_5]: {
    id: ControlId.BTN_SEL_5,
    label: 'SELECT CHANNEL 5',
    color: SC_RED,
    description: 'Selects rear-panel Analog Preamp 5.',
  },
  [ControlId.BTN_SEL_6]: {
    id: ControlId.BTN_SEL_6,
    label: 'SELECT CHANNEL 6',
    color: SC_RED,
    description: 'Selects rear-panel Analog Preamp 6.',
  },
  [ControlId.BTN_SEL_7]: {
    id: ControlId.BTN_SEL_7,
    label: 'SELECT CHANNEL 7',
    color: SC_RED,
    description: 'Selects rear-panel Analog Preamp 7.',
  },
  [ControlId.BTN_SEL_8]: {
    id: ControlId.BTN_SEL_8,
    label: 'SELECT CHANNEL 8',
    color: SC_RED,
    description: 'Selects rear-panel Analog Preamp 8.',
  },

  [ControlId.KNOB_INPUT]: {
    id: ControlId.KNOB_INPUT,
    label: 'INPUT GAIN ENCODER (69dB RANGE)',
    color: SC_GREEN,
    description:
      'Stepped digital-controlled analog gain encoder with dynamic Halo metering for whichever channel (1–8) is currently selected.',
    secondaryFunction:
      'Remote Control: Because gain is digitally stepped, preamp levels can be adjusted and recalled 100% from Focusrite Control 2 desktop/iOS apps.',
  },

  [ControlId.BTN_LINK]: {
    id: ControlId.BTN_LINK,
    label: 'STEREO LINK (ODD/EVEN PAIRS)',
    color: SC_WHITE,
    description:
      'Links the currently selected channel with its adjacent odd/even partner (1–2, 3–4, 5–6, 7–8) for matched stereo gain, Air, and Safe control.',
  },
  [ControlId.BTN_48V]: {
    id: ControlId.BTN_48V,
    label: '48V PHANTOM POWER',
    color: SC_RED,
    description:
      'Toggles individual per-channel +48V phantom power on the selected XLR input for condenser microphones.',
  },
  [ControlId.BTN_INST]: {
    id: ControlId.BTN_INST,
    label: 'INST (HI-Z IMPEDANCE)',
    color: SC_WHITE,
    description:
      'Switches Channels 1 or 2 between Line Level and high-impedance Instrument mode for direct electric guitar or bass pickups.',
  },
  [ControlId.BTN_AUTO]: {
    id: ControlId.BTN_AUTO,
    label: 'AUTO GAIN CALIBRATION',
    color: SC_GREEN,
    description:
      'Press [AUTO] and play or sing at your loudest performance level for 10 seconds. The 18i20 measures peak energy and automatically dials in the optimal preamp gain with safe headroom.',
    secondaryFunction:
      'MULTI-CHANNEL AUTO GAIN: Hold [AUTO] + press multiple Channel Select buttons (1–8) to calibrate an entire drum kit or live band simultaneously!',
  },
  [ControlId.BTN_SAFE]: {
    id: ControlId.BTN_SAFE,
    label: 'CLIP SAFE WATCHDOG',
    color: SC_GREEN,
    description:
      'Monitors the selected preamp input up to 96,000 times per second! If a sudden transient threatens to clip the A/D converter, Clip Safe automatically steps down analog preamp gain seamlessly.',
  },
  [ControlId.BTN_AIR]: {
    id: ControlId.BTN_AIR,
    label: 'DUAL AIR MODE (PRESENCE & HARMONIC DRIVE)',
    color: SC_ORANGE,
    description:
      'Press once (Amber LED) for AIR PRESENCE, an analog high-mid boost modeled on the Focusrite ISA console transformer. Press a second time (Red/Orange LED) to add HARMONIC DRIVE saturation.',
  },

  [ControlId.BTN_ALT]: {
    id: ControlId.BTN_ALT,
    label: 'ALT SPEAKER SWITCHING',
    color: SC_WHITE,
    description:
      'Switches the main monitor output path between Primary Monitors (Outputs 1–2) and Alternate Reference Monitors (Outputs 3–4).',
  },
  [ControlId.BTN_DIM]: {
    id: ControlId.BTN_DIM,
    label: 'MONITOR DIM (-18dB)',
    color: SC_WHITE,
    description:
      'Attenuates the active studio monitor outputs by 18dB for quick studio conversation without losing your reference volume position.',
  },
  [ControlId.BTN_MUTE]: {
    id: ControlId.BTN_MUTE,
    label: 'MONITOR MUTE',
    color: SC_RED,
    description: 'Immediately mutes the main and alternate speaker outputs.',
  },
  [ControlId.BTN_TALK]: {
    id: ControlId.BTN_TALK,
    label: 'BUILT-IN TALKBACK MIC',
    color: SC_WHITE,
    description:
      'Activates the front-panel talkback microphone, routing your voice into designated Headphone/Cue mixes in Focusrite Control 2 while dimming the control room speakers.',
  },

  [ControlId.KNOB_OUTPUT]: {
    id: ControlId.KNOB_OUTPUT,
    label: 'MAIN MONITOR VOLUME',
    color: SC_WHITE,
    description:
      'Digital-controlled analog attenuator for the main speaker outputs (and Alt speakers when [ALT] is engaged).',
  },

  [ControlId.KNOB_HP_1]: {
    id: ControlId.KNOB_HP_1,
    label: 'HEADPHONE OUTPUT 1',
    color: SC_WHITE,
    description:
      'Independent high-current headphone amplifier 1 with dedicated stereo volume control (assignable to Custom Mix A in Focusrite Control 2).',
  },
  [ControlId.KNOB_HP_2]: {
    id: ControlId.KNOB_HP_2,
    label: 'HEADPHONE OUTPUT 2',
    color: SC_WHITE,
    description:
      'Independent high-current headphone amplifier 2 with dedicated stereo volume control (assignable to Custom Mix B in Focusrite Control 2).',
  },

  [ControlId.SWITCH_POWER]: {
    id: ControlId.SWITCH_POWER,
    label: 'MAIN POWER SWITCH',
    color: SC_WHITE,
    description: 'Powers the 1U rackmount chassis (internal universal AC power supply).',
  },

  [ControlId.METER_DISPLAY]: {
    id: ControlId.METER_DISPLAY,
    label: '8-CHANNEL TFT / LED BAR METERING',
    color: SC_GREEN,
    description:
      'High-resolution multi-segment input/output meters for all 8 analog preamps and stereo main bus, plus sample rate, optical sync, and USB status.',
  },
};

export const SCARLETT_MANUAL_SECTIONS = [
  {
    title: 'Multi-Channel Auto Gain & Clip Safe DSP Guard',
    content:
      'The 4th Gen Scarlett 18i20 replaces traditional manual analog pots with digitally controlled 69dB preamps. Select any channel (1–8) and press [AUTO]—or hold [AUTO] and select multiple channels—then play for 10 seconds to automatically calibrate gain across an entire drum kit or synth rig. Engage [SAFE] (Clip Safe) to check input levels 96,000 times per second, automatically stepping down preamp gain before a loud transient can clip.',
  },
  {
    title: 'Two-Stage Air Mode: Analog Presence vs. Harmonic Drive',
    content:
      'Pressing [AIR] cycles through two distinct sonic flavors per preamp: Stage 1 (Amber LED) engages an all-analog high-frequency presence lift modeled on the classic Focusrite ISA 110 console transformer, ideal for acoustic guitars, vocals, and hi-hats. Pressing [AIR] a second time (Red-Orange LED) adds DSP Harmonic Drive, introducing rich mid-range console saturation for synths, bass, and drums.',
  },
  {
    title: '26×24 I/O Expansion (Dual ADAT Optical, S/PDIF, MIDI & Word Clock)',
    content:
      'Beyond the 8 analog mic/line preamps and 10 balanced 1/4" TRS line outputs, the 18i20 features Dual Optical ADAT I/O ports supporting up to 16 additional digital inputs and outputs at 44.1/48kHz (or 8 channels SMUX at 88.2/96kHz), coaxial S/PDIF I/O, 5-Pin DIN MIDI In/Out, and a BNC Word Clock output for locking external converters and sequencers.',
  },
];
