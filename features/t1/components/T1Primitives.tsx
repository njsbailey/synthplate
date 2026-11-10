
import React from 'react';
import { InteractiveZone } from '../../../components/ui/PedalPrimitives';

export const T1Knob = ({ 
  cx, cy, r = 12, label, subLabel, rotation = -45, 
  isActive, isDimmed, onClick 
}: {
  cx: number;
  cy: number;
  r?: number;
  label: string;
  subLabel?: string;
  rotation?: number;
  isActive: boolean;
  isDimmed: boolean;
  onClick: () => void;
}) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <InteractiveZone isActive={isActive} isDimmed={isDimmed} onClick={onClick} r={r + 10}>
      {/* Knob Body - Smaller profile */}
      <circle cx="0" cy="0" r={r} fill="#1a1a1a" stroke="#222" strokeWidth="1" />
      <circle cx="0" cy="0" r={r - 3} fill="#121212" stroke="none" />
      
      {/* Indicator Dot/Line - High Contrast */}
      <circle cx="0" cy={-(r - 4)} r={1.5} fill="#e5e5e5" style={{ transform: `rotate(${rotation}deg)`, transformOrigin: '0 0' }} />
      
      {/* Labels */}
      <text y={r + 12} className="text-[7px] font-medium fill-[#999] pointer-events-none" textAnchor="middle">{label}</text>
      {subLabel && <text y={r + 20} className="text-[5px] font-bold fill-[#555] uppercase pointer-events-none" textAnchor="middle">{subLabel}</text>}
    </InteractiveZone>
  </g>
);

export const T1Pad = ({ 
  cx, cy, w = 32, h = 32, label, color = '#FFFFFF',
  isActive, isDimmed, onClick 
}: {
  cx: number;
  cy: number;
  w?: number;
  h?: number;
  label: string;
  color?: string;
  isActive: boolean;
  isDimmed: boolean;
  onClick: () => void;
}) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <InteractiveZone isActive={isActive} isDimmed={isDimmed} onClick={onClick} r={22}>
      <rect 
        x={-w/2} y={-h/2} width={w} height={h} 
        fill={isActive ? color : '#222'} 
        fillOpacity={isActive ? 0.3 : 1}
        stroke={isActive ? color : '#444'} 
        strokeWidth={isActive ? 2 : 1}
        rx="1"
      />
      {/* Small number label in corner */}
      <text x={-w/2 + 3} y={h/2 - 4} className="text-[6px] fill-[#666] font-medium pointer-events-none" textAnchor="start">{label}</text>
    </InteractiveZone>
  </g>
);

export const T1Button = ({ 
  cx, cy, w = 32, h = 32, label, subLabel,
  isActive, isDimmed, onClick 
}: {
  cx: number;
  cy: number;
  w?: number;
  h?: number;
  label: string;
  subLabel?: string;
  isActive: boolean;
  isDimmed: boolean;
  onClick: () => void;
}) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <InteractiveZone isActive={isActive} isDimmed={isDimmed} onClick={onClick} r={22}>
      <rect 
        x={-w/2} y={-h/2} width={w} height={h} 
        fill="#1a1a1a" 
        stroke="#555" 
        strokeWidth="1"
        rx="1"
      />
      <text y={h/2 + 10} className="text-[7px] fill-[#ccc] font-medium pointer-events-none" textAnchor="middle">{label}</text>
      {subLabel && <text x={w/2 + 4} y={0} className="text-[6px] fill-[#666] font-medium pointer-events-none rotate-90" textAnchor="middle">{subLabel}</text>}
    </InteractiveZone>
  </g>
);
