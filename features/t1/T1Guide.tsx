import React, { useState, useRef, useEffect, useMemo } from 'react';
import { T1Faceplate } from './components/T1Faceplate';
import { CircuitLabelEngine } from '../../components/ui/CircuitBoardPrimitives';
import { DeviceInfoCard, MobileControlDrawer } from '../../components/ui/DeviceInfoCard';
import { GuideHeader, GuideModeOption } from '../../components/ui/GuideHeader';
import { PretextAccordion } from '../../components/ui/PretextAccordion';
import { PretextZoomStage } from '../../components/ui/PretextZoomStage';
import { ControlId, AppMode } from './types';
import { CONTROLS, T1_MANUAL_SECTIONS } from './data';
import { GuideProps } from '../../types';
import {
  BookOpen,
  Settings,
  Layers,
  Grid3X3,
  RotateCcw,
  Keyboard,
} from 'lucide-react';

const startX = 34;
const btnStartX = 438;
const padSpacing = 52;
const knobSpacing = 70;

const COORDINATES: Record<ControlId, { x: number; y: number }> = {
  // Row 1 Knobs (y=38)
  [ControlId.KNOB_STEPS]: { x: startX + knobSpacing * 0, y: 38 },
  [ControlId.KNOB_PULSES]: { x: startX + knobSpacing * 1, y: 38 },
  [ControlId.KNOB_CYCLES]: { x: startX + knobSpacing * 2, y: 38 },
  [ControlId.KNOB_DIVISION]: { x: startX + knobSpacing * 3, y: 38 },
  [ControlId.KNOB_VELOCITY]: { x: startX + knobSpacing * 4, y: 38 },
  [ControlId.KNOB_SUSTAIN]: { x: startX + knobSpacing * 5, y: 38 },
  [ControlId.KNOB_PITCH]: { x: startX + knobSpacing * 6, y: 38 },
  [ControlId.KNOB_LENGTH]: { x: startX + knobSpacing * 7, y: 38 },
  [ControlId.KNOB_TEMPO]: { x: startX + knobSpacing * 8, y: 38 },

  // Row 2 Knobs (y=100)
  [ControlId.KNOB_REPEATS]: { x: startX + knobSpacing * 0, y: 100 },
  [ControlId.KNOB_TIME]: { x: startX + knobSpacing * 1, y: 100 },
  [ControlId.KNOB_VOICING]: { x: startX + knobSpacing * 2, y: 100 },
  [ControlId.KNOB_RANGE]: { x: startX + knobSpacing * 3, y: 100 },
  [ControlId.KNOB_GROOVE]: { x: startX + knobSpacing * 4, y: 100 },
  [ControlId.KNOB_TIMING]: { x: startX + knobSpacing * 5, y: 100 },
  [ControlId.KNOB_HARMONY]: { x: startX + knobSpacing * 6, y: 100 },
  [ControlId.KNOB_CHANNEL]: { x: startX + knobSpacing * 7, y: 100 },
  [ControlId.KNOB_RANDOM]: { x: startX + knobSpacing * 8, y: 100 },

  // Pads Row 1 (y=175)
  [ControlId.PAD_1]: { x: startX + padSpacing * 0, y: 175 },
  [ControlId.PAD_2]: { x: startX + padSpacing * 1, y: 175 },
  [ControlId.PAD_3]: { x: startX + padSpacing * 2, y: 175 },
  [ControlId.PAD_4]: { x: startX + padSpacing * 3, y: 175 },
  [ControlId.PAD_5]: { x: startX + padSpacing * 4, y: 175 },
  [ControlId.PAD_6]: { x: startX + padSpacing * 5, y: 175 },
  [ControlId.PAD_7]: { x: startX + padSpacing * 6, y: 175 },
  [ControlId.PAD_8]: { x: startX + padSpacing * 7, y: 175 },

  // Pads Row 2 (y=225)
  [ControlId.PAD_9]: { x: startX + padSpacing * 0, y: 225 },
  [ControlId.PAD_10]: { x: startX + padSpacing * 1, y: 225 },
  [ControlId.PAD_11]: { x: startX + padSpacing * 2, y: 225 },
  [ControlId.PAD_12]: { x: startX + padSpacing * 3, y: 225 },
  [ControlId.PAD_13]: { x: startX + padSpacing * 4, y: 225 },
  [ControlId.PAD_14]: { x: startX + padSpacing * 5, y: 225 },
  [ControlId.PAD_15]: { x: startX + padSpacing * 6, y: 225 },
  [ControlId.PAD_16]: { x: startX + padSpacing * 7, y: 225 },

  // Buttons Row 1 (y=175)
  [ControlId.BTN_PLAY]: { x: btnStartX + padSpacing * 0, y: 175 },
  [ControlId.BTN_MUTE]: { x: btnStartX + padSpacing * 2, y: 175 },
  [ControlId.BTN_TEMP]: { x: btnStartX + padSpacing * 3, y: 175 },

  // Buttons Row 2 (y=225)
  [ControlId.BTN_BANK]: { x: btnStartX + padSpacing * 0, y: 225 },
  [ControlId.BTN_PATTERN]: { x: btnStartX + padSpacing * 1, y: 225 },
  [ControlId.BTN_CTRL]: { x: btnStartX + padSpacing * 2, y: 225 },
  [ControlId.BTN_CLEAR]: { x: btnStartX + padSpacing * 3, y: 225 },

  // Virtual / Hidden
  [ControlId.BTN_GLOBAL]: { x: 340, y: 130 },
  [ControlId.MIDI_DIN]: { x: 340, y: 20 },
  [ControlId.MIDI_USB]: { x: 400, y: 20 },
  [ControlId.CV_GATE]: { x: 260, y: 20 },
};

