import { ControlId, ControlInfo } from './types';

export const DT_COLORS = {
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
    color: DT_COLORS.white,
    description:
      'Controls master analog stereo output and headphone output volume.',
  },
  [ControlId.KNOB_LEVEL]: {
    id: ControlId.KNOB_LEVEL,
    label: 'LEVEL / DATA',
    color: DT_COLORS.white,
    description:
      'Adjusts the overall volume level of the active track (1–16) or scrolls lists in menus. Press + turn for larger jumps.',
    funcDescription:
      'PRESET POOL (FUNC + LEVEL): Opens the Preset/Sound browser to load a saved sound into the active track.',
    gridDescription:
      'Hold any active step trigger and turn LEVEL/DATA to lock a Sound Lock (different preset per step) from the Pool.',
  },
  [ControlId.KNOB_A]: {
    id: ControlId.KNOB_A,
    label: 'DATA ENCODER A',
    color: DT_COLORS.white,
    description:
      'Controls the top-left parameter on the OLED screen (e.g., Note Pitch in TRIG, Tune in SRC, Filter Attack in FLTR).',
    funcDescription:
      'SNAP VALUE (FUNC + TURN): Snaps parameter to musical intervals, semitones, or whole numbers.',
    gridDescription:
      'PARAMETER LOCK: Hold any step trigger (1–16) and turn Encoder A to lock parameter automation to that step.',
    globalDescription: 'MIDI CONFIG: Navigates MIDI configuration sub-menus.',
  },
  [ControlId.KNOB_B]: {
    id: ControlId.KNOB_B,
    label: 'DATA ENCODER B',
    color: DT_COLORS.white,
    description:
      'Controls the second top-row parameter on the OLED screen (e.g., Velocity in TRIG, Play Mode in SRC, Filter Decay in FLTR).',
    funcDescription: 'SNAP VALUE (FUNC + TURN): Jumps between key parameter landmarks.',
    gridDescription: 'PARAMETER LOCK: Hold a step trigger and turn Encoder B to lock value.',
    globalDescription: 'MIDI CHANNELS: Assigns MIDI channels for Tracks 1–4.',
  },
  [ControlId.KNOB_C]: {
    id: ControlId.KNOB_C,
    label: 'DATA ENCODER C',
    color: DT_COLORS.white,
    description:
      'Controls the third top-row parameter on the OLED screen (e.g., Note Length in TRIG, Bit Reduction in SRC, Filter Sustain in FLTR).',
    funcDescription: 'SNAP VALUE (FUNC + TURN): Snaps parameter to musical divisions.',
    gridDescription: 'PARAMETER LOCK: Hold a step trigger and turn Encoder C to lock value.',
    globalDescription: 'MIDI CHANNELS: Assigns MIDI channels for Tracks 5–8.',
  },
  [ControlId.KNOB_D]: {
    id: ControlId.KNOB_D,
    label: 'DATA ENCODER D',
    color: DT_COLORS.white,
    description:
      'Controls the top-right parameter on the OLED screen (e.g., Trig Probability in TRIG, Sample Slot in SRC, Filter Release in FLTR).',
    funcDescription: 'SAMPLE BROWSE: Press + turn in SRC page to quickly audition samples.',
    gridDescription:
      'TRIG CONDITION LOCK: Hold a step trigger and turn Encoder D (in TRIG page) to lock probability or A:B conditional logic (e.g., 1:4, FILL).',
    globalDescription: 'MIDI CHANNELS: Assigns MIDI channels for Tracks 9–12.',
  },
  [ControlId.KNOB_E]: {
    id: ControlId.KNOB_E,
    label: 'DATA ENCODER E',
    color: DT_COLORS.white,
    description:
      'Controls the bottom-left parameter on the OLED screen (e.g., Sample Start in SRC, Filter Cutoff Frequency in FLTR).',
    funcDescription: 'CONTROL ALL (TRK + TURN): Hold [TRK] and turn Encoder E to sweep Filter Cutoff across all 16 tracks simultaneously!',
    gridDescription: 'PARAMETER LOCK: Hold a step trigger and turn Encoder E to lock Filter Cutoff or Sample Start per step.',
    globalDescription: 'MIDI PORT CONFIG: Selects Output Port routing (MIDI DIN, USB, or MIDI+USB).',
  },
  [ControlId.KNOB_F]: {
    id: ControlId.KNOB_F,
    label: 'DATA ENCODER F',
    color: DT_COLORS.white,
    description:
      'Controls the second bottom-row parameter on the OLED screen (e.g., Sample Length in SRC, Filter Resonance in FLTR).',
    funcDescription: 'SNAP VALUE (FUNC + TURN): Snaps parameter to quantized steps.',
    gridDescription: 'PARAMETER LOCK: Hold a step trigger and turn Encoder F to lock Resonance or Slice index per step.',
    globalDescription: 'MIDI PORT CONFIG: Selects Input Port source (MIDI DIN, USB, or MIDI+USB).',
  },
  [ControlId.KNOB_G]: {
    id: ControlId.KNOB_G,
    label: 'DATA ENCODER G',
    color: DT_COLORS.white,
    description:
      'Controls the third bottom-row parameter on the OLED screen (e.g., Sample Loop Point in SRC, Filter Type/Morph in FLTR).',
    funcDescription: 'SNAP VALUE (FUNC + TURN): Snaps parameter to key detents.',
    gridDescription: 'PARAMETER LOCK: Hold a step trigger and turn Encoder G to lock value.',
    globalDescription: 'MIDI SYNC: Toggles Clock Send and Clock Receive.',
  },
  [ControlId.KNOB_H]: {
    id: ControlId.KNOB_H,
    label: 'DATA ENCODER H',
    color: DT_COLORS.white,
    description:
      'Controls the bottom-right parameter on the OLED screen (e.g., Sample Level in SRC, Filter Envelope Depth in FLTR).',
    funcDescription: 'SNAP VALUE (FUNC + TURN): Snaps bipolar depth to 0 or +/-64.',
    gridDescription: 'PARAMETER LOCK: Hold a step trigger and turn Encoder H to lock Filter Env Depth per step.',
    globalDescription: 'MIDI SYNC: Toggles Transport and Program Change Send/Receive.',
  },

  // --- TOP PAGE BUTTONS ---
  [ControlId.BTN_TRIG]: {
    id: ControlId.BTN_TRIG,
    label: 'TRIG PAGE',
    color: DT_COLORS.orange,
    description:
      'Selects the TRIG parameter page (Root Note, Velocity, Gate Length, Trig Condition/Probability, Retrig).',
    funcDescription:
      'QUANTIZE (FUNC + TRIG): Opens the Quantize menu to set track or global note quantization percentage.',
  },
  [ControlId.BTN_SRC]: {
    id: ControlId.BTN_SRC,
    label: 'SRC PAGE (MACHINE)',
    color: DT_COLORS.orange,
    description:
      'Selects the SOURCE page. Double-press to open the Machine list (Oneshot, Werp, Stretch, Repitch, Slice/Grid, or MIDI).',
    funcDescription:
      'MACHINE ASSIGN (FUNC + SRC): Directly opens the Machine selector for the current track.',
  },
  [ControlId.BTN_FLTR]: {
    id: ControlId.BTN_FLTR,
    label: 'FLTR PAGE',
    color: DT_COLORS.orange,
    description:
      'Selects the FILTER page (Multi-Mode, Lowpass 4, Equalizer, Comb-, Comb+, Legacy LP/HP, plus Base-Width filter on Page 2).',
    funcDescription:
      'AUDIO ROUTING (FUNC + FLTR): Opens Track Audio Routing and delay/reverb send configuration.',
  },
  [ControlId.BTN_AMP]: {
    id: ControlId.BTN_AMP,
    label: 'AMP PAGE',
    color: DT_COLORS.orange,
    description:
      'Selects the AMPLIFIER page (Attack, Hold, Decay, Overdrive, Pan, Volume, and Chorus/Delay/Reverb sends).',
    funcDescription:
      'EUCLIDEAN SEQUENCER (FUNC + AMP): Activates the built-in dual-generator Euclidean sequence mode for the active track.',
  },
  [ControlId.BTN_FX]: {
    id: ControlId.BTN_FX,
    label: 'FX PAGE',
    color: DT_COLORS.orange,
    description:
      'Selects Track FX (Bit Rate Reduction, Sample Rate Reduction, Overdrive) and Master Chorus, Delay, Reverb, and Compressor pages.',
    funcDescription:
      'MASTER FX MIXER (FUNC + FX): Accesses global Chorus, Delay, Reverb, and Master Compressor parameters.',
  },
  [ControlId.BTN_MOD]: {
    id: ControlId.BTN_MOD,
    label: 'MOD PAGE (3× LFO)',
    color: DT_COLORS.orange,
    description:
      'Selects the MODULATION page. Digitakt II provides 3 independent assignable LFOs per track! Press repeatedly to switch LFO 1, 2, and 3.',
    funcDescription:
      'INTERNAL MIXER (FUNC + MOD): Opens the 16-track internal level/pan mixer and External Input mixer.',
  },

  // --- FUNCTION ROW ---
  [ControlId.BTN_FUNC]: {
    id: ControlId.BTN_FUNC,
    label: 'FUNC (MODIFIER)',
    color: DT_COLORS.orange,
    description:
      'Primary Elektron modifier key. Hold [FUNC] to access all secondary functions printed in orange/gold below buttons.',
    funcDescription: 'Release or click again to return to primary Overview.',
  },
  [ControlId.BTN_PERFORM]: {
    id: ControlId.BTN_PERFORM,
    label: 'PERFORM KIT',
    color: DT_COLORS.white,
    description:
      'Engages Perform Kit mode! Any parameter tweaks or Control-All sweeps made while Perform Kit is active are non-destructive and revert when exited.',
    funcDescription:
      'KIT MENU (FUNC + PERFORM): Save, load, or reload the current 16-track Kit.',
  },
  [ControlId.BTN_SAVE_PROJ]: {
    id: ControlId.BTN_SAVE_PROJ,
    label: 'PROJECT / SAVE',
    color: DT_COLORS.white,
    description: 'Opens Project Manager or saves the current project state.',
    funcDescription:
      'TEMP SAVE / RELOAD: Hold [FUNC] + [YES] to Temp-Save pattern state; press [FUNC] + [NO] to instantly Reload after a live buildup!',
  },
  [ControlId.BTN_SAMPLES]: {
    id: ControlId.BTN_SAMPLES,
    label: 'SAMPLING / SAMPLES',
    color: DT_COLORS.white,
    description:
      'Opens the Direct Sampler / Resampler to record external audio inputs or internal main bus output.',
    funcDescription:
      'SAMPLE MANAGER (FUNC + SAMPLES): Browse the 16GB +Drive sample library and assign samples to project slots.',
  },
  [ControlId.BTN_TAP]: {
    id: ControlId.BTN_TAP,
    label: 'TEMPO / TAP',
    color: DT_COLORS.white,
    description:
      'Opens the Tempo & Swing menu (30–300 BPM). Hold [FUNC] and tap 4+ times for live Tap Tempo.',
    funcDescription:
      'METRONOME (FUNC + TEMPO): Toggles the onboard click track and pre-roll count-in.',
  },

  // --- UTILITY ---
  [ControlId.BTN_COPY]: {
    id: ControlId.BTN_COPY,
    label: 'COPY (REC)',
    color: DT_COLORS.red,
    description:
      'Toggles Grid Recording Mode (solid red = step programming; flashing red = live real-time recording).',
    funcDescription:
      'COPY (FUNC + REC): Copies the currently selected Track, Pattern, Page, or held Step Trigger (including all parameter locks).',
  },
  [ControlId.BTN_CLEAR]: {
    id: ControlId.BTN_CLEAR,
    label: 'CLEAR (PLAY)',
    color: DT_COLORS.green,
    description: 'Starts or pauses the sequencer transport.',
    funcDescription:
      'CLEAR (FUNC + PLAY): Clears the active Pattern, Track, Page, or held Step parameter locks.',
  },
  [ControlId.BTN_PASTE]: {
    id: ControlId.BTN_PASTE,
    label: 'PASTE (STOP)',
    color: DT_COLORS.white,
    description: 'Stops the sequencer transport. Double-press to cut all reverb/delay tails.',
    funcDescription:
      'PASTE (FUNC + STOP): Pastes the copied Track, Pattern, Page, or Step Trigger.',
  },
  [ControlId.BTN_KB]: {
    id: ControlId.BTN_KB,
    label: 'KEYBOARD / SCALE',
    color: DT_COLORS.white,
    description:
      'Toggles Chromatic / Scale Keyboard mode across the 16 trig keys for playing melodies or slices.',
    funcDescription:
      'KB SETUP (FUNC + KB): Selects musical scale (Over 30 scales), root note, and octave fold.',
  },

  // --- MODES ---
  [ControlId.BTN_TRK]: {
    id: ControlId.BTN_TRK,
    label: 'TRK / MUTE / CTRL-ALL',
    color: DT_COLORS.white,
    description:
      'Hold [TRK] + press Trig 1–16 to select active track. Hold [TRK] + turn any encoder for CONTROL ALL across all 16 tracks!',
    funcDescription:
      'MUTE MODE (FUNC + TRK): Enters Global Mute Mode (green trigs). Press [FUNC] + double-tap [TRK] for Pattern Mute Mode (purple trigs).',
    muteDescription: 'Tap Trigs 1–16 to mute or unmute tracks. Hold [FUNC] while tapping trigs to queue multiple mutes simultaneously.',
  },
  [ControlId.BTN_PTN]: {
    id: ControlId.BTN_PTN,
    label: 'PTN / BANK',
    color: DT_COLORS.white,
    description:
      'Hold [PTN] + press Trig 1–16 to select Pattern 1–16 in the current Bank.',
    funcDescription:
      'BANK SELECT (FUNC + PTN): Press [FUNC] + [PTN] then Trig 1–8 to select Banks A–H (128 total patterns per project).',
  },
  [ControlId.BTN_SONG]: {
    id: ControlId.BTN_SONG,
    label: 'SONG MODE',
    color: DT_COLORS.white,
    description:
      'Toggles Song Mode to play back arranged multi-pattern structures with custom row lengths and mutes.',
    funcDescription: 'SONG EDIT (FUNC + SONG): Opens the full Song Mode playlist editor.',
  },
  [ControlId.BTN_SETTINGS]: {
    id: ControlId.BTN_SETTINGS,
    label: 'SETTINGS / GLOBAL',
    color: DT_COLORS.white,
    description:
      'Opens the global System, MIDI Config, Audio Routing, and Overbridge settings menu.',
    globalDescription: 'Interactive MIDI Configuration Hub (see MIDI Guide below).',
  },

  // --- NAV ---
  [ControlId.BTN_YES]: {
    id: ControlId.BTN_YES,
    label: 'YES / TEMP SAVE',
    color: DT_COLORS.white,
    description: 'Confirms menu selections, auditions highlighted samples, or enters sub-menus.',
    funcDescription:
      'TEMP SAVE (FUNC + YES): Saves the current pattern to temporary RAM so you can mangle parameters and reload instantly with [FUNC] + [NO]!',
  },
  [ControlId.BTN_NO]: {
    id: ControlId.BTN_NO,
    label: 'NO / RELOAD',
    color: DT_COLORS.white,
    description: 'Exits current menu or cancels a dialog.',
    funcDescription:
      'INSTANT RELOAD (FUNC + NO): Immediately reloads the pattern from the last Temp-Save state—essential for Elektron live performance transitions!',
  },
  [ControlId.BTN_PAGE]: {
    id: ControlId.BTN_PAGE,
    label: 'PAGE / SCALE / FILL',
    color: DT_COLORS.white,
    description:
      'Cycles through the 8 pattern pages (up to 128 steps per pattern on Digitakt II!). Hold [PAGE] during playback to activate FILL conditions.',
    funcDescription:
      'PAGE SETUP (FUNC + PAGE): Sets pattern length (up to 128 steps), per-track polymeter length, and time scale multiplier.',
  },
  [ControlId.BTN_UP]: {
    id: ControlId.BTN_UP,
    label: 'UP ARROW',
    color: DT_COLORS.white,
    description: 'Navigates up in menus or transposes keyboard octave up.',
  },
  [ControlId.BTN_DOWN]: {
    id: ControlId.BTN_DOWN,
    label: 'DOWN / TRIG MODE',
    color: DT_COLORS.white,
    description: 'Navigates down in menus or transposes keyboard octave down.',
    funcDescription:
      'TRIG MODE (FUNC + DOWN): Selects how the 16 Trig keys behave (Tracks, Chromatic, Velocity 16-Level, Slot, or Slice).',
  },
  [ControlId.BTN_LEFT]: {
    id: ControlId.BTN_LEFT,
    label: 'LEFT / MICRO-TIMING',
    color: DT_COLORS.white,
    description:
      'Navigates left in menus. In Grid Recording, hold a Step Trig and press Left/Right to nudge Micro-Timing off-grid!',
    funcDescription: 'ROTATE PATTERN LEFT: Shifts all triggers on the active track one step left.',
  },
  [ControlId.BTN_RIGHT]: {
    id: ControlId.BTN_RIGHT,
    label: 'RIGHT / MICRO-TIMING',
    color: DT_COLORS.white,
    description:
      'Navigates right in menus. Hold a Step Trig and press Left/Right to adjust Micro-Timing.',
    funcDescription: 'ROTATE PATTERN RIGHT: Shifts all triggers on the active track one step right.',
  },

  // --- TRIGS 1-16 ---
  [ControlId.TRIG_1]: { id: ControlId.TRIG_1, label: 'TRIG 1 / TRACK 1', color: DT_COLORS.red, description: 'Step 1 in Grid Rec · Track 1 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold [FUNC] + tap to place a yellow Lockless/Parameter-Only Trig.', muteDescription: 'Toggles Track 1 Mute.' },
  [ControlId.TRIG_2]: { id: ControlId.TRIG_2, label: 'TRIG 2 / TRACK 2', color: DT_COLORS.orange, description: 'Step 2 in Grid Rec · Track 2 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 2 Mute.' },
  [ControlId.TRIG_3]: { id: ControlId.TRIG_3, label: 'TRIG 3 / TRACK 3', color: DT_COLORS.white, description: 'Step 3 in Grid Rec · Track 3 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 3 Mute.' },
  [ControlId.TRIG_4]: { id: ControlId.TRIG_4, label: 'TRIG 4 / TRACK 4', color: DT_COLORS.red, description: 'Step 4 in Grid Rec · Track 4 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 4 Mute.' },
  [ControlId.TRIG_5]: { id: ControlId.TRIG_5, label: 'TRIG 5 / TRACK 5', color: DT_COLORS.white, description: 'Step 5 in Grid Rec · Track 5 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 5 Mute.' },
  [ControlId.TRIG_6]: { id: ControlId.TRIG_6, label: 'TRIG 6 / TRACK 6', color: DT_COLORS.white, description: 'Step 6 in Grid Rec · Track 6 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 6 Mute.' },
  [ControlId.TRIG_7]: { id: ControlId.TRIG_7, label: 'TRIG 7 / TRACK 7', color: DT_COLORS.white, description: 'Step 7 in Grid Rec · Track 7 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 7 Mute.' },
  [ControlId.TRIG_8]: { id: ControlId.TRIG_8, label: 'TRIG 8 / TRACK 8', color: DT_COLORS.white, description: 'Step 8 in Grid Rec · Track 8 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 8 Mute.' },
  [ControlId.TRIG_9]: { id: ControlId.TRIG_9, label: 'TRIG 9 / TRACK 9', color: DT_COLORS.red, description: 'Step 9 in Grid Rec · Track 9 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 9 Mute.' },
  [ControlId.TRIG_10]: { id: ControlId.TRIG_10, label: 'TRIG 10 / TRACK 10', color: DT_COLORS.white, description: 'Step 10 in Grid Rec · Track 10 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 10 Mute.' },
  [ControlId.TRIG_11]: { id: ControlId.TRIG_11, label: 'TRIG 11 / TRACK 11', color: DT_COLORS.red, description: 'Step 11 in Grid Rec · Track 11 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 11 Mute.' },
  [ControlId.TRIG_12]: { id: ControlId.TRIG_12, label: 'TRIG 12 / TRACK 12', color: DT_COLORS.orange, description: 'Step 12 in Grid Rec · Track 12 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 12 Mute.' },
  [ControlId.TRIG_13]: { id: ControlId.TRIG_13, label: 'TRIG 13 / TRACK 13', color: DT_COLORS.white, description: 'Step 13 in Grid Rec · Track 13 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 13 Mute.' },
  [ControlId.TRIG_14]: { id: ControlId.TRIG_14, label: 'TRIG 14 / TRACK 14', color: DT_COLORS.red, description: 'Step 14 in Grid Rec · Track 14 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 14 Mute.' },
  [ControlId.TRIG_15]: { id: ControlId.TRIG_15, label: 'TRIG 15 / TRACK 15', color: DT_COLORS.red, description: 'Step 15 in Grid Rec · Track 15 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 15 Mute.' },
  [ControlId.TRIG_16]: { id: ControlId.TRIG_16, label: 'TRIG 16 / TRACK 16', color: DT_COLORS.green, description: 'Step 16 in Grid Rec · Track 16 (Stereo Sample / MIDI).', gridDescription: 'Tap to place Note Trig. Hold + turn encoders to Parameter Lock.', muteDescription: 'Toggles Track 16 Mute.' },

  // --- PORTS ---
  [ControlId.PORTS_AUDIO]: {
    id: ControlId.PORTS_AUDIO,
    label: 'BALANCED AUDIO I/O',
    color: DT_COLORS.white,
    description:
      'Balanced 1/4" TRS Stereo Main Out, Stereo External Audio In (with sidechain & FX sends), and Headphone Out.',
  },
  [ControlId.PORTS_MIDI]: {
    id: ControlId.PORTS_MIDI,
    label: 'MIDI IN / OUT / THRU & USB',
    color: DT_COLORS.white,
    description:
      '5-Pin DIN MIDI In, Out, and Thru (with DIN Sync support) plus USB-C Audio/MIDI & Overbridge multi-track streaming.',
  },

  // UNUSED IN SVG
  [ControlId.BTN_REC]: { id: ControlId.BTN_REC, label: 'REC', color: DT_COLORS.red, description: 'Recording' },
  [ControlId.BTN_PLAY]: { id: ControlId.BTN_PLAY, label: 'PLAY', color: DT_COLORS.white, description: 'Play' },
  [ControlId.BTN_STOP]: { id: ControlId.BTN_STOP, label: 'STOP', color: DT_COLORS.white, description: 'Stop' },
  [ControlId.BTN_BANK]: { id: ControlId.BTN_BANK, label: 'BANK', color: DT_COLORS.white, description: 'Bank' },
};

