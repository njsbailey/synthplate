import { ControlId, ControlInfo } from './types';

export const APOLLO_COLORS = {
  gray: '#94A3B8',
  green: '#46ff68',
  orange: '#e1a22b',
  red: '#ff3d3d',
  dark: '#2a2a2a',
  white: '#dfe1e6',
};

export const CONTROLS: Record<ControlId, ControlInfo> = {
  [ControlId.KNOB_MAIN]: {
    id: ControlId.KNOB_MAIN,
    label: 'MASTER ROTARY ENCODER',
    description:
      'Dual-mode precision optical encoder surrounded by a multi-color LED halo. Adjusts Analog/Unison Preamp Gain in Preamp Mode or Monitor/Headphone Volume in Monitor Mode.',
    preampFunction:
      'PREAMP GAIN: Adjusts analog input gain (10dB to 65dB) for the selected channel (CH 1 or CH 2). When a Unison plug-in is loaded in UAD Console, rotating this knob physically switches input impedances and gain-stage behavior!',
    monitorFunction:
      'MONITOR / HP LEVEL: Controls main studio monitor volume (green LED halo) or headphone cue level (orange/amber LED halo). Press the encoder cap straight down to MUTE or UNMUTE the active output!',
    color: APOLLO_COLORS.green,
  },
  [ControlId.BTN_PREAMP]: {
    id: ControlId.BTN_PREAMP,
    label: 'PREAMP MODE SELECT',
    description:
      'Switches the top-panel rotary encoder and function buttons (1–6) into Preamp Control Mode. Press repeatedly to toggle focus between Input Channel 1 and Input Channel 2.',
    preampFunction:
      'Press to alternate between CH 1 and CH 2 preamp strips. The active channel indicator illuminates above the input meter.',
    monitorFunction:
      'Press to leave Monitor Mode and inspect or adjust Mic/Line/Hi-Z preamp stages.',
    color: APOLLO_COLORS.orange,
  },
  [ControlId.BTN_MONITOR]: {
    id: ControlId.BTN_MONITOR,
    label: 'MONITOR MODE SELECT',
    description:
      'Switches the rotary encoder and function buttons (1–6) into Monitor Control Mode. Press repeatedly to toggle rotary volume control between Main Line Monitor Outs and the Front Headphone Out.',
    preampFunction:
      'Press to switch the panel from Preamp Gain mode to Speaker/Headphone Monitor mode.',
    monitorFunction:
      'Press to alternate the main encoder between Main Monitor Out (MON lit) and Stereo Headphone Out (HP lit).',
    color: APOLLO_COLORS.green,
  },
  [ControlId.BTN_1]: {
    id: ControlId.BTN_1,
    label: 'INPUT / TALK',
    description:
      'Dual-function contextual switch: selects Input Source (MIC, LINE, or Hi-Z) in Preamp Mode, or engages the onboard Talkback Microphone in Monitor Mode.',
    preampFunction:
      'INPUT SELECT: Cycles the active channel input between rear XLR Mic preamp, rear 1/4" TRS Line input, and front-panel FET Hi-Z Instrument input.',
    monitorFunction:
      'TALKBACK: Tap to latch Talkback On; press and hold for momentary slate/talkback into headphone cues while automatically dimming control room monitors.',
    color: APOLLO_COLORS.green,
  },
  [ControlId.BTN_2]: {
    id: ControlId.BTN_2,
    label: 'LOW CUT (HPF) / DIM',
    description:
      'Dual-function contextual switch: engages the analog 75Hz High-Pass Filter in Preamp Mode, or attenuates speaker volume in Monitor Mode.',
    preampFunction:
      'LOW CUT (HPF): Engages an analog 12dB/octave 75Hz low-cut filter (or controls the Unison preamp plug-in’s modeled HPF switch).',
    monitorFunction:
      'DIM: Attenuates the main studio monitor outputs by the dB amount configured in UAD Console (default -20dB).',
    color: APOLLO_COLORS.orange,
  },
  [ControlId.BTN_3]: {
    id: ControlId.BTN_3,
    label: '+48V PHANTOM / ALT',
    description:
      'Dual-function contextual switch: toggles +48V Phantom Power in Preamp Mode, or switches to Alternate Studio Monitors in Monitor Mode.',
    preampFunction:
      '+48V PHANTOM POWER: Supplies 48V phantom power to the rear XLR microphone input for condenser microphones and active DI boxes.',
    monitorFunction:
      'ALT SPEAKERS: Routes the main monitor mix to Line Outputs 3–4 to check mixes on secondary reference speakers.',
    color: APOLLO_COLORS.red,
  },
  [ControlId.BTN_4]: {
    id: ControlId.BTN_4,
    label: 'PAD (-20dB) / FCN',
    description:
      'Dual-function contextual switch: engages the -20dB analog attenuation pad in Preamp Mode, or triggers the assignable Function switch in Monitor Mode.',
    preampFunction:
      '-20dB PAD: Attenuates hot microphone signals on the XLR input by 20dB to prevent preamp overload on drums, brass, or loud guitar cabinets.',
    monitorFunction:
      'FCN (ASSIGNABLE): User-configurable monitor switch in UAD Console (can be assigned to ALT 2 speaker pair, Dim, or Mono).',
    color: APOLLO_COLORS.orange,
  },
  [ControlId.BTN_5]: {
    id: ControlId.BTN_5,
    label: 'POLARITY (Ø) / MONO',
    description:
      'Dual-function contextual switch: inverts signal phase by 180° in Preamp Mode, or sums the stereo monitor mix to Mono in Monitor Mode.',
    preampFunction:
      'POLARITY INVERT (Ø): Flips the polarity of the selected input channel by 180° to correct phase cancellation on multi-miked sources (e.g., top/bottom snare).',
    monitorFunction:
      'MONO SUM: Sums Left and Right monitor channels to mono for checking mix phase compatibility and center translation.',
    color: APOLLO_COLORS.orange,
  },
  [ControlId.BTN_6]: {
    id: ControlId.BTN_6,
    label: 'LINK / MUTE',
    description:
      'Dual-function contextual switch: stereo-links Channels 1 & 2 in Preamp Mode, or mutes the main monitor outputs in Monitor Mode.',
    preampFunction:
      'STEREO LINK: Links Preamp Channels 1 and 2 so gain, 48V, Pad, Low-Cut, and Unison plug-in parameters track identically for stereo synthesizers or overheads.',
    monitorFunction:
      'MONITOR MUTE: Immediately mutes the active speaker outputs (same action as pressing down on the main rotary encoder in Monitor Mode).',
    color: APOLLO_COLORS.red,
  },
  [ControlId.METER_LEFT]: {
    id: ControlId.METER_LEFT,
    label: 'ANALOG INPUT METERS (CH 1 & 2)',
    description:
      'Dual 10-segment peak LED meters showing pre-converter digital dBFS input levels for Analog Inputs 1 and 2, plus INPUT/UNISON status indicators.',
    color: APOLLO_COLORS.green,
  },
  [ControlId.METER_RIGHT]: {
    id: ControlId.METER_RIGHT,
    label: 'MAIN / HP OUTPUT METERS (L & R)',
    description:
      'Dual 10-segment stereo LED meters displaying main monitor bus or headphone cue bus levels, plus Clock Source (INT/EXT) and Talkback status.',
    color: APOLLO_COLORS.green,
  },
  [ControlId.PORTS_IO]: {
    id: ControlId.PORTS_IO,
    label: 'REAR & FRONT I/O PANEL',
    description:
      'Rear: 2× Mic/Line Combo XLR/TRS inputs, Monitor L/R TRS outs, Line Outs 3–4, Optical ADAT/S/PDIF In (up to 8 extra channels), and Thunderbolt 3. Front: Unison Hi-Z Instrument In & Stereo Headphone Out.',
    color: APOLLO_COLORS.white,
  },
};

