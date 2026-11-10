import React, { useId } from 'react';
import { ControlId, AppMode } from '../types';
import { isControlRelevant } from '../utils';

interface RearPortsProps {
  onHover: (id: string | null) => void;
  onSelect?: (id: string) => void;
  activeId: string | null;
  mode: AppMode;
}

export const RearPorts: React.FC<RearPortsProps> = ({ onHover, onSelect, activeId, mode }) => {
  const isActive = (id: ControlId) => activeId === id;
  const uid = useId().replace(/:/g, '');

  const getOpacity = (id: ControlId) => {
     return isControlRelevant(id, mode) ? 'opacity-100' : 'opacity-30';
  }

  const Jack = ({ cx, cy }: { cx: number, cy: number }) => (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="0" cy="0" r="18" fill={`url(#${uid}-jackRing)`}/>
      <circle cx="0" cy="0" r="14" fill={`url(#${uid}-jackSocket)`}/>
      <circle cx="0" cy="0" r="5" fill="#0a0a0a"/>
    </g>
  );

  const MidiPort = ({ cx, cy }: { cx: number, cy: number }) => (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="0" cy="0" r="24" fill={`url(#${uid}-midiSocket)`}/>
      <circle cx="0" cy="0" r="20" fill="#1a1a1a"/>
      <circle cx="0" cy="-10" r="3" fill="#606060"/>
      <circle cx="-12" cy="0" r="3" fill="#606060"/>
      <circle cx="12" cy="0" r="3" fill="#606060"/>
      <circle cx="-8" cy="10" r="3" fill="#606060"/>
      <circle cx="8" cy="10" r="3" fill="#606060"/>
    </g>
  );

  const IndicatorCircle = ({ cx, cy, r, id }: { cx: number, cy: number, r: number, id: ControlId }) => (
    <circle 
      cx={cx} cy={cy} r={r + 6} 
      className={`transition-opacity duration-150 pointer-events-none ${
        isActive(id) 
           ? 'stroke-blue-400 stroke-[1.5px] fill-blue-400/10 opacity-100' 
           : 'stroke-transparent fill-white/10 opacity-0 group-hover:opacity-100'
      }`}
    />
  );

  const IndicatorRect = ({ x, y, width, height, id }: { x: number, y: number, width: number, height: number, id: ControlId }) => (
    <rect 
      x={x - 6} y={y - 6} width={width + 12} height={height + 12} rx={6}
      className={`transition-opacity duration-150 pointer-events-none ${
        isActive(id) 
           ? 'stroke-blue-400 stroke-[1.5px] fill-blue-400/10 opacity-100' 
           : 'stroke-transparent fill-white/10 opacity-0 group-hover:opacity-100'
      }`}
    />
  );

  return (
    <div className="w-full bg-[#1a1a1a] rounded-t-lg shadow-2xl overflow-hidden border-b-2 border-black">
      <svg viewBox="0 0 600 250" className="w-full h-auto select-none">
        <defs>
          <linearGradient id={`${uid}-metalTexture`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#3a3a3a" }} />
            <stop offset="25%" style={{ stopColor: "#2d2d2d" }} />
            <stop offset="50%" style={{ stopColor: "#363636" }} />
            <stop offset="75%" style={{ stopColor: "#2f2f2f" }} />
            <stop offset="100%" style={{ stopColor: "#333333" }} />
          </linearGradient>
          
          <linearGradient id={`${uid}-silverEdge`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: "#d0d0d0" }} />
            <stop offset="50%" style={{ stopColor: "#f0f0f0" }} />
            <stop offset="100%" style={{ stopColor: "#c0c0c0" }} />
          </linearGradient>
          
          <radialGradient id={`${uid}-jackSocket`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: "#1a1a1a" }} />
            <stop offset="60%" style={{ stopColor: "#0a0a0a" }} />
            <stop offset="100%" style={{ stopColor: "#2a2a2a" }} />
          </radialGradient>
          
          <radialGradient id={`${uid}-jackRing`} cx="30%" cy="30%" r="70%">
            <stop offset="0%" style={{ stopColor: "#e8e8e8" }} />
            <stop offset="50%" style={{ stopColor: "#a0a0a0" }} />
            <stop offset="100%" style={{ stopColor: "#707070" }} />
          </radialGradient>
          
          <radialGradient id={`${uid}-midiSocket`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: "#2a2a2a" }} />
            <stop offset="80%" style={{ stopColor: "#1a1a1a" }} />
            <stop offset="100%" style={{ stopColor: "#3a3a3a" }} />
          </radialGradient>
          
          <radialGradient id={`${uid}-powerJack`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: "#1a1a1a" }} />
            <stop offset="70%" style={{ stopColor: "#0a0a0a" }} />
            <stop offset="100%" style={{ stopColor: "#2a2a2a" }} />
          </radialGradient>
        </defs>
        
        {/* Silver side rails */}
        <rect x="0" y="0" width="8" height="250" fill={`url(#${uid}-silverEdge)`} rx="2"/>
        <rect x="592" y="0" width="8" height="250" fill={`url(#${uid}-silverEdge)`} rx="2"/>
        
        {/* Main panel body */}
        <rect x="8" y="0" width="584" height="250" fill={`url(#${uid}-metalTexture)`} rx="3"/>
        
        {/* Subtle texture noise effect */}
        <rect x="8" y="0" width="584" height="250" fill="#333" opacity="0.3" rx="3"/>
        
        {/* --- INPUT/OUTPUT SECTION (Static) --- */}
        <g className={`transition-all duration-500 ${getOpacity(ControlId.MIX)}`}>
            <text x="55" y="45" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="bold" fill="white" textAnchor="middle">INPUT L</text>
            <Jack cx={55} cy={85} />
            
            <rect x="115" y="32" width="62" height="18" fill="none" stroke="white" strokeWidth="1.5" rx="2"/>
            <text x="146" y="46" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="bold" fill="white" textAnchor="middle">OUTPUT L</text>
            <Jack cx={146} cy={85} />
            
            <text x="55" y="140" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="bold" fill="white" textAnchor="middle">INPUT R</text>
            <Jack cx={55} cy={180} />
            
            <rect x="115" y="127" width="62" height="18" fill="none" stroke="white" strokeWidth="1.5" rx="2"/>
            <text x="146" y="141" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="bold" fill="white" textAnchor="middle">OUTPUT R</text>
            <Jack cx={146} cy={180} />
        </g>
        
        {/* --- EXPRESSION PORT (Interactive) --- */}
        <g 
          className={`cursor-pointer group transition-all duration-500 ${getOpacity(ControlId.EXP_PORT)}`}
          onMouseEnter={() => onHover(ControlId.EXP_PORT)}
          onMouseLeave={() => onHover(null)}
          onClick={() => (onSelect ? onSelect(ControlId.EXP_PORT) : onHover(ControlId.EXP_PORT))}
        >
          <IndicatorCircle cx={225} cy={180} r={18} id={ControlId.EXP_PORT} />
          <text x="225" y="140" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="bold" fill={isActive(ControlId.EXP_PORT) ? "#60A5FA" : "white"} textAnchor="middle">EXP</text>
          <Jack cx={225} cy={180} />
          {/* Invisible hit box */}
          <circle cx={225} cy={180} r={30} fill="transparent" />
        </g>
        
        {/* --- MIDI IN PORT (Interactive) --- */}
        <g 
          className={`cursor-pointer group transition-all duration-500 ${getOpacity(ControlId.MIDI_PORTS)}`}
          onMouseEnter={() => onHover(ControlId.MIDI_PORTS)}
          onMouseLeave={() => onHover(null)}
          onClick={() => (onSelect ? onSelect(ControlId.MIDI_PORTS) : onHover(ControlId.MIDI_PORTS))}
        >
          <IndicatorCircle cx={320} cy={125} r={24} id={ControlId.MIDI_PORTS} />
          <text x="320" y="70" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="bold" fill={isActive(ControlId.MIDI_PORTS) ? "#60A5FA" : "white"} textAnchor="middle">MIDI IN</text>
          <MidiPort cx={320} cy={125} />
        </g>
        
        {/* --- MIDI OUT PORT (Interactive) --- */}
        <g 
          className={`cursor-pointer group transition-all duration-500 ${getOpacity(ControlId.MIDI_PORTS)}`}
          onMouseEnter={() => onHover(ControlId.MIDI_PORTS)}
          onMouseLeave={() => onHover(null)}
          onClick={() => (onSelect ? onSelect(ControlId.MIDI_PORTS) : onHover(ControlId.MIDI_PORTS))}
        >
          <IndicatorCircle cx={415} cy={125} r={24} id={ControlId.MIDI_PORTS} />
          <rect x="383" y="57" width="64" height="18" fill="none" stroke={isActive(ControlId.MIDI_PORTS) ? "#60A5FA" : "white"} strokeWidth="1.5" rx="2"/>
          <text x="415" y="71" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="bold" fill={isActive(ControlId.MIDI_PORTS) ? "#60A5FA" : "white"} textAnchor="middle">MIDI OUT</text>
          <MidiPort cx={415} cy={125} />
        </g>
        
        {/* --- USB SECTION (Interactive) --- */}
        <g 
          className={`cursor-pointer group transition-all duration-500 ${getOpacity(ControlId.MIDI_PORTS)}`}
          onMouseEnter={() => onHover(ControlId.MIDI_PORTS)}
          onMouseLeave={() => onHover(null)}
          onClick={() => (onSelect ? onSelect(ControlId.MIDI_PORTS) : onHover(ControlId.MIDI_PORTS))}
        >
          <IndicatorRect x={478} y={165} width={24} height={10} id={ControlId.MIDI_PORTS} />
          <text x="490" y="145" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill={isActive(ControlId.MIDI_PORTS) ? "#60A5FA" : "white"} textAnchor="middle">USB</text>
          <rect x="478" y="165" width={24} height="10" rx="3" fill="#1a1a1a" stroke={isActive(ControlId.MIDI_PORTS) ? "#60A5FA" : "#404040"} strokeWidth="1"/>
          <rect x="481" y="167" width="18" height="6" rx="2" fill="#0a0a0a"/>
          {/* Invisible hit box */}
          <rect x="470" y="140" width="40" height="40" fill="transparent" />
        </g>
        
        {/* --- POWER SECTION (Static) --- */}
        <g className="transition-all duration-500 opacity-100">
            <text x="555" y="55" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle">9VDC</text>
            <g transform="translate(520, 65)">
              <text x="5" y="12" fontFamily="Arial, sans-serif" fontSize="10" fill="white">+</text>
              <circle cx="35" cy="8" r="6" fill="none" stroke="white" strokeWidth="1.5"/>
              <line x1="28" y1="8" x2="22" y2="8" stroke="white" strokeWidth="1.5"/>
              <circle cx="35" cy="8" r="2" fill="white"/>
              <line x1="42" y1="8" x2="48" y2="8" stroke="white" strokeWidth="1.5"/>
              <text x="52" y="12" fontFamily="Arial, sans-serif" fontSize="10" fill="white">–</text>
            </g>
            
            <rect x="535" y="100" width="40" height="40" rx="3" fill="#1a1a1a" stroke="#404040" strokeWidth="1"/>
            <circle cx="555" cy="120" r="12" fill={`url(#${uid}-powerJack)`}/>
            <circle cx="555" cy="120" r="5" fill="#2a2a2a"/>
            <circle cx="555" cy="120" r="2" fill="#404040"/>
            
            <text x="555" y="165" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="bold" fill="white" textAnchor="middle">500 MA</text>
        </g>
        
        {/* Bottom edge highlight */}
        <line x1="8" y1="249" x2="592" y2="249" stroke="#4a4a4a" strokeWidth="1"/>
      </svg>
    </div>
  );
};