export const T1Guide: React.FC<GuideProps> = ({ onBack }) => {
  const [mode, setMode] = useState<AppMode>(AppMode.OVERVIEW);
  const [activeControl, setActiveControl] = useState<ControlId | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleControlClick = (id: string) => {
    const ctrlId = id as ControlId;
    setActiveControl(ctrlId);
    if (ctrlId === ControlId.BTN_CTRL) {
      setMode(mode === AppMode.SECONDARY ? AppMode.OVERVIEW : AppMode.SECONDARY);
    }
  };

  const clearSelection = () => setActiveControl(null);

  const modesList = useMemo<GuideModeOption<AppMode>[]>(
    () => [
      {
        id: AppMode.OVERVIEW,
        label: 'Overview',
        icon: <BookOpen size={13} />,
        activeColor: 'bg-gray-700 text-white',
        instruction: 'Hold a Track Pad (1–16) and rotate any endless encoder to shape Euclidean patterns.',
        sub: 'Primary Euclidean Operation',
      },
      {
        id: AppMode.SECONDARY,
        label: 'CTRL + (Secondary)',
        icon: <Keyboard size={13} />,
        activeColor: 'bg-orange-600 text-white',
        instruction: 'Hold [CTRL] while turning encoders or pressing buttons to access secondary parameters.',
        sub: 'Rotate, Probability, Scale, Copy/Save',
      },
      {
        id: AppMode.BANK_PATTERN,
        label: 'Bank / Pattern',
        icon: <Layers size={13} />,
        activeColor: 'bg-blue-600 text-white',
        instruction: 'Hold [BANK] or [PATTERN] and tap Pads 1–16 to load, queue, or chain patterns.',
        sub: '16 Banks × 16 Patterns',
      },
      {
        id: AppMode.TRACK_EDIT,
        label: 'Step Edit',
        icon: <Grid3X3 size={13} />,
        activeColor: 'bg-cyan-600 text-white',
        instruction: 'Double-tap a Track Pad to latch Step View; hold any Step Pad to parameter-lock Pitch or Velocity.',
        sub: 'Per-Step Parameter Locks',
      },
      {
        id: AppMode.CYCLE,
        label: 'Cycles',
        icon: <RotateCcw size={13} />,
        activeColor: 'bg-emerald-600 text-white',
        instruction: 'Hold [CTRL] + [CYCLES] and select a Cycle Pad to lock chord transpositions or fills per bar.',
        sub: 'Multi-Bar Generative Progressions',
      },
      {
        id: AppMode.GLOBAL,
        label: 'Global / I/O',
        icon: <Settings size={13} />,
        activeColor: 'bg-purple-600 text-white',
        instruction: 'Hold [CTRL] + [CHANNEL] to route tracks between USB-C, TRS MIDI, CV/Gate, and Wi-Fi Link.',
        sub: 'MIDI Channels & Clock Routing',
      },
    ],
    []
  );

  const info = activeControl ? CONTROLS[activeControl] : null;
  const activeModeConf = modesList.find((m) => m.id === mode) || modesList[0];

  const getFunctionalText = (id: ControlId) => {
    const c = CONTROLS[id];
    if (!c) return '';
    switch (mode) {
      case AppMode.SECONDARY:
        return c.secondaryFunction || c.description;
      case AppMode.BANK_PATTERN:
        return c.bankPatternFunction || c.secondaryFunction || c.description;
      case AppMode.TRACK_EDIT:
        return c.trackEditFunction || c.description;
      case AppMode.CYCLE:
        return c.cycleFunction || c.description;
      case AppMode.GLOBAL:
        return c.globalFunction || c.secondaryFunction || c.description;
      default:
        return c.description;
    }
  };

  return (
    <div className="flex flex-col items-center w-full min-h-screen pb-20 bg-[#0f1115]">
      <GuideHeader
        deviceName="Torso T-1"
        manufacturer="Torso Electronics"
        version="2.0"
        modes={modesList}
        currentMode={mode}
        onModeChange={setMode}
        activeControlLabel={info?.label ?? null}
        onClearSelection={clearSelection}
        onBack={onBack}
      />

      <PretextZoomStage targetWidth={680} targetHeight={340}>
        <div className="relative w-full h-[340px]" ref={containerRef}>
          <CircuitLabelEngine
            activeId={activeControl}
            origin={activeControl ? COORDINATES[activeControl] : null}
            color={info ? info.color : '#FF6B00'}
            onDismiss={clearSelection}
            offsetY={-50}
            canvasWidth={680}
            canvasHeight={340}
          >
            {activeControl && info && (
              <DeviceInfoCard
                label={info.label}
                subLabel={info.shortLabel}
                modeLabel={activeModeConf.label}
                description={getFunctionalText(activeControl)}
                secondaryText={
                  mode === AppMode.OVERVIEW ? info.secondaryFunction : undefined
                }
                color={info.color}
                onDismiss={clearSelection}
              />
            )}
          </CircuitLabelEngine>

          <div className="relative z-10 w-full pt-4">
            <T1Faceplate
              onInteract={handleControlClick}
              activeId={activeControl}
              mode={mode}
            />
          </div>
        </div>
      </PretextZoomStage>

      <div className="w-full max-w-4xl mx-auto px-6 mt-10 pb-12">
        <PretextAccordion
          manualTitle="Torso T-1 Algorithmic Sequencer Reference Manual"
          sections={T1_MANUAL_SECTIONS}
          accentColor="#F97316"
        />
      </div>

      {activeControl && info && (
        <MobileControlDrawer
          isOpen={true}
          label={info.label}
          subLabel={info.shortLabel}
          modeLabel={activeModeConf.label}
          description={getFunctionalText(activeControl)}
          secondaryText={
            mode === AppMode.OVERVIEW ? info.secondaryFunction : undefined
          }
          color={info.color}
          onDismiss={clearSelection}
        />
      )}
    </div>
  );
};