export const APOLLO_MANUAL_SECTIONS = [
  {
    title: 'Unison Preamp Technology & Physical Impedance Matching',
    content:
      'When you insert a Unison-enabled preamp or guitar pedal plug-in (such as the UA 610-B, Neve 1073, API Vision, SSL 4000E, or Manley VoxBox) into the dedicated UNISON insert slot in UAD Console, the Apollo Twin X reconfigures its physical analog input impedance and gain-staging relays to match the original hardware. Turning the physical metal knob on the Apollo faceplate then controls the modeled tube/transformer drive stages directly.',
  },
  {
    title: 'Dual-Mode Top Panel Workflow (PREAMP vs. MONITOR)',
    content:
      'The six backlit function buttons along the bottom of the faceplate change roles depending on whether [PREAMP] or [MONITOR] is selected. In PREAMP mode, buttons 1–6 control Input Source, Low-Cut HPF, +48V Phantom Power, -20dB Pad, Polarity Invert (Ø), and Stereo Link. In MONITOR mode, those same six buttons control Talkback, Dim, Alt Speakers, Function (FCN), Mono Sum, and Monitor Mute.',
  },
  {
    title: 'Zero-Latency UAD Console Cue Mixing & Optical ADAT Expansion',
    content:
      'Apollo Twin X runs UAD-2 DSP plug-ins in real time (< 2ms round-trip latency) inside the UAD Console app. Use the REC vs. MON button in Console to choose whether UAD plug-ins are printed permanently into your DAW tracks (REC) or heard only in your headphones while recording dry tracks (MON). Connect an 8-channel ADAT mic preamp to the rear Optical Toslink input to expand the Twin X to 10 simultaneous inputs.',
  },
];
