import React, { useState, useRef, useEffect, useMemo } from 'react';
import { DigitaktFaceplate } from './components/DigitaktFaceplate';
import { ElektronMidiConfigGuide } from '../../components/ui/ElektronMidiConfigGuide';
import { CircuitLabelEngine } from '../../components/ui/CircuitBoardPrimitives';
import { DeviceInfoCard, MobileControlDrawer } from '../../components/ui/DeviceInfoCard';
import { GuideHeader, GuideModeOption } from '../../components/ui/GuideHeader';
import { PretextAccordion } from '../../components/ui/PretextAccordion';
import { PretextZoomStage } from '../../components/ui/PretextZoomStage';
import { ControlId, AppMode } from './types';
import { CONTROLS, DIGITAKT_MANUAL_SECTIONS } from './data';
import { GuideProps } from '../../types';
import {
  BookOpen,
  ToggleLeft,
  Grid,
  Music,
  Settings,
  Keyboard,
} from 'lucide-react';

const COORDINATES: Record<ControlId, { x: number; y: number }> = {
  // Knobs
  [ControlId.KNOB_MAIN]: { x: 90, y: 150 },
  [ControlId.KNOB_LEVEL]: { x: 90, y: 260 },
  [ControlId.KNOB_A]: { x: 530, y: 156 },
  [ControlId.KNOB_B]: { x: 640, y: 156 },
  [ControlId.KNOB_C]: { x: 750, y: 156 },
  [ControlId.KNOB_D]: { x: 860, y: 156 },
  [ControlId.KNOB_E]: { x: 530, y: 266 },
  [ControlId.KNOB_F]: { x: 640, y: 266 },
  [ControlId.KNOB_G]: { x: 750, y: 266 },
  [ControlId.KNOB_H]: { x: 860, y: 266 },

  // Page Buttons
  [ControlId.BTN_TRIG]: { x: 530, y: 376 },
  [ControlId.BTN_SRC]: { x: 596, y: 376 },
  [ControlId.BTN_FLTR]: { x: 662, y: 376 },
  [ControlId.BTN_AMP]: { x: 728, y: 376 },
  [ControlId.BTN_FX]: { x: 794, y: 376 },
  [ControlId.BTN_MOD]: { x: 860, y: 376 },

  // Left Column
  [ControlId.BTN_FUNC]: { x: 90, y: 376 },
  [ControlId.BTN_PERFORM]: { x: 172, y: 376 },
  [ControlId.BTN_SAVE_PROJ]: { x: 247, y: 376 },
  [ControlId.BTN_SAMPLES]: { x: 322, y: 376 },
  [ControlId.BTN_TAP]: { x: 397, y: 376 },

  [ControlId.BTN_COPY]: { x: 207, y: 440 },
  [ControlId.BTN_CLEAR]: { x: 285, y: 440 },
  [ControlId.BTN_PASTE]: { x: 362, y: 440 },

  [ControlId.BTN_KB]: { x: 90, y: 436 },
  [ControlId.BTN_TRK]: { x: 90, y: 506 },
  [ControlId.BTN_PTN]: { x: 90, y: 576 },
  [ControlId.BTN_SONG]: { x: 90, y: 646 },

  // Nav
  [ControlId.BTN_YES]: { x: 530, y: 460 },
  [ControlId.BTN_NO]: { x: 530, y: 516 },

  [ControlId.BTN_UP]: { x: 662, y: 460 },
  [ControlId.BTN_LEFT]: { x: 614, y: 516 },
  [ControlId.BTN_DOWN]: { x: 662, y: 516 },
  [ControlId.BTN_RIGHT]: { x: 710, y: 516 },

  [ControlId.BTN_PAGE]: { x: 860, y: 515 },

  // Trigs Row 1
  [ControlId.TRIG_1]: { x: 190, y: 580 },
  [ControlId.TRIG_2]: { x: 275, y: 580 },
  [ControlId.TRIG_3]: { x: 360, y: 580 },
  [ControlId.TRIG_4]: { x: 445, y: 580 },
  [ControlId.TRIG_5]: { x: 530, y: 580 },
  [ControlId.TRIG_6]: { x: 615, y: 580 },
  [ControlId.TRIG_7]: { x: 700, y: 580 },
  [ControlId.TRIG_8]: { x: 785, y: 580 },

  // Trigs Row 2
  [ControlId.TRIG_9]: { x: 190, y: 660 },
  [ControlId.TRIG_10]: { x: 275, y: 660 },
  [ControlId.TRIG_11]: { x: 360, y: 660 },
  [ControlId.TRIG_12]: { x: 445, y: 660 },
  [ControlId.TRIG_13]: { x: 530, y: 660 },
  [ControlId.TRIG_14]: { x: 615, y: 660 },
  [ControlId.TRIG_15]: { x: 700, y: 660 },
  [ControlId.TRIG_16]: { x: 785, y: 660 },

  // Ports
  [ControlId.PORTS_AUDIO]: { x: 190, y: 35 },
  [ControlId.PORTS_MIDI]: { x: 500, y: 35 },

  // Virtual / Mapped
  [ControlId.BTN_SETTINGS]: { x: 90, y: 436 },
  [ControlId.BTN_BANK]: { x: 90, y: 576 },
  [ControlId.BTN_PLAY]: { x: 285, y: 440 },
  [ControlId.BTN_STOP]: { x: 362, y: 440 },
  [ControlId.BTN_REC]: { x: 207, y: 440 },
};

