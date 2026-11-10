import React, { useState, useRef, useEffect, useMemo } from 'react';
import { S1Faceplate } from './components/S1Faceplate';
import { CircuitLabelEngine } from '../../components/ui/CircuitBoardPrimitives';
import { DeviceInfoCard, MobileControlDrawer } from '../../components/ui/DeviceInfoCard';
import { GuideHeader, GuideModeOption } from '../../components/ui/GuideHeader';
import { PretextZoomStage } from '../../components/ui/PretextZoomStage';
import { PretextAccordion } from '../../components/ui/PretextAccordion';
import { ControlId, AppMode } from './types';
import { CONTROLS, S1_MANUAL_SECTIONS } from './data';
import { S1MidiWidget } from './widgets/S1MidiWidget';
import { GuideProps } from '../../types';
import { BookOpen, Keyboard } from 'lucide-react';

const SCALE_FACTOR = 2.2;

const RAW_COORDINATES: Record<ControlId, { x: number; y: number }> = {
  [ControlId.DISPLAY]: { x: 50.5, y: 58.5 },
  [ControlId.BTN_SHIFT]: { x: 31, y: 140 },

  [ControlId.KNOB_VOL]: { x: 334, y: 13 },
  [ControlId.KNOB_TEMPO]: { x: 51, y: 91 },

  // LFO
  [ControlId.KNOB_LFO_RATE]: { x: 112, y: 52 },
  [ControlId.KNOB_OSC_WAVE]: { x: 112, y: 83 },

  // OSCILLATOR
  [ControlId.KNOB_OSC_CHOP]: { x: 148, y: 52 },
  [ControlId.KNOB_LFO_PITCH]: { x: 148, y: 83 },
  [ControlId.KNOB_OSC_COLOR]: { x: 184, y: 52 },
  [ControlId.KNOB_NOISE]: { x: 220, y: 83 },
  [ControlId.KNOB_LFO_FILTER]: { x: 262, y: 83 },

  // FILTER
  [ControlId.KNOB_FLT_CUTOFF]: { x: 262, y: 52 },
  [ControlId.KNOB_FLT_RES]: { x: 298, y: 52 },
  [ControlId.KNOB_FLT_ENV]: { x: 298, y: 83 },

  // ENV
  [ControlId.KNOB_ENV_A]: { x: 184, y: 114 },
  [ControlId.KNOB_ENV_D]: { x: 220, y: 114 },
  [ControlId.KNOB_ENV_S]: { x: 262, y: 114 },
  [ControlId.KNOB_ENV_R]: { x: 298, y: 114 },

  // FX
  [ControlId.KNOB_FX_DELAY]: { x: 334, y: 52 },
  [ControlId.KNOB_FX_REVERB]: { x: 334, y: 83 },

  // Pads
  [ControlId.PAD_1]: { x: 26.5, y: 168 },
  [ControlId.PAD_2]: { x: 47.0, y: 168 },
  [ControlId.PAD_3]: { x: 67.5, y: 168 },
  [ControlId.PAD_4]: { x: 88.0, y: 168 },
  [ControlId.PAD_5]: { x: 108.5, y: 168 },
  [ControlId.PAD_6]: { x: 129.0, y: 168 },
  [ControlId.PAD_7]: { x: 149.5, y: 168 },
  [ControlId.PAD_8]: { x: 170.0, y: 168 },
  [ControlId.PAD_9]: { x: 190.5, y: 168 },
  [ControlId.PAD_10]: { x: 211.0, y: 168 },
  [ControlId.PAD_11]: { x: 231.5, y: 168 },
  [ControlId.PAD_12]: { x: 252.0, y: 168 },
  [ControlId.PAD_13]: { x: 272.5, y: 168 },
  [ControlId.PAD_14]: { x: 293.0, y: 168 },
  [ControlId.PAD_15]: { x: 313.5, y: 168 },
  [ControlId.PAD_16]: { x: 334.0, y: 168 },
};

const COORDINATES = Object.entries(RAW_COORDINATES).reduce(
  (acc, [key, val]) => {
    acc[key as ControlId] = {
      x: val.x * SCALE_FACTOR,
      y: val.y * SCALE_FACTOR,
    };
    return acc;
  },
  {} as Record<ControlId, { x: number; y: number }>
);