export const DIGITAKT_MANUAL_SECTIONS = [
  {
    title: '16 Stereo/MIDI Tracks & Modular Sample Machines (SRC)',
    content:
      'Digitakt II provides 16 tracks, each freely configurable as a Stereo Audio Sample track or a 4-note polyphonic External MIDI track. Double-press [SRC] to choose from 5 sample machines: ONESHOT (classic pitch/start/loop sampler), WERP (classic time-warp step segmenter), STRETCH (smooth pitch-independent time stretching), REPITCH (automatically matches loop pitch to project BPM), and SLICE/GRID (non-destructive 4–64 slice grid with random or linear slice locks).',
  },
  {
    title: '128-Step Elektron Sequencer, Parameter Locks & Conditional Trigs',
    content:
      'Press [REC] to enter Grid Recording Mode and place steps across up to 8 pages (128 steps via FUNC + PAGE). Hold any active step trigger (1–16) and turn any of the 8 data encoders to Parameter Lock (P-Lock) exact filter cutoffs, sample slices, delay throws, or LFO speeds to that single step. In the TRIG page, turn Encoder D (COND) while holding a step to set percentage probability or A:B loop conditions (such as 2:4 or FILL).',
  },
  {
    title: 'Control All, Perform Kit Mode, and Instant Pattern Reload',
    content:
      'For explosive live transitions: First press [FUNC] + [YES] to Temp-Save your pattern, or press [PERFORM] to enter non-destructive Perform Kit mode. Hold [TRK] and turn any parameter encoder (such as Filter Cutoff, Bit Reduction, Tune, or Reverb Send) to morph all 16 tracks simultaneously ("Control All"). When ready to drop back to the original groove, press [FUNC] + [NO] to instantly reload the saved pattern state.',
  },
  {
    title: '3× Assignable LFOs per Track & Dual-Generator Euclidean Mode',
    content:
      'Press [MOD] repeatedly to access 3 independent LFOs per track, capable of modulating sample start, filter resonance, pan, or even another LFO’s speed at up to 2000× tempo (audio-rate FM). Press [FUNC] + [AMP] to engage the built-in Euclidean Sequencer, combining two pulse generators (PL1 and PL2) with boolean operators to generate intricate rhythmic patterns automatically.',
  },
];
