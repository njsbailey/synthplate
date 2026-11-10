import React, { useId } from 'react';
import { ControlId, AppMode, ControlType } from '../types';
import { SvgKnob, SvgButton, SvgFootswitch } from '../../../components/ui/PedalPrimitives';
import { isControlRelevant } from '../utils';
import { CONTROLS } from '../data';
import { FACEPLATE_LAYOUT } from '../layout';

// Mapping control types to React components for O(1) lookup during render
const COMPONENT_MAP = {
  [ControlType.KNOB]: SvgKnob,
  [ControlType.BUTTON]: SvgButton,
  [ControlType.FOOTSWITCH]: SvgFootswitch,
  [ControlType.PORT]: () => null, // Ports are handled by RearPorts component
};

interface ChromaFaceplateProps {
  activeId: string | null;
  onHover: (id: string | null) => void;
  onSelect?: (id: string) => void;
  mode: AppMode;
}

export const ChromaFaceplate: React.FC<ChromaFaceplateProps> = ({ activeId, onHover, onSelect, mode }) => {
  const uid = useId().replace(/:/g, '');
  
  return (
    <div className="relative w-full aspect-[600/740] shadow-2xl rounded-b-xl">
      <svg viewBox="0 0 600 740" className="w-full h-full rounded-b-xl overflow-hidden">
        <defs>
          <radialGradient id={`${uid}-footswitch-grad`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e0e0e0" />
            <stop offset="80%" stopColor="#888" />
            <stop offset="100%" stopColor="#444" />
          </radialGradient>
        </defs>

        {/* Chassis Background */}
        <rect x="0" y="0" width="600" height="740" rx="15" fill="#EBE5D5" stroke="#ccc" strokeWidth="1"/>

        {/* Dividers */}
        <line x1="150" y1="20" x2="150" y2="460" stroke="#d4cebe" strokeWidth="2" />
        <line x1="300" y1="20" x2="300" y2="460" stroke="#d4cebe" strokeWidth="2" />
        <line x1="450" y1="20" x2="450" y2="460" stroke="#d4cebe" strokeWidth="2" />
        <line x1="20" y1="315" x2="580" y2="315" stroke="#d4cebe" strokeWidth="2" />

        {/* Dynamic Controls */}
        {Object.entries(FACEPLATE_LAYOUT).map(([key, layout]) => {
            const id = key as ControlId;
            const config = CONTROLS[id];
            if (!config) return null;

            const Component = COMPONENT_MAP[config.type];
            if (!Component) return null;

            return (
              <Component
                key={id}
                cx={layout.x}
                cy={layout.y}
                // Specific props
                r={config.type === ControlType.KNOB ? 28 : undefined}
                rotation={layout.rotation || 0}
                color={config.color}
                label={config.label}
                subLabel={config.subLabel}
                label1={config.label}      // For Footswitch
                label2={config.subLabel}   // For Footswitch
                // Gradient ID for Footswitch
                gradientId={`${uid}-footswitch-grad`}
                // Interaction props
                isActive={activeId === id}
                isDimmed={!isControlRelevant(id, mode)}
                onMouseEnter={() => onHover(id)}
                onMouseLeave={() => onHover(null)}
                onClick={() => (onSelect ? onSelect(id) : onHover(id))}
              />
            );
        })}

        {/* Branding Strip */}
        <rect x="20" y="500" width="560" height="80" rx="4" fill="#151515"/>
        <g transform="translate(30, 500)">
          <path d="M10 50 A 20 20 0 0 1 50 50 L 50 70 L 10 70 Z" fill="none" stroke="#4DBCE9" strokeWidth="4"/>
          <path d="M15 50 A 15 15 0 0 1 45 50" fill="none" stroke="#E04F2F" strokeWidth="4"/>
          <path d="M20 50 A 10 10 0 0 1 40 50" fill="none" stroke="#EBCB2E" strokeWidth="4"/>
          <path d="M25 50 A 5 5 0 0 1 35 50" fill="none" stroke="#56BD5B" strokeWidth="4"/>
          <text x="60" y="35" className="fill-white font-black text-2xl">CHROMA</text>
          <text x="60" y="55" className="fill-white font-black text-2xl">CONSOLE</text>
          <text x="60" y="70" className="fill-white text-[10px] tracking-[1px]">MULTI-EFFECTOR</text>
        </g>
      </svg>
    </div>
  );
};
