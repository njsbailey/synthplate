
import React from 'react';
import { BookOpen, Settings, Sliders, Repeat, Save, MousePointer2 } from 'lucide-react';
import { AppMode } from './types';
import { CHROMA_COLORS } from './theme';

export interface ModeConfig {
  icon: React.ReactNode;
  color: string;
  activeColor: string;
  badgeColor: string;
  label: string;
  instruction: React.ReactNode;
  sub: string;
}

export const MODE_CONFIG: Record<AppMode, ModeConfig> = {
  [AppMode.OVERVIEW]: { 
     icon: <BookOpen size={14}/>, 
     color: 'text-gray-400', 
     activeColor: 'bg-gray-600 text-white', 
     badgeColor: 'bg-gray-400',
     label: 'Overview',
     instruction: "Hover over controls to inspect functions.",
     sub: "Primary Operation"
  },
  [AppMode.SECONDARY]: { 
     icon: <Repeat size={14}/>, 
     color: 'text-teal-400', 
     activeColor: 'bg-teal-600 text-white', 
     badgeColor: 'bg-teal-500',
     label: 'Secondary',
     instruction: (
       <>
         Hold <span style={{color: CHROMA_COLORS.RED}}>[CHARACTER]</span> + <span style={{color: CHROMA_COLORS.YELLOW}}>[MOVEMENT]</span>.
       </>
     ),
     sub: "Sensitivity, Drift, Volume"
  },
  [AppMode.GESTURE]: { 
     icon: <MousePointer2 size={14}/>, 
     color: 'text-gray-200', 
     activeColor: 'bg-white text-black', 
     badgeColor: 'bg-white text-black',
     label: 'Gesture',
     instruction: (
       <>
         Hold <span style={{color: CHROMA_COLORS.GREEN}}>[DIFFUSION]</span> + <span style={{color: CHROMA_COLORS.BLUE}}>[TEXTURE]</span>.
       </>
     ),
     sub: "Record Knob Automation"
  },
  [AppMode.FX_SETUP]: { 
     icon: <Sliders size={14}/>, 
     color: 'text-blue-400', 
     activeColor: 'bg-blue-600 text-white', 
     badgeColor: 'bg-blue-500',
     label: 'FX Setup',
     instruction: (
       <>
         Hold <span style={{color: CHROMA_COLORS.RED}}>[CHARACTER]</span> + <span style={{color: CHROMA_COLORS.BLUE}}>[TEXTURE]</span>.
       </>
     ),
     sub: "Routing & Expression Map"
  },
  [AppMode.COPY_SAVE]: { 
     icon: <Save size={14}/>, 
     color: 'text-purple-400', 
     activeColor: 'bg-purple-600 text-white', 
     badgeColor: 'bg-purple-500',
     label: 'Copy/Save',
     instruction: (
       <>
         Hold <span style={{color: CHROMA_COLORS.YELLOW}}>[MOVEMENT]</span> + <span style={{color: CHROMA_COLORS.GREEN}}>[DIFFUSION]</span>.
       </>
     ),
     sub: "Manage Presets"
  },
  [AppMode.GLOBAL_SETTINGS]: { 
     icon: <Settings size={14}/>, 
     color: 'text-orange-400', 
     activeColor: 'bg-orange-600 text-white', 
     badgeColor: 'bg-orange-500',
     label: 'Global',
     instruction: (
       <>
         Hold <span style={{color: CHROMA_COLORS.RED}}>[CHAR]</span> + <span style={{color: CHROMA_COLORS.YELLOW}}>[MOV]</span> + <span style={{color: CHROMA_COLORS.GREEN}}>[DIFF]</span> + <span style={{color: CHROMA_COLORS.BLUE}}>[TEXT]</span>.
       </>
     ),
     sub: "MIDI & System Config"
  },
};
