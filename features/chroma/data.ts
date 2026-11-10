import { ControlId, ControlInfo, ControlType } from './types';
import { CHROMA_COLORS } from './theme';

export const CONTROLS: Record<ControlId, ControlInfo> = {
  // --- KNOBS ROW 1 ---
  [ControlId.TILT]: {
    id: ControlId.TILT,
    type: ControlType.KNOB,
    label: 'TILT',
    subLabel: 'SENSITIVITY',
    midiCc: 'CC 16 / CC 24 (Sec)',
    color: CHROMA_COLORS.RED,
    description:
      'Controls the overall EQ tilt filter. Neutral flat response at noon; turn right to boost highs and cut lows, or turn left for warm low-pass roll-off.',
    secondaryFunction:
      'SENSITIVITY (CC 24): Calibrates envelope reactivity for Drive, Fuzz, Howl, and Swell algorithms based on your instrument pickup or synth line level.',
    gestureFunction:
      'Records real-time EQ tilt sweeps up to 8 seconds. Module LED blinks red while capturing automation.',
    fxSetupFunction: 'N/A',
    copySaveFunction: 'N/A',
    globalFunction:
      'MIDI CHANNEL (1-16): Rotate to select active MIDI receive channel. Module buttons A–D light up to indicate channel group (1–4, 5–8, 9–12, 13–16).',
  },
  [ControlId.RATE]: {
    id: ControlId.RATE,
    type: ControlType.KNOB,
    label: 'RATE',
    subLabel: 'DRIFT',
    midiCc: 'CC 17 / CC 25 (Sec)',
    color: CHROMA_COLORS.YELLOW,
    description:
      'Sets the modulation speed for Movement effects (Doubler lag, Vibrato speed, Phaser sweep rate, Tremolo LFO, or Pitch shift interval).',
    secondaryFunction:
      'DRIFT (CC 25): Introduces organic tape wow/flutter, random pitch fluctuations, and analog LFO phase instability.',
    gestureFunction:
      'Records modulation speed ramps and rhythmic LFO mutations synced to Tap Tempo or MIDI Clock.',
    fxSetupFunction: 'N/A',
    copySaveFunction: 'N/A',
    globalFunction:
      'MIDI ROUTING: Selects between USB-to-DIN Interface Mode, Interface (no clock), Hardware MIDI Thru, or Thru (no clock).',
  },
  [ControlId.TIME]: {
    id: ControlId.TIME,
    type: ControlType.KNOB,
    label: 'TIME',
    subLabel: 'DRIFT',
    midiCc: 'CC 18 / CC 26 (Sec)',
    color: CHROMA_COLORS.GREEN,
    description:
      'Sets delay time, subdivision spacing, or reverb decay size for Diffusion effects (Cascade, Reels, Space, Collage, Reverse).',
    secondaryFunction:
      'DRIFT (CC 26): Adds vintage BBD/tape pitch modulation, splice jitter, or shimmer modulation to delay repeats and reverb tails.',
    gestureFunction:
      'Records delay time pitch-bending sweeps and dub-style tape time-stretch automation.',
    fxSetupFunction: 'N/A',
    copySaveFunction: 'N/A',
    globalFunction:
      'MIDI CLOCK SOURCE: Choose between AUTO (USB priority), USB ONLY, 5-Pin DIN ONLY, or INTERNAL TAP ONLY.',
  },
  [ControlId.MIX]: {
    id: ControlId.MIX,
    type: ControlType.KNOB,
    label: 'MIX',
    subLabel: 'OUTPUT',
    midiCc: 'CC 19 / CC 27 (Sec)',
    color: CHROMA_COLORS.WHITE,
    description:
      'Master parallel wet/dry blend between the analog dry path and the multi-effect chain (100% clockwise = full wet).',
    secondaryFunction:
      'OUTPUT LEVEL (CC 27): Attenuates or boosts the master output volume (+/- 6dB) to match unity gain with bypassed signal.',
    gestureFunction: 'Records dynamic wet/dry crossfades and rhythmic effect ducking.',
    fxSetupFunction:
      'CAPTURE ROUTING: Turn fully left for PRE-FX looping (loops clean input before effects) or right for POST-FX looping.',
    copySaveFunction: 'N/A',
    globalFunction:
      'INPUT HEADROOM: Selects global analog input sensitivity between Instrument Level (Guitar/Bass) and Line Level (Synthesizers/Mixers).',
  },

  // --- KNOBS ROW 2 ---
  [ControlId.AMT_CHAR]: {
    id: ControlId.AMT_CHAR,
    type: ControlType.KNOB,
    label: 'CHARACTER AMOUNT',
    subLabel: 'VOL',
    midiCc: 'CC 20 / CC 28 (Vol)',
    color: CHROMA_COLORS.RED,
    description:
      'Controls saturation, compression, or envelope depth for the active Character voice (Drive, Sweeten, Fuzz, Howl, Swell).',
    secondaryFunction:
      'CHARACTER VOL (CC 28): Independently trims or boosts the output gain of the Character module within the chain.',
    gestureFunction: 'Records harmonic drive swells and resonant filter howls.',
    fxSetupFunction: 'N/A',
    copySaveFunction:
      'PRESET SCROLL: Rotate any Amount knob to browse through the 20 preset slots in the active Bank (A, B, C, or D).',
    globalFunction:
      'LED BRIGHTNESS: Continuously adjusts faceplate LED intensity for dark stage or bright studio environments.',
  },
  [ControlId.AMT_MOVE]: {
    id: ControlId.AMT_MOVE,
    type: ControlType.KNOB,
    label: 'MOVEMENT AMOUNT',
    subLabel: 'VOL',
    midiCc: 'CC 21 / CC 29 (Vol)',
    color: CHROMA_COLORS.YELLOW,
    description:
      'Sets modulation depth and intensity for the active Movement effect (Doubler, Vibrato, Phaser, Tremolo, Pitch).',
    secondaryFunction:
      'MOVEMENT VOL (CC 29): Adjusts the output level of the Movement block to compensate for phase or tremolo perceived volume drops.',
    gestureFunction: 'Records modulation depth automation.',
    fxSetupFunction: 'N/A',
    copySaveFunction:
      'PRESET SCROLL: Rotate to scroll through the 20 preset slots in the current Bank.',
    globalFunction:
      'BROWSER AUDITION: Toggles live audio previewing of presets while scrolling before confirming recall.',
  },
  [ControlId.AMT_DIFF]: {
    id: ControlId.AMT_DIFF,
    type: ControlType.KNOB,
    label: 'DIFFUSION AMOUNT',
    subLabel: 'VOL',
    midiCc: 'CC 22 / CC 30 (Vol)',
    color: CHROMA_COLORS.GREEN,
    description:
      'Controls delay feedback, regeneration, and reverb mix for the active Diffusion voice (Cascade, Reels, Space, Collage, Reverse).',
    secondaryFunction:
      'DIFFUSION VOL (CC 30): Trims the wet output level of the Diffusion processor relative to the dry signal.',
    gestureFunction: 'Records self-oscillating feedback swells and ambient wash throws.',
    fxSetupFunction: 'N/A',
    copySaveFunction:
      'PRESET SCROLL: Rotate to scroll through the 20 preset slots in the current Bank.',
    globalFunction:
      'BYPASS MODE: Selects Relay True Bypass, Buffered Bypass, or Buffered Bypass with Reverb/Delay Trails (default).',
  },
  [ControlId.AMT_TEXT]: {
    id: ControlId.AMT_TEXT,
    type: ControlType.KNOB,
    label: 'TEXTURE AMOUNT',
    subLabel: 'VOL',
    midiCc: 'CC 23 / CC 31 (Vol)',
    color: CHROMA_COLORS.CYAN,
    description:
      'Adjusts filter cutoff, compression ratio, tape saturation, or bit-error intensity for Texture (Filter, Squash, Cassette, Broken, Interference).',
    secondaryFunction:
      'TEXTURE VOL (CC 31): Adjusts the dedicated output level of the Texture module.',
    gestureFunction: 'Records resonant filter sweeps and lo-fi cassette dropouts.',
    fxSetupFunction:
      'FILTER VOICE: Selects the behavior of the TILT knob between DJ-style Tilt EQ, Resonant Low-Pass (LPF), or High-Pass (HPF).',
    copySaveFunction:
      'PRESET SCROLL: Rotate to scroll through the 20 preset slots in the current Bank.',
    globalFunction: 'N/A',
  },

  // --- BUTTONS ---
  [ControlId.BTN_A]: {
    id: ControlId.BTN_A,
    type: ControlType.BUTTON,
    label: 'CHARACTER MODULE',
    midiCc: 'CC 50 (Select) / CC 54 (Bypass)',
    color: CHROMA_COLORS.RED,
    description:
      'Tap to cycle through the 5 Character effects (Drive, Sweeten, Fuzz, Howl, Swell). Press and hold for 400ms to bypass the Character block.',
    secondaryFunction:
      'Hold [CHARACTER] + [MOVEMENT] simultaneously to enter or exit the Secondary Controls sub-menu.',
    gestureFunction:
      'Lights solid red when an active Gesture automation curve is playing on TILT or CHARACTER AMOUNT.',
    fxSetupFunction:
      'SIGNAL ORDER: Tap to place the Character module 1st, 2nd, 3rd, or 4th in the serial audio path.',
    copySaveFunction: 'Selects Bank A (Presets 01–20).',
    globalFunction:
      'Hold all 4 module buttons ([A]+[B]+[C]+[D]) to enter Global Settings. Hold [CHARACTER]+[TEXTURE] in Global Menu for Factory Reset.',
  },
  [ControlId.BTN_B]: {
    id: ControlId.BTN_B,
    type: ControlType.BUTTON,
    label: 'MOVEMENT MODULE',
    midiCc: 'CC 51 (Select) / CC 55 (Bypass)',
    color: CHROMA_COLORS.YELLOW,
    description:
      'Tap to cycle through the 5 Movement effects (Doubler, Vibrato, Phaser, Tremolo, Pitch). Hold to bypass the Movement block.',
    secondaryFunction:
      'Hold [CHARACTER] + [MOVEMENT] to enter or exit the Secondary Controls sub-menu.',
    gestureFunction:
      'Lights solid red when Gesture automation is active on RATE or MOVEMENT AMOUNT.',
    fxSetupFunction:
      'SIGNAL ORDER: Tap to assign Movement as 1st, 2nd, 3rd, or 4th in the effect chain.',
    copySaveFunction:
      'Selects Bank B (Presets 21–40). Hold [MOVEMENT] + [DIFFUSION] from performance view to open the Save Preset menu.',
    globalFunction: 'Hold all 4 module buttons to enter Global Settings.',
  },
  [ControlId.BTN_C]: {
    id: ControlId.BTN_C,
    type: ControlType.BUTTON,
    label: 'DIFFUSION MODULE',
    midiCc: 'CC 52 (Select) / CC 56 (Bypass)',
    color: CHROMA_COLORS.GREEN,
    description:
      'Tap to cycle through the 5 Diffusion effects (Cascade, Reels, Space, Collage, Reverse). Hold to bypass the Diffusion block.',
    secondaryFunction: 'N/A',
    gestureFunction:
      'Hold [DIFFUSION] + [TEXTURE] to enter or exit Gesture Record mode. Tap in Gesture menu to clear recorded Diffusion automation.',
    fxSetupFunction:
      'SIGNAL ORDER: Tap to assign Diffusion as 1st, 2nd, 3rd, or 4th in the effect chain.',
    copySaveFunction:
      'Selects Bank C (Presets 41–60). Hold [MOVEMENT] + [DIFFUSION] to copy and save current patch.',
    globalFunction: 'Hold all 4 module buttons to enter Global Settings.',
  },
  [ControlId.BTN_D]: {
    id: ControlId.BTN_D,
    type: ControlType.BUTTON,
    label: 'TEXTURE MODULE',
    midiCc: 'CC 53 (Select) / CC 57 (Bypass)',
    color: CHROMA_COLORS.BLUE,
    description:
      'Tap to cycle through the 5 Texture effects (Filter, Squash, Cassette, Broken, Interference). Hold to bypass the Texture block.',
    secondaryFunction: 'N/A',
    gestureFunction:
      'Hold [DIFFUSION] + [TEXTURE] to enter or exit Gesture Record mode.',
    fxSetupFunction:
      'Hold [CHARACTER] + [TEXTURE] to enter FX Setup Mode (Signal Routing & Expression Mapping).',
    copySaveFunction: 'Selects Bank D (Presets 61–80).',
    globalFunction:
      'Hold all 4 module buttons to enter Global Settings. Hold [CHARACTER] + [TEXTURE] inside Global Settings for Factory Reset.',
  },

  // --- FOOTSWITCHES ---
  [ControlId.FS_TAP]: {
    id: ControlId.FS_TAP,
    type: ControlType.FOOTSWITCH,
    label: 'TAP / CAPTURE',
    subLabel: 'CAPTURE',
    midiCc: 'CC 64 (Capture) / CC 93 (Tap)',
    color: CHROMA_COLORS.METALLIC,
    description:
      'Tap 2+ times to set global tempo for Movement and Diffusion effects. Press and hold to engage CAPTURE micro-looper / infinite sustainer (up to 30 seconds).',
    secondaryFunction: 'N/A',
    gestureFunction: 'Tap to synchronize free-running Gesture loops to the master clock.',
    fxSetupFunction: 'N/A',
    copySaveFunction:
      'Tap to advance the cursor through preset slots; press and hold to confirm and write the preset to memory.',
    globalFunction:
      'Hold [TAP] + [BYPASS] simultaneously to launch hardware knob and expression pedal calibration.',
  },
  [ControlId.FS_BYPASS]: {
    id: ControlId.FS_BYPASS,
    type: ControlType.FOOTSWITCH,
    label: 'BYPASS / PRESETS',
    subLabel: 'PRESETS',
    midiCc: 'CC 80 (Master Bypass)',
    color: CHROMA_COLORS.METALLIC,
    description:
      'Engages or bypasses the entire pedal. Press [TAP] + [BYPASS] together to enter Preset Recall Browser across Banks A–D.',
    secondaryFunction: 'Single press exits the Secondary Controls menu back to performance mode.',
    gestureFunction: 'Single press exits the Gesture menu while keeping active automation running.',
    fxSetupFunction:
      'Hold while in FX Setup to configure Dual Bypass group (split modules between primary and secondary bypass states).',
    copySaveFunction: 'Press to cancel and exit Preset Save without overwriting.',
    globalFunction: 'Press to save system settings and exit Global Menu.',
  },

  // --- PORTS ---
  [ControlId.EXP_PORT]: {
    id: ControlId.EXP_PORT,
    type: ControlType.PORT,
    label: 'EXPRESSION PORT (Rear)',
    midiCc: 'CC 11 (Expression)',
    color: CHROMA_COLORS.GRAY_DARK,
    description:
      'Accepts any standard 1/4" TRS expression pedal (10k–100k Ohm linear pot) for continuous multi-parameter morphing.',
    secondaryFunction: 'N/A',
    gestureFunction: 'N/A',
    fxSetupFunction:
      'LIVE MAPPING: In FX Setup mode, rock the expression pedal and turn any combination of knobs to set heel-to-toe morph ranges.',
    copySaveFunction: 'Expression mappings save uniquely per preset across all 80 slots.',
    globalFunction: 'Calibrate heel/toe throw limits by holding [TAP] + [BYPASS] inside Global Settings.',
  },
  [ControlId.MIDI_PORTS]: {
    id: ControlId.MIDI_PORTS,
    type: ControlType.PORT,
    label: 'MIDI I/O & USB-C (Rear)',
    midiCc: 'PC 0–79 / Full CC Map',
    color: CHROMA_COLORS.GRAY_DARK,
    description:
      'Full-size 5-Pin DIN MIDI In/Out/Thru plus USB-C class-compliant MIDI. Supports Program Change (PC 0–79), full CC automation, and MIDI Clock sync.',
    secondaryFunction: 'N/A',
    gestureFunction: 'Gesture loops automatically quantize to incoming MIDI Clock (F8) when Clock Sync is active.',
    fxSetupFunction: 'N/A',
    copySaveFunction: 'Send MIDI Program Change 0–79 to recall Banks A–D (Presets 1–80) instantaneously.',
    globalFunction:
      'STRICT CHANNEL FILTERING: Chroma Console listens exclusively to the MIDI channel set via the TILT knob in Global Settings.',
  },
};

