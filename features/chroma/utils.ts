
import { ControlId, AppMode } from './types';
import { CONTROLS } from './data';

export const getControlFunction = (id: ControlId, mode: AppMode): string | undefined => {
  const control = CONTROLS[id];
  if (!control) return undefined;

  switch(mode) {
    case AppMode.SECONDARY: return control.secondaryFunction;
    case AppMode.GESTURE: return control.gestureFunction;
    case AppMode.FX_SETUP: return control.fxSetupFunction;
    case AppMode.COPY_SAVE: return control.copySaveFunction;
    case AppMode.GLOBAL_SETTINGS: return control.globalFunction;
    case AppMode.OVERVIEW: default: return control.description;
  }
};

export const isControlRelevant = (id: ControlId, mode: AppMode): boolean => {
  if (mode === AppMode.OVERVIEW) return true;
  const text = getControlFunction(id, mode);
  return !!text && text !== "N/A";
};