export const DigitaktGuide: React.FC<GuideProps> = ({ onBack }) => {
  const [mode, setMode] = useState<AppMode>(AppMode.OVERVIEW);
  const [activeControl, setActiveControl] = useState<ControlId | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleControlClick = (id: string) => {
    const ctrlId = id as ControlId;
    setActiveControl(ctrlId);
    if (ctrlId === ControlId.BTN_FUNC) {
      setMode(mode === AppMode.FUNC ? AppMode.OVERVIEW : AppMode.FUNC);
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
        instruction: 'Hold [TRK] + press Trig 1–16 to select a track, then use the 6 Page buttons and Encoders A–H.',
        sub: '16-Track Stereo Sampler',
      },
      {
        id: AppMode.FUNC,
        label: 'FUNC + (Secondary)',
        icon: <ToggleLeft size={13} />,
        activeColor: 'bg-amber-600 text-white',
        instruction: 'Hold [FUNC] to access all secondary orange labels (Machine, Euclidean, Mixer, Temp-Save/Reload).',
        sub: 'Secondary Shortcuts',
      },
      {
        id: AppMode.GRID_REC,
        label: 'Grid Recording',
        icon: <Grid size={13} />,
        activeColor: 'bg-red-600 text-white',
        instruction: 'Press [REC] to toggle Grid Recording; hold any Trig 1–16 and turn Encoders A–H for Parameter Locks.',
        sub: '128-Step Parameter Locks',
      },
      {
        id: AppMode.MUTE,
        label: 'Mute Mode',
        icon: <Music size={13} />,
        activeColor: 'bg-emerald-600 text-white',
        instruction: 'Press [FUNC] + [TRK] for Global Mute Mode, or [FUNC] + double-tap [TRK] for Pattern Mute Mode.',
        sub: 'Global & Pattern Mutes',
      },
      {
        id: AppMode.CHROMATIC,
        label: 'Keyboard / Scale',
        icon: <Keyboard size={13} />,
        activeColor: 'bg-purple-600 text-white',
        instruction: 'Press [KB] to play the active track chromatically or locked to over 30 musical scales.',
        sub: 'Folded Scale Keyboard',
      },
      {
        id: AppMode.GLOBAL,
        label: 'Global / MIDI',
        icon: <Settings size={13} />,
        activeColor: 'bg-blue-600 text-white',
        instruction: 'Click Encoders A–H, [KB], or [MIDI I/O] below to inspect the interactive MIDI Configuration Matrix.',
        sub: 'MIDI Channels, Sync & Ports',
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
      case AppMode.FUNC:
        return c.funcDescription || c.description;
      case AppMode.GRID_REC:
        return c.gridDescription || c.description;
      case AppMode.MUTE:
        return c.muteDescription || c.description;
      case AppMode.GLOBAL:
        return c.globalDescription || c.description;
      default:
        return c.description;
    }
  };

  const showMidiWidget =
    mode === AppMode.GLOBAL &&
    (activeControl === ControlId.BTN_SETTINGS ||
      activeControl === ControlId.PORTS_MIDI ||
      activeControl === ControlId.KNOB_E ||
      activeControl === ControlId.KNOB_F ||
      activeControl === ControlId.KNOB_A ||
      activeControl === ControlId.BTN_KB);

  return (
    <div className="flex flex-col items-center w-full min-h-screen pb-20 bg-[#0f1115]">
      <GuideHeader
        deviceName="Digitakt II"
        manufacturer="Elektron"
        version="1.0"
        modes={modesList}
        currentMode={mode}
        onModeChange={setMode}
        activeControlLabel={info?.label ?? null}
        onClearSelection={clearSelection}
        onBack={onBack}
      />

      <PretextZoomStage targetWidth={934} targetHeight={755}>
        <div className="relative w-full h-[755px]" ref={containerRef}>
          <CircuitLabelEngine
            activeId={activeControl}
            origin={activeControl ? COORDINATES[activeControl] : null}
            color={info ? info.color : '#01A39D'}
            onDismiss={clearSelection}
            offsetY={-60}
            canvasWidth={934}
            canvasHeight={755}
          >
            {activeControl && info && (
              <DeviceInfoCard
                label={info.label}
                modeLabel={activeModeConf.label}
                description={getFunctionalText(activeControl)}
                secondaryText={
                  mode === AppMode.OVERVIEW ? info.funcDescription : undefined
                }
                color={info.color}
                onDismiss={clearSelection}
                extraContent={
                  showMidiWidget ? (
                    <ElektronMidiConfigGuide
                      deviceName="Digitakt"
                      trackCount={16}
                      defaultFxChannel={10}
                    />
                  ) : null
                }
              />
            )}
          </CircuitLabelEngine>

          <div className="relative z-10 w-full">
            <DigitaktFaceplate
              onInteract={handleControlClick}
              activeId={activeControl}
              mode={mode}
            />
          </div>
        </div>
      </PretextZoomStage>

      <div className="w-full max-w-4xl mx-auto px-6 mt-10 pb-12">
        <PretextAccordion
          manualTitle="Elektron Digitakt II Reference Manual"
          sections={DIGITAKT_MANUAL_SECTIONS}
          accentColor="#01A39D"
        />
      </div>

      {activeControl && info && (
        <MobileControlDrawer
          isOpen={true}
          label={info.label}
          modeLabel={activeModeConf.label}
          description={getFunctionalText(activeControl)}
          secondaryText={
            mode === AppMode.OVERVIEW ? info.funcDescription : undefined
          }
          color={info.color}
          onDismiss={clearSelection}
          extraContent={
            showMidiWidget ? (
              <ElektronMidiConfigGuide
                deviceName="Digitakt"
                trackCount={16}
                defaultFxChannel={10}
              />
            ) : null
          }
        />
      )}
    </div>
  );
};