export const CHROMA_MANUAL_SECTIONS = [
  {
    title: 'Overview & 4-Block Modular Signal Architecture',
    content:
      'Chroma Console is built around four independent multi-effect blocks arranged in series: CHARACTER (analog-style drive, sweetening, fuzz, filter howl, and envelope swell), MOVEMENT (doubler, vibrato, phaser, tremolo, and pitch shifting), DIFFUSION (cascade delay, reel tape echo, space reverb, collage, and reverse), and TEXTURE (tilt/resonant filter, squash compressor, cassette lo-fi, broken, and interference).',
  },
  {
    title: 'Dynamic Signal Routing & FX Chain Re-Ordering',
    content:
      'Hold CHARACTER + TEXTURE for two seconds to enter FX Setup Mode. The module LEDs blink sequentially to display the current routing order. Tap any of the four module buttons (A, B, C, or D) in your desired order (1st, 2nd, 3rd, 4th) to re-patch the signal chain—for example, placing Texture (Squash Compressor) first, Diffusion (Space Reverb) before Character (Fuzz) for shoegaze walls of sound, or Movement at the end of the chain. Press BYPASS to commit.',
  },
  {
    title: 'Secondary Controls Sub-Menu (Sensitivity, Drift & Module Volumes)',
    content:
      'Every physical knob controls a secondary parameter printed in gold/white below the primary label. Hold CHARACTER + MOVEMENT to lock into Secondary Controls mode. Here, TILT adjusts input envelope Sensitivity, RATE and TIME dial in organic analog Drift (wow, flutter, and pitch randomization), MIX trims master Output Volume (+/- 6dB), and the four AMOUNT knobs act as individual module output level trims.',
  },
  {
    title: 'Gesture Automation Recording & Parameter Looping',
    content:
      'Hold DIFFUSION + TEXTURE to enter Gesture Mode. Turn any combination of the 8 knobs to record real-time parameter automation up to 8 seconds long; the corresponding module LEDs blink red while recording and glow solid red when looping. Gesture loops can run free or quantize to Tap Tempo / incoming MIDI Clock. Tap a module button while in Gesture Mode to clear automation for that column.',
  },
  {
    title: 'Capture Sustainer / Micro-Looper (Pre-FX vs. Post-FX)',
    content:
      'Press and hold the TAP footswitch during performance to engage CAPTURE, which records or sustains up to 30 seconds of audio. In FX Setup Mode (CHARACTER + TEXTURE), turn the MIX knob left for PRE-FX routing (letting you tweak Character, Movement, Diffusion, and Texture live over a clean captured loop) or turn MIX right for POST-FX routing (printing current effects into the loop so you can switch presets for overdubbing).',
  },
  {
    title: 'Complete MIDI CC & Program Change (PC) Implementation',
    content:
      'Chroma Console responds to Program Changes 0–79 (mapping directly to Banks A–D, Presets 1–80). Primary knobs map to CC 16 (Tilt), CC 17 (Rate), CC 18 (Time), CC 19 (Mix), and CC 20–23 (Character, Movement, Diffusion, Texture Amount). Secondary parameters map to CC 24 (Sensitivity), CC 25 (Rate Drift), CC 26 (Time Drift), CC 27 (Output Level), and CC 28–31 (Module Volumes). Footswitch and module toggles use CC 50–53 (Module Select), CC 54–57 (Module Bypass), CC 64 (Capture), and CC 80 (Master Bypass).',
  },
];