const CANVAS_WIDTH = 361 * SCALE_FACTOR; // ~794px

export const S1Guide: React.FC<GuideProps> = ({ onBack }) => {
  const [mode, setMode] = useState<AppMode>(AppMode.OVERVIEW);
  const [activeControl, setActiveControl] = useState<ControlId | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleControlClick = (id: string) => {
    const ctrlId = id as ControlId;
    setActiveControl(ctrlId);

    if (ctrlId === ControlId.BTN_SHIFT) {
      setMode(mode === AppMode.SHIFT ? AppMode.OVERVIEW : AppMode.SHIFT);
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
        instruction: 'Click any oscillator, filter, LFO, envelope knob, or step pad to inspect its primary synth function and MIDI CC.',
        sub: 'Primary SH-101 Synth Panel',
      },
      {
        id: AppMode.SHIFT,
        label: 'SHIFT + (Secondary)',
        icon: <Keyboard size={13} />,
        activeColor: 'bg-amber-600 text-white',
        instruction: 'Hold [SHIFT] while turning knobs or tapping Pads 1–16 to access OSC Draw, Chop, Chorus, and System Menu.',
        sub: 'Gold Sub-Labels & Menu Shortcuts',
      },
    ],
    []
  );

  const info = activeControl ? CONTROLS[activeControl] : null;
  const activeModeConf = modesList.find((m) => m.id === mode) || modesList[0];

  const getFunctionalText = (id: ControlId) => {
    const c = CONTROLS[id];
    if (!c) return '';
    if (mode === AppMode.SHIFT && c.shiftFunction) {
      return c.shiftFunction;
    }
    return c.description;
  };

  const showMidiWidget =
    activeControl === ControlId.DISPLAY ||
    (activeControl === ControlId.PAD_15 && mode === AppMode.SHIFT);

  return (
    <div className="flex flex-col items-center w-full min-h-screen pb-20 bg-[#0f1115]">
      <GuideHeader
        deviceName="Roland S-1 Tweak Synth"
        manufacturer="Roland AIRA Compact"
        version="1.02"
        modes={modesList}
        currentMode={mode}
        onModeChange={setMode}
        activeControlLabel={info?.label ?? null}
        onClearSelection={clearSelection}
        onBack={onBack}
      />

      <PretextZoomStage targetWidth={CANVAS_WIDTH} targetHeight={475}>
        <div className="relative w-full h-[475px]" ref={containerRef}>
          <CircuitLabelEngine
            activeId={activeControl}
            origin={activeControl ? COORDINATES[activeControl] : null}
            color={info ? info.color : '#F59E0B'}
            onDismiss={clearSelection}
            offsetY={-60}
            canvasWidth={CANVAS_WIDTH}
            canvasHeight={475}
          >
            {activeControl && info && (
              <DeviceInfoCard
                label={info.label}
                modeLabel={activeModeConf.label}
                midiCc={info.midiCc}
                description={getFunctionalText(activeControl)}
                secondaryText={
                  mode === AppMode.OVERVIEW ? info.shiftFunction : undefined
                }
                color={info.color}
                onDismiss={clearSelection}
                extraContent={showMidiWidget ? <S1MidiWidget /> : null}
              />
            )}
          </CircuitLabelEngine>

          <div className="relative z-10 w-full">
            <S1Faceplate
              onInteract={handleControlClick}
              activeId={activeControl}
              mode={mode}
            />
          </div>
        </div>
      </PretextZoomStage>

      <div className="w-full max-w-4xl mx-auto px-6 pb-16 mt-6">
        <PretextAccordion
          manualTitle="Roland S-1 Reference Manual & MIDI Implementation"
          sections={S1_MANUAL_SECTIONS}
          accentColor="#F59E0B"
        />
      </div>

      {activeControl && info && (
        <MobileControlDrawer
          isOpen={true}
          label={info.label}
          modeLabel={activeModeConf.label}
          midiCc={info.midiCc}
          description={getFunctionalText(activeControl)}
          secondaryText={
            mode === AppMode.OVERVIEW ? info.shiftFunction : undefined
          }
          color={info.color}
          onDismiss={clearSelection}
          extraContent={showMidiWidget ? <S1MidiWidget /> : null}
        />
      )}
    </div>
  );
};
