
import React from 'react';
import { AppMode, ControlId } from './types';
import { MidiChannelGuide, RoutingGuide, ClockGuide } from './widgets/MidiWidgets';

export const getActiveWidget = (mode: AppMode, controlId: ControlId): React.ReactNode | null => {
  if (mode === AppMode.GLOBAL_SETTINGS) {
    switch (controlId) {
      case ControlId.TILT: return <MidiChannelGuide />;
      case ControlId.RATE: return <RoutingGuide />;
      case ControlId.TIME: return <ClockGuide />;
      default: return null;
    }
  }
  return null;
};
