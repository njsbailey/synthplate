import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChromaFaceplate } from './components/ChromaFaceplate';
import { RearPorts } from './components/RearPorts';
import { CircuitLabelEngine } from '../../components/ui/CircuitBoardPrimitives';
import { DeviceInfoCard, MobileControlDrawer } from '../../components/ui/DeviceInfoCard';
import { GuideHeader, GuideModeOption } from '../../components/ui/GuideHeader';
import { PretextZoomStage } from '../../components/ui/PretextZoomStage';
import { PretextAccordion } from '../../components/ui/PretextAccordion';
import { AppMode, ControlId } from './types';
import { CONTROLS, CHROMA_MANUAL_SECTIONS } from './data';
import { GLOBAL_COORDINATES } from './layout';
import { MODE_CONFIG } from './config';
import { useHoverController } from './hooks';
import { getControlFunction } from './utils';
import { getActiveWidget } from './widgetRegistry';
import { GuideProps } from '../../types';

export const ChromaGuide: React.FC<GuideProps> = ({ onBack }) => {
  const [mode, setMode] = useState<AppMode>(AppMode.OVERVIEW);
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    activeControl,
    handleHover,
    handleSelect,
    handleLabelEnter,
    handleLabelLeave,
    clearSelection,
  } = useHoverController();

  const modesList = useMemo<GuideModeOption<AppMode>[]>(() => {
    return (Object.keys(MODE_CONFIG) as AppMode[]).map((key) => {
      const conf = MODE_CONFIG[key];
      return {
        id: key,
        label: conf.label,
        icon: conf.icon,
        activeColor: conf.activeColor,
        instruction: conf.instruction,
        sub: conf.sub,
      };
    });
  }, []);

  const info = activeControl ? CONTROLS[activeControl] : null;
  const description = useMemo(
    () => (activeControl ? getControlFunction(activeControl, mode) || '' : ''),
    [activeControl, mode]
  );
  const widget = useMemo(
    () => (activeControl ? getActiveWidget(mode, activeControl) : null),
    [activeControl, mode]
  );

  return (
    <div className="flex flex-col items-center w-full min-h-screen pb-20 bg-[#0f1115]">
      <GuideHeader
        deviceName="Chroma Console"
        manufacturer="Hologram Electronics"
        version="1.04"
        modes={modesList}
        currentMode={mode}
        onModeChange={setMode}
        activeControlLabel={info?.label ?? null}
        onClearSelection={clearSelection}
        onBack={onBack}
      />

      <PretextZoomStage targetWidth={600} targetHeight={995}>
        <div className="relative w-full h-[995px]" ref={containerRef}>
          <CircuitLabelEngine
            activeId={activeControl}
            origin={activeControl ? GLOBAL_COORDINATES[activeControl] : null}
            color={info ? info.color : '#60A5FA'}
            onDismiss={clearSelection}
            onMouseEnter={handleLabelEnter}
            onMouseLeave={handleLabelLeave}
            canvasWidth={600}
            canvasHeight={995}
          >
            {activeControl && info && (
              <DeviceInfoCard
                label={info.label}
                subLabel={info.subLabel}
                modeLabel={MODE_CONFIG[mode].label}
                description={description}
                secondaryText={
                  mode === AppMode.OVERVIEW ? info.secondaryFunction : undefined
                }
                midiCc={info.midiCc}
                color={info.color}
                onDismiss={clearSelection}
                extraContent={widget}
              />
            )}
          </CircuitLabelEngine>

          <div className="flex flex-col relative z-10">
            <RearPorts
              onHover={handleHover}
              onSelect={handleSelect}
              activeId={activeControl}
              mode={mode}
            />
            <div className="h-1 bg-black border-y border-white/10" />
            <ChromaFaceplate
              onHover={handleHover}
              onSelect={handleSelect}
              activeId={activeControl}
              mode={mode}
            />
          </div>
        </div>
      </PretextZoomStage>

      <div className="w-full max-w-4xl mx-auto px-6 mt-8 pb-16">
        <PretextAccordion
          manualTitle="Hologram Chroma Console Reference Manual"
          sections={CHROMA_MANUAL_SECTIONS}
          accentColor="#60A5FA"
        />
      </div>

      {activeControl && info && (
        <MobileControlDrawer
          isOpen={true}
          label={info.label}
          subLabel={info.subLabel}
          modeLabel={MODE_CONFIG[mode].label}
          description={description}
          secondaryText={
            mode === AppMode.OVERVIEW ? info.secondaryFunction : undefined
          }
          midiCc={info.midiCc}
          color={info.color}
          onDismiss={clearSelection}
          extraContent={widget}
        />
      )}
    </div>
  );
};
