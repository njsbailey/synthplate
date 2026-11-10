
import { ControlId } from './types';

// Vertical offset where the faceplate graphic starts relative to the top of the Guide canvas
export const FACEPLATE_OFFSET_Y = 260;

// Configuration for visual elements on the faceplate
// Rotation is visually aesthetic (static)
export const FACEPLATE_LAYOUT: Record<string, { x: number, y: number, rotation?: number }> = {
  [ControlId.TILT]:      { x: 75,  y: 70,  rotation: -45 },
  [ControlId.RATE]:      { x: 225, y: 70,  rotation: -20 },
  [ControlId.TIME]:      { x: 375, y: 70,  rotation: 10 },
  [ControlId.MIX]:       { x: 525, y: 70,  rotation: 80 },
  
  [ControlId.AMT_CHAR]:  { x: 75,  y: 190, rotation: -45 },
  [ControlId.AMT_MOVE]:  { x: 225, y: 190, rotation: -45 },
  [ControlId.AMT_DIFF]:  { x: 375, y: 190, rotation: -45 },
  [ControlId.AMT_TEXT]:  { x: 525, y: 190, rotation: -45 },
  
  [ControlId.BTN_A]:     { x: 75,  y: 335 },
  [ControlId.BTN_B]:     { x: 225, y: 335 },
  [ControlId.BTN_C]:     { x: 375, y: 335 },
  [ControlId.BTN_D]:     { x: 525, y: 335 },
  
  [ControlId.FS_BYPASS]: { x: 80,  y: 650 },
  [ControlId.FS_TAP]:    { x: 520, y: 650 },
};

// Configuration for interactive zones on the rear panel
export const REAR_LAYOUT: Record<string, { x: number, y: number }> = {
  [ControlId.EXP_PORT]:   { x: 225, y: 180 },
  [ControlId.MIDI_PORTS]: { x: 368, y: 125 }, // Average center of both ports
};

// Merged global coordinates for the CircuitLabelEngine
// This adds the offset to faceplate items so the line connects correctly
export const GLOBAL_COORDINATES: Record<ControlId, { x: number, y: number }> = {
  // Map Faceplate items with Offset
  ...(Object.entries(FACEPLATE_LAYOUT).reduce((acc, [id, pos]) => ({
      ...acc,
      [id]: { x: pos.x, y: pos.y + FACEPLATE_OFFSET_Y }
  }), {} as Record<ControlId, { x: number, y: number }>)),
  
  // Map Rear items directly
  ...(REAR_LAYOUT as Record<ControlId, { x: number, y: number }>)
};
