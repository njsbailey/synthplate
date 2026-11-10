import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ApolloFaceplate } from './components/ApolloFaceplate';
import { CircuitLabelEngine } from '../../components/ui/CircuitBoardPrimitives';
import { DeviceInfoCard, MobileControlDrawer } from '../../components/ui/DeviceInfoCard';
import { GuideHeader, GuideModeOption } from '../../components/ui/GuideHeader';
import { PretextAccordion } from '../../components/ui/PretextAccordion';
import { PretextZoomStage } from '../../components/ui/PretextZoomStage';
import { ControlId, AppMode } from './types';
import { CONTROLS, APOLLO_MANUAL_SECTIONS } from './data';
import { GuideProps } from '../../types';
import { BookOpen, Mic2, Speaker } from 'lucide-react';

const COORDINATES: Record<ControlId, { x: number; y: number }> = {
  [ControlId.KNOB_MAIN]: { x: 390, y: 290 },
  [ControlId.METER_LEFT]: { x: 190, y: 250 },
  [ControlId.METER_RIGHT]: { x: 580, y: 250 },

  [ControlId.BTN_PREAMP]: { x: 165, y: 510 },
  [ControlId.BTN_MONITOR]: { x: 635, y: 510 },

  [ControlId.BTN_1]: { x: 267.5, y: 565 },
  [ControlId.BTN_2]: { x: 322.5, y: 565 },
  [ControlId.BTN_3]: { x: 377.5, y: 565 },
  [ControlId.BTN_4]: { x: 432.5, y: 565 },
  [ControlId.BTN_5]: { x: 487.5, y: 565 },
  [ControlId.BTN_6]: { x: 542.5, y: 565 },

  [ControlId.PORTS_IO]: { x: 400, y: 40 },
};

export const ApolloGuide: React.FC<GuideProps> = ({ onBack }) => {
  const [mode, setMode] = useState<AppMode>(AppMode.PREAMP);
  const [activeControl, setActiveControl] = useState<ControlId | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleControlClick = (id: string) => {
    const ctrlId = id as ControlId;
    setActiveControl(ctrlId);

    if (ctrlId === ControlId.BTN_PREAMP) setMode(AppMode.PREAMP);
    if (ctrlId === ControlId.BTN_MONITOR) setMode(AppMode.MONITOR);
  };

  const clearSelection = () => setActiveControl(null);

  const modesList = useMemo<GuideModeOption<AppMode>[]>(
    () => [
      {
        id: AppMode.PREAMP,
        label: 'Preamp Mode',
        icon: <Mic2 size={13} />,
        activeColor: 'bg-amber-600 text-white',
        instruction: 'Press [PREAMP] to toggle CH 1 / CH 2; Buttons 1–6 control Input, Low-Cut, +48V, Pad, Polarity, and Link.',
        sub: 'Unison Preamp & Input Stage',
      },
      {
        id: AppMode.MONITOR,
        label: 'Monitor Mode',
        icon: <Speaker size={13} />,
        activeColor: 'bg-emerald-600 text-white',
        instruction: 'Press [MONITOR] to toggle Main Out / Headphone Out; Buttons 1–6 control Talkback, Dim, Alt, FCN, Mono, and Mute.',
        sub: 'Speaker & Cue Controller',
      },
      {
        id: AppMode.OVERVIEW,
        label: 'Overview',
        icon: <BookOpen size={13} />,
        activeColor: 'bg-gray-700 text-white',
        instruction: 'Click any control on the top panel to compare its Preamp and Monitor functions.',
        sub: 'Dual-Function Reference',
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
      case AppMode.PREAMP:
        return c.preampFunction || c.description;
      case AppMode.MONITOR:
        return c.monitorFunction || c.description;
      default:
        return c.description;
    }
  };

  const getSecondaryText = (id: ControlId) => {
    const c = CONTROLS[id];
    if (!c) return undefined;
    if (mode === AppMode.PREAMP && c.monitorFunction) {
      return `Monitor Mode: ${c.monitorFunction}`;
    }
    if (mode === AppMode.MONITOR && c.preampFunction) {
      return `Preamp Mode: ${c.preampFunction}`;
    }
    return undefined;
  };

  return (
    <div className="flex flex-col items-center w-full min-h-screen pb-20 bg-[#0f1115]">
      <GuideHeader
        deviceName="Apollo Twin X"
        manufacturer="Universal Audio"
        version="Gen 2 / TB3"
        modes={modesList}
        currentMode={mode}
        onModeChange={setMode}
        activeControlLabel={info?.label ?? null}
        onClearSelection={clearSelection}
        onBack={onBack}
      />

      <PretextZoomStage targetWidth={800} targetHeight={700}>
        <div className="relative w-full h-[700px]" ref={containerRef}>
          <CircuitLabelEngine
            activeId={activeControl}
            origin={activeControl ? COORDINATES[activeControl] : null}
            color={info ? info.color : '#84CC16'}
            onDismiss={clearSelection}
            offsetY={-80}
            canvasWidth={800}
            canvasHeight={700}
          >
            {activeControl && info && (
              <DeviceInfoCard
                label={info.label}
                modeLabel={activeModeConf.label}
                description={getFunctionalText(activeControl)}
                secondaryText={getSecondaryText(activeControl)}
                color={info.color}
                onDismiss={clearSelection}
              />
            )}
          </CircuitLabelEngine>

          <div className="relative z-10 pt-4 w-full">
            <ApolloFaceplate
              onInteract={handleControlClick}
              activeId={activeControl}
              mode={mode}
            />
          </div>
        </div>
      </PretextZoomStage>

      <div className="w-full max-w-4xl mx-auto px-6 mt-10 pb-12">
        <PretextAccordion
          manualTitle="Universal Audio Apollo Twin X Reference Manual"
          sections={APOLLO_MANUAL_SECTIONS}
          accentColor="#84CC16"
        />
      </div>

      {activeControl && info && (
        <MobileControlDrawer
          isOpen={true}
          label={info.label}
          modeLabel={activeModeConf.label}
          description={getFunctionalText(activeControl)}
          secondaryText={getSecondaryText(activeControl)}
          color={info.color}
          onDismiss={clearSelection}
        />
      )}
    </div>
  );
};
