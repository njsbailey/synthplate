import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ScarlettFaceplate } from './components/ScarlettFaceplate';
import { CircuitLabelEngine } from '../../components/ui/CircuitBoardPrimitives';
import { DeviceInfoCard, MobileControlDrawer } from '../../components/ui/DeviceInfoCard';
import { GuideHeader, GuideModeOption } from '../../components/ui/GuideHeader';
import { PretextAccordion } from '../../components/ui/PretextAccordion';
import { PretextZoomStage } from '../../components/ui/PretextZoomStage';
import { ControlId, AppMode } from './types';
import { CONTROLS, SCARLETT_MANUAL_SECTIONS } from './data';
import { GuideProps } from '../../types';
import { BookOpen, Mic2, Speaker } from 'lucide-react';

const COORDINATES: Record<ControlId, { x: number; y: number }> = {
  [ControlId.INPUT_JACK_1]: { x: 90, y: 75 },
  [ControlId.INPUT_JACK_2]: { x: 170, y: 75 },

  [ControlId.BTN_SEL_1]: { x: 250, y: 55 },
  [ControlId.BTN_SEL_2]: { x: 285, y: 55 },
  [ControlId.BTN_SEL_3]: { x: 320, y: 55 },
  [ControlId.BTN_SEL_4]: { x: 355, y: 55 },
  [ControlId.BTN_SEL_5]: { x: 250, y: 95 },
  [ControlId.BTN_SEL_6]: { x: 285, y: 95 },
  [ControlId.BTN_SEL_7]: { x: 320, y: 95 },
  [ControlId.BTN_SEL_8]: { x: 355, y: 95 },

  [ControlId.KNOB_INPUT]: { x: 445, y: 75 },

  [ControlId.BTN_LINK]: { x: 530, y: 55 },
  [ControlId.BTN_48V]: { x: 565, y: 55 },
  [ControlId.BTN_INST]: { x: 600, y: 55 },
  [ControlId.BTN_AUTO]: { x: 530, y: 95 },
  [ControlId.BTN_SAFE]: { x: 565, y: 95 },
  [ControlId.BTN_AIR]: { x: 600, y: 95 },

  [ControlId.METER_DISPLAY]: { x: 800, y: 75 },

  [ControlId.BTN_ALT]: { x: 1030, y: 55 },
  [ControlId.BTN_DIM]: { x: 1065, y: 55 },
  [ControlId.BTN_MUTE]: { x: 1030, y: 95 },
  [ControlId.BTN_TALK]: { x: 1065, y: 95 },

  [ControlId.KNOB_OUTPUT]: { x: 1150, y: 75 },

  [ControlId.KNOB_HP_1]: { x: 1320, y: 65 },
  [ControlId.KNOB_HP_2]: { x: 1380, y: 65 },

  [ControlId.SWITCH_POWER]: { x: 1450, y: 75 },
};

export const ScarlettGuide: React.FC<GuideProps> = ({ onBack }) => {
  const [mode, setMode] = useState<AppMode>(AppMode.OVERVIEW);
  const [activeControl, setActiveControl] = useState<ControlId | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleControlClick = (id: string) => {
    setActiveControl(id as ControlId);
  };

  const clearSelection = () => setActiveControl(null);

  const modesList = useMemo<GuideModeOption<AppMode>[]>(
    () => [
      {
        id: AppMode.OVERVIEW,
        label: 'Rack Overview',
        icon: <BookOpen size={13} />,
        activeColor: 'bg-gray-700 text-white',
        instruction: 'Click any channel selector (1–8), preamp button, meter display, or monitor control on the 1U rack panel.',
        sub: '18-In / 20-Out 4th Gen Rack',
      },
      {
        id: AppMode.PREAMP,
        label: 'Preamp & Auto Gain',
        icon: <Mic2 size={13} />,
        activeColor: 'bg-red-600 text-white',
        instruction: 'Select a channel (1–8), then engage [AUTO] for 10s calibration, [SAFE] for Clip Safe, or [AIR] for Presence/Drive.',
        sub: '69dB Digital-Controlled Preamps',
      },
      {
        id: AppMode.MONITOR,
        label: 'Monitor & Cue Mix',
        icon: <Speaker size={13} />,
        activeColor: 'bg-emerald-600 text-white',
        instruction: 'Use [ALT] to switch speaker pairs, [TALK] for built-in Talkback, and Headphone 1/2 for independent cue mixes.',
        sub: 'Speaker Switching & Talkback',
      },
    ],
    []
  );

  const info = activeControl ? CONTROLS[activeControl] : null;
  const activeModeConf = modesList.find((m) => m.id === mode) || modesList[0];

  return (
    <div className="flex flex-col items-center w-full min-h-screen pb-20 bg-[#0f1115]">
      <GuideHeader
        deviceName="Scarlett 18i20"
        manufacturer="Focusrite"
        version="4th Gen"
        modes={modesList}
        currentMode={mode}
        onModeChange={setMode}
        activeControlLabel={info?.label ?? null}
        onClearSelection={clearSelection}
        onBack={onBack}
      />

      <PretextZoomStage targetWidth={1600} targetHeight={420}>
        <div className="relative w-full h-[420px]" ref={containerRef}>
          <CircuitLabelEngine
            activeId={activeControl}
            origin={activeControl ? COORDINATES[activeControl] : null}
            color={info ? info.color : '#EF4444'}
            onDismiss={clearSelection}
            offsetY={135}
            canvasWidth={1600}
            canvasHeight={420}
          >
            {activeControl && info && (
              <DeviceInfoCard
                label={info.label}
                modeLabel={activeModeConf.label}
                description={info.description}
                secondaryText={info.secondaryFunction}
                color={info.color}
                onDismiss={clearSelection}
              />
            )}
          </CircuitLabelEngine>

          <div className="relative z-10 w-full pt-8">
            <ScarlettFaceplate
              onInteract={handleControlClick}
              activeId={activeControl}
              mode={mode}
            />
          </div>
        </div>
      </PretextZoomStage>

      <div className="w-full max-w-4xl mx-auto px-6 mt-8 pb-12">
        <PretextAccordion
          manualTitle="Focusrite Scarlett 18i20 (4th Gen) Reference Manual"
          sections={SCARLETT_MANUAL_SECTIONS}
          accentColor="#EF4444"
        />
      </div>

      {activeControl && info && (
        <MobileControlDrawer
          isOpen={true}
          label={info.label}
          modeLabel={activeModeConf.label}
          description={info.description}
          secondaryText={info.secondaryFunction}
          color={info.color}
          onDismiss={clearSelection}
        />
      )}
    </div>
  );
};
