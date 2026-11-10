import React, { useState, useMemo } from 'react';
import { ChromaGuide } from './features/chroma/ChromaGuide';
import { MiniChromaIcon } from './features/chroma/components/MiniChromaIcon';
import { T1Guide } from './features/t1/T1Guide';
import { MiniT1Icon } from './features/t1/components/MiniT1Icon';
import { DigitaktGuide } from './features/digitakt/DigitaktGuide';
import { MiniDigitaktIcon } from './features/digitakt/components/MiniDigitaktIcon';
import { SyntaktGuide } from './features/syntakt/SyntaktGuide';
import { MiniSyntaktIcon } from './features/syntakt/components/MiniSyntaktIcon';
import { ApolloGuide } from './features/apollo/ApolloGuide';
import { MiniApolloIcon } from './features/apollo/components/MiniApolloIcon';
import { ScarlettGuide } from './features/scarlett18i20/ScarlettGuide';
import { MiniScarlettIcon } from './features/scarlett18i20/components/MiniScarlettIcon';
import { S1Guide } from './features/s1/S1Guide';
import { MiniS1Icon } from './features/s1/components/MiniS1Icon';
import { DeviceConfig } from './types';
import { DeviceCard } from './components/ui/DeviceCard';

const DEVICES: DeviceConfig[] = [
  {
    id: 'chroma',
    name: 'Chroma Console',
    manufacturer: 'Hologram Electronics',
    category: 'Multi-Effector',
    description:
      'Flexible 4-block studio multi-effector with dynamic module routing, real-time Gesture knob automation, Capture looping, and full MIDI CC control.',
    version: '1.04',
    accentColor: '#60A5FA',
    component: ChromaGuide,
    icon: <MiniChromaIcon />,
    workflows: [
      'Signal Chain Re-Order: Hold CHARACTER + TEXTURE to dynamically re-order the 4 effect blocks in series.',
      'Secondary Parameters: Hold CHARACTER + MOVEMENT to adjust Sensitivity, Tape Drift, and per-module output volumes.',
      'Gesture Automation: Hold DIFFUSION + TEXTURE and turn any knob to record up to 8-second looping parameter sweeps.',
      'Preset Browser: Press TAP + BYPASS together to browse and recall 80 presets across Banks A, B, C, and D.',
    ],
  },
  {
    id: 't1',
    name: 'Torso T-1',
    manufacturer: 'Torso Electronics',
    category: 'Algorithmic Sequencer',
    description:
      '16-track algorithmic sequencer powered by Euclidean rhythm generators, Turing-style bipolar randomization, multi-bar Cycles, and polyphonic voicing.',
    version: '2.0',
    accentColor: '#FF6B00',
    component: T1Guide,
    icon: <MiniT1Icon />,
    workflows: [
      'Euclidean Spacing: Hold a track pad and turn PULSES and STEPS to distribute triggers evenly; hold CTRL + PULSES to rotate offsets.',
      'Per-Parameter Random: Hold a track pad + any parameter knob and turn RANDOM to inject scale-quantized modulation into that parameter.',
      'Live TEMP Snapshot: Hold TEMP while twisting knobs or muting tracks; release TEMP to snap immediately back to the saved pattern.',
      'Multi-Bar Cycles: Hold CTRL + CYCLES and select a Cycle pad to lock chord changes or rhythmic fills to specific bars.',
    ],
  },
  {
    id: 'digitakt',
    name: 'Digitakt II',
    manufacturer: 'Elektron',
    category: 'Drum Computer & Sampler',
    description:
      '16-track stereo drum computer, sampler, and MIDI sequencer featuring 5 sample machines, 128-step parameter locks, Euclidean mode, and 3 LFOs per track.',
    version: '1.0',
    accentColor: '#01A39D',
    component: DigitaktGuide,
    icon: <MiniDigitaktIcon />,
    workflows: [
      'Machine Architecture: Double-press SRC to assign Oneshot, Werp, Stretch, Repitch, Slice/Grid, or MIDI machines per track.',
      'Parameter & Sound Locks: In Grid Rec, hold any step trigger and turn Encoders A–H for P-Locks or LEVEL/DATA for per-step Sound Locks.',
      'Control All + Reload: Press FUNC + YES to Temp-Save, hold TRK + turn encoders to morph all 16 tracks, then press FUNC + NO to reload.',
      'Dual Euclidean Generator: Press FUNC + AMP to engage the dual-pulse Euclidean sequencer on the active track.',
    ],
  },
  {
    id: 'syntakt',
    name: 'Syntakt',
    manufacturer: 'Elektron',
    category: 'Hybrid Drum & Synth',
    description:
      '12-track hybrid drum computer and synthesizer combining 8 digital synth voices, 4 analog drum/VCO tracks, and a sequenceable stereo Analog FX Block.',
    version: '1.2',
    accentColor: '#E11D48',
    component: SyntaktGuide,
    icon: <MiniSyntaktIcon />,
    workflows: [
      'Analog FX Routing: Press FUNC + FX to route any combination of tracks or external inputs through the Analog Drive & Filter block.',
      'Sequenceable Ducking: Select FX TRACK and place triggers with an inverted AMP envelope to pump the stereo bus rhythmically.',
      'Performance Modifiers: Press MOD to turn Trigs 13–16 into expressive multi-rate Retrig (ratchet) or 4-velocity performance pads.',
      'Control All Sweeps: Hold TRK and turn filter or synthesis encoders to morph parameters across all active tracks.',
    ],
  },
  {
    id: 's1',
    name: 'Roland S-1',
    manufacturer: 'Roland AIRA Compact',
    category: 'Polyphonic Synthesizer',
    description:
      '4-voice polyphonic ACB synthesizer inspired by the legendary SH-101, featuring custom waveform drawing (OSC Draw), harmonic chopping, and 64-step motion sequencing.',
    version: '1.02',
    accentColor: '#F59E0B',
    component: S1Guide,
    icon: <MiniS1Icon />,
    workflows: [
      'Custom Waveform Draw: Hold SHIFT + Pad 5 (DRAW) to draw custom stepped or sloped oscillator shapes across the 16 pads.',
      'Harmonic Comb Chop: Hold SHIFT + Pad 6 (CHOP) to slice oscillator waveforms into metallic overtones.',
      'Step Probabilities & Substeps: In Step mode, hold a step pad and press SHIFT + Pad 10 (PROB) or Pad 11 (SUBSTEP) for ratchets.',
      'JUNO Chorus & MIDI Menu: Hold SHIFT + Pad 14 for 4-mode stereo Chorus, or SHIFT + Pad 15 (MENU) for MIDI Channel & Sync config.',
    ],
  },
  {
    id: 'apollo',
    name: 'Apollo Twin X',
    manufacturer: 'Universal Audio',
    category: 'Audio Interface',
    description:
      'Desktop Thunderbolt 3 audio interface with physical Unison preamp impedance matching, realtime UAD-2 DSP processing, and integrated monitor controller.',
    version: 'Gen 2',
    accentColor: '#84CC16',
    component: ApolloGuide,
    icon: <MiniApolloIcon />,
    workflows: [
      'Unison Preamp Matching: Press PREAMP and turn the rotary encoder to control physical input impedance and gain stages of loaded Unison preamps.',
      'Monitor & Cue Toggling: Press MONITOR repeatedly to switch rotary volume control between Main Studio Monitors and Headphone Out.',
      'Push-to-Mute & Talkback: Push the main rotary encoder straight down in Monitor Mode to mute speakers, or press Button 1 for Talkback.',
    ],
  },
  {
    id: 'scarlett',
    name: 'Scarlett 18i20',
    manufacturer: 'Focusrite',
    category: 'Audio Interface',
    description:
      '18-in / 20-out 4th Gen rackmount USB-C audio interface featuring 69dB remote preamps, Multi-Channel Auto Gain, Clip Safe DSP guard, and two-stage Air Mode.',
    version: '4th Gen',
    accentColor: '#EF4444',
    component: ScarlettGuide,
    icon: <MiniScarlettIcon />,
    workflows: [
      'Multi-Channel Auto Gain: Hold AUTO and select channels 1–8, then perform for 10 seconds to calibrate gain across all inputs automatically.',
      'Clip Safe Protection: Enable SAFE to monitor preamp headroom 96,000 times/sec and automatically step down gain before clipping.',
      'Two-Stage Air Mode: Press AIR once (Amber) for analog ISA Presence, or twice (Red-Orange) to add console Harmonic Drive.',
    ],
  },
];

export default function App() {
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);

  const selectedDevice = useMemo(
    () => DEVICES.find((d) => d.id === selectedDeviceId) || null,
    [selectedDeviceId]
  );

  const getIconWidthClass = (id: string) => {
    switch (id) {
      case 'chroma':
        return 'w-28 md:w-32';
      case 't1':
        return 'w-56 md:w-60';
      case 'scarlett':
        return 'w-full max-w-[90%]';
      case 's1':
        return 'w-48 md:w-56';
      default:
        return 'w-44 md:w-48';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f1115] text-gray-100 font-sans selection:bg-blue-500/30">
      <main
        className={`flex-1 w-full mx-auto ${
          selectedDevice ? 'p-0' : 'max-w-7xl px-4 py-6 sm:px-6 md:p-8 lg:p-10'
        }`}
      >
        {selectedDevice ? (
          <div className="w-full">
            <selectedDevice.component
              onBack={() => setSelectedDeviceId(null)}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {DEVICES.map((device) => (
              <DeviceCard
                key={device.id}
                device={device}
                onSelect={(id) => setSelectedDeviceId(id)}
                getIconWidthClass={getIconWidthClass}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
