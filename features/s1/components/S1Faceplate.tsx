import React from 'react';
import { ControlId, AppMode } from '../types';
import { InteractiveZone } from '../../../components/ui/PedalPrimitives';

interface S1FaceplateProps {
  activeId: string | null;
  onInteract: (id: string) => void;
  mode: AppMode;
}

// Custom scale internal knob component for highest visual quality
const S1Knob = ({
  id,
  cx,
  cy,
  activeId,
  r = 6.0,
  ringColor,
  onInteract,
  label,
  subLabel,
  valueRotation = -40,
  labelY,
}: {
  id: ControlId;
  cx: number;
  cy: number;
  activeId: string | null;
  r?: number;
  ringColor?: 'green' | 'orange' | 'white';
  onInteract: (id: string) => void;
  label?: string;
  subLabel?: string;
  valueRotation?: number;
  labelY?: number;
}) => {
  const active = activeId === id;

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <InteractiveZone
        isActive={active}
        isDimmed={false}
        onClick={() => onInteract(id)}
        r={r + 5}
      >
        {/* Soft active selection glow */}
        {active && (
          <circle cx="0" cy="0" r={r + 3.5} fill="#3b82f6" opacity="0.12" />
        )}

        {/* Precise active selection border ring */}
        <circle 
          cx="0" 
          cy="0" 
          r={r + 3.5} 
          fill="none" 
          stroke={active ? "#3b82f6" : "transparent"} 
          strokeWidth="0.8" 
        />

        {/* Outer glowing panel print accent rings */}
        {ringColor === 'green' && (
          <circle cx="0" cy="0" r={r + 2.0} fill="none" stroke="#10b981" strokeWidth="0.95" opacity="0.8" />
        )}
        {ringColor === 'orange' && (
          <circle cx="0" cy="0" r={r + 2.0} fill="none" stroke="#f97316" strokeWidth="0.95" opacity="0.8" />
        )}
        {ringColor === 'white' && (
          <circle cx="0" cy="0" r={r + 2.0} fill="none" stroke="#64748b" strokeWidth="0.6" opacity="0.45" />
        )}

        {/* Physical 3D cast shadow of the knob pot */}
        <circle cx="0" cy="1" r={r} fill="#050608" opacity="0.8" />

        {/* Outer skirt structure of the potentiometer cap */}
        <circle cx="0" cy="0" r={r} fill="#14171d" stroke="#0a0b0d" strokeWidth="0.4" />

        {/* Matte-finish dark body with concentric circular groove details */}
        <circle cx="0" cy="0" r={r * 0.85} fill="url(#knobCapGrad)" stroke="#111317" strokeWidth="0.15" />

        {/* Flat central circular insert cap */}
        <circle cx="0" cy="0" r={r * 0.65} fill="#0d0f12" />

        {/* Concentric inner highlight accent */}
        <circle cx="0" cy="0" r={r * 0.4} fill="none" stroke="#ffffff" strokeWidth="0.2" opacity="0.08" />

        {/* Razor-sharp white physical pointer line extending perfectly from near center to edge */}
        <line
          x1="0"
          y1="-0.4"
          x2="0"
          y2={-r + 0.3}
          stroke="#ffffff"
          strokeWidth="0.85"
          strokeLinecap="round"
          transform={`rotate(${valueRotation})`}
        />
      </InteractiveZone>

      {/* Screen Printed Labels designed with premium typography spacing */}
      {label && (
        <text 
          x="0" 
          y={labelY !== undefined ? labelY : (r + 7.2)} 
          fill="#9ea3b0" 
          fontSize="3.3" 
          fontFamily="sans-serif" 
          fontWeight="bold" 
          textAnchor="middle" 
          letterSpacing="0.12"
        >
          {label}
        </text>
      )}
      {subLabel && (
        <text 
          x="0" 
          y={labelY !== undefined ? (labelY + 3.8) : (r + 11.2)} 
          fill="#f59e0b" 
          fontSize="2.9" 
          fontFamily="sans-serif" 
          fontWeight="bold" 
          textAnchor="middle" 
          opacity="0.95"
        >
          {subLabel}
        </text>
      )}
    </g>
  );
};

// Custom scale vertical Sequencer pad component
const SequencerPad = ({
  id,
  index,
  cx,
  cy,
  activeId,
  mode,
  onInteract,
  label,
  subLabel,
}: {
  id: ControlId;
  index: number;
  cx: number;
  cy: number;
  activeId: string | null;
  mode: AppMode;
  onInteract: (id: string) => void;
  label?: string;
  subLabel?: string;
}) => {
  const active = activeId === id;
  const isShiftMode = mode === AppMode.SHIFT;

  // Real static rhythm step pattern light representation showing interactive running states
  const isLitInPattern = [0, 1, 2, 4, 6, 8, 9, 10, 11, 12, 13, 15].includes(index);
  const glow = active || isLitInPattern;

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <InteractiveZone
        isActive={active}
        isDimmed={false}
        onClick={() => onInteract(id)}
        r={11}
      >
        {/* Pad chassis cut-out recess */}
        <rect x="-5.5" y="-9.25" width="11" height="18.5" rx="1.5" fill="#000" opacity="0.6" />

        {/* Main translucent pad rubber base */}
        <rect 
          x="-4.75" 
          y="-8.5" 
          width="9.5" 
          height="17" 
          rx="1" 
          fill={active ? "#434955" : "#1e2128"} 
          stroke={active ? "#ff7c24" : "#3b404c"} 
          strokeWidth="0.8" 
        />

        {/* Glowing Orange backlighting strip in center */}
        {glow && (
          <rect x="-1.4" y="-6.8" width="2.8" height="13.6" rx="0.8" fill="#ff5e00" opacity="0.25" />
        )}
        <rect 
          x="-0.7" 
          y="-6.25" 
          width="1.4" 
          height="12.5" 
          rx="0.3" 
          fill={glow ? "#ff5e00" : "#301305"} 
          opacity={glow ? 1 : 0.35} 
        />
        
        {/* Pad indicator index number */}
        <text x="0" y="5" fill={glow ? "#ffaa55" : "#656d7c"} fontSize="3.6" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
          {index + 1}
        </text>
      </InteractiveZone>
      
      {/* Dynamic Key Labels for manual navigation and parameters */}
      {label && (
        <text x="0" y="15" fill="#9ca3af" fontSize="3.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" letterSpacing="0.1">
          {label}
        </text>
      )}
      {subLabel && (
        <text x="0" y="20" fill="#f59e0b" fontSize="3.5" fontFamily="sans-serif" fontWeight="900" textAnchor="middle" opacity="0.95">
          {subLabel}
        </text>
      )}
    </g>
  );
};

export const S1Faceplate: React.FC<S1FaceplateProps> = ({ activeId, onInteract, mode }) => {
  const W = 361;
  const H = 199;

  return (
    <div className="relative w-full aspect-[361/199] shadow-2xl rounded-2xl">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full rounded-2xl bg-[#090b0e] overflow-hidden select-none">
        
        {/* Definitions for textures and gradients */}
        <defs>
          <radialGradient id="knobCapGrad" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
            <stop offset="0%" stopColor="#414755" />
            <stop offset="65%" stopColor="#252a35" />
            <stop offset="100%" stopColor="#111317" />
          </radialGradient>
          
          <radialGradient id="metalHole" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#08080a" />
            <stop offset="70%" stopColor="#15181e" />
            <stop offset="100%" stopColor="#2b2f3a" />
          </radialGradient>

          <linearGradient id="btnGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#434956" />
            <stop offset="100%" stopColor="#1c1f26" />
          </linearGradient>
        </defs>

        {/* Chassis Body Base Plate with elegant textured bezel highlights */}
        <rect x="2" y="2" width="357" height="195" rx="10" fill="#14161a" stroke="#000000" strokeWidth="2.5" />
        <rect x="4" y="4" width="353" height="191" rx="8" fill="#101215" stroke="#2c3039" strokeWidth="0.8" />
        
        {/* Screen Printed Layout Section Panels */}
        {/* Inside Plate Border - Synthesis Engine controls area */}
        <rect x="8" y="30" width="345" height="98" rx="4" fill="#0b0d10" stroke="#1f232d" strokeWidth="0.8" />

        {/* Branding & Model Name Header Row */}
        <text x="15" y="15" fill="#ffffff" fontFamily="sans-serif" fontSize="10.5" fontWeight="950" letterSpacing="0.8">Roland</text>
        <text x="15" y="24" fill="#8d97a5" fontFamily="monospace" fontSize="6.2" fontWeight="bold" letterSpacing="1.2">S-1</text>

        {/* Charging Status LED */}
        <circle cx="152" cy="11.5" r="1.5" fill="#22c55e" />
        <text x="159" y="14" fill="#64748b" fontFamily="sans-serif" fontSize="4.2" fontWeight="950" letterSpacing="0.2">CHARGE</text>

        {/* TOP PANEL: 3.5mm Metallic Jack Plugs (In, Sync, Out, Mix, Headphones) */}
        {/* Sync panel plugs */}
        <g transform="translate(198, 12)">
          <circle cx="0" cy="0" r="4.2" fill="url(#metalHole)" stroke="#374151" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="2.5" fill="#000" stroke="#1f2937" strokeWidth="0.5" />
          <circle cx="0" cy="0" r="1.5" fill="#000" />
        </g>
        <g transform="translate(222, 12)">
          <circle cx="0" cy="0" r="4.2" fill="url(#metalHole)" stroke="#374151" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="2.5" fill="#000" stroke="#1f2937" strokeWidth="0.5" />
          <circle cx="0" cy="0" r="1.5" fill="#000" />
        </g>
        <text x="210" y="23" fill="#64748b" fontSize="4.2" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">IN-SYNC-OUT</text>

        {/* Mix panel plugs */}
        <g transform="translate(250, 12)">
          <circle cx="0" cy="0" r="4.2" fill="url(#metalHole)" stroke="#374151" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="2.5" fill="#000" stroke="#1f2937" strokeWidth="0.5" />
          <circle cx="0" cy="0" r="1.5" fill="#000" />
        </g>
        <g transform="translate(274, 12)">
          <circle cx="0" cy="0" r="4.2" fill="url(#metalHole)" stroke="#374151" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="2.5" fill="#000" stroke="#1f2937" strokeWidth="0.5" />
          <circle cx="0" cy="0" r="1.5" fill="#000" />
        </g>
        <text x="262" y="23" fill="#64748b" fontSize="4.2" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">IN-MIX-OUT</text>

        {/* Headphones Plug */}
        <g transform="translate(302, 12)">
          <circle cx="0" cy="0" r="4.2" fill="url(#metalHole)" stroke="#374151" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="2.5" fill="#000" stroke="#1f2937" strokeWidth="0.5" />
          <circle cx="0" cy="0" r="1.5" fill="#000" />
        </g>
        {/* Premium, high-fidelity miniature headphone icon printed to the right of the jack */}
        <g transform="translate(315, 12)" opacity="0.8">
          {/* Headband Arch */}
          <path d="M-2.5,-1 A2.5,2.5 0 0,1 2.5,-1" stroke="#64748b" strokeWidth="0.7" fill="none" strokeLinecap="round" />
          {/* Left Earmuff */}
          <rect x="-3.1" y="-1" width="0.8" height="2.2" rx="0.3" fill="#64748b" />
          {/* Right Earmuff */}
          <rect x="2.3" y="-1" width="0.8" height="2.2" rx="0.3" fill="#64748b" />
        </g>
        <text x="334" y="23" fill="#64748b" fontSize="4.2" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">VOLUME</text>

        {/* PANEL DIVISION VERTICAL & HORIZONTAL GRAPHICS */}
        {/* Divider 1: LFO / OSC Divider */}
        <line x1="130" y1="30" x2="130" y2="101" stroke="#232732" strokeWidth="0.6" />
        {/* Divider 2: OSC / FILTER Divider */}
        <line x1="241" y1="30" x2="241" y2="101" stroke="#232732" strokeWidth="0.6" />
        {/* Divider 3: FILTER / EFX Divider */}
        <line x1="316" y1="30" x2="316" y2="101" stroke="#232732" strokeWidth="0.6" />
        {/* Horizontal Envelope divider line */}
        <line x1="130" y1="101" x2="316" y2="101" stroke="#232732" strokeWidth="0.6" />

        {/* Synthesis Panel Section Labels */}
        <text x="112" y="38" fill="#9ea3b0" fontSize="4.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" letterSpacing="0.4">LFO</text>
        <text x="185.5" y="38" fill="#9ea3b0" fontSize="4.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" letterSpacing="0.4">OSCILLATOR</text>
        <text x="278.5" y="38" fill="#9ea3b0" fontSize="4.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" letterSpacing="0.4">FILTER</text>
        <text x="334" y="38" fill="#9ea3b0" fontSize="4.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" letterSpacing="0.4">EFX</text>
        
        {/* Envelope Bracket labels (split to avoid drawing bracket line on top of "ENV" text) */}
        <text x="241" y="106" fill="#9ea3b0" fontSize="4.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" letterSpacing="0.4">ENV</text>
        <path d="M184,107 L184,104 L228,104" stroke="#252a36" strokeWidth="0.6" fill="none"/>
        <path d="M254,104 L298,104 L298,107" stroke="#252a36" strokeWidth="0.6" fill="none"/>

        {/* === MAIN 7-SEGMENT LED DISPLAY WINDOW === */}
        <rect x="21" y="44" width="59" height="29" rx="2" fill="#1b0303" stroke="#2d333e" strokeWidth="0.8" />
        {/* Faint background LED segment outlines */}
        <text x="50.5" y="62.5" fill="#310404" fontFamily="'JetBrains Mono', monospace" fontSize="10.5" fontWeight="950" letterSpacing="1.5" textAnchor="middle" opacity="0.8">888</text>
        
        {/* Active glowing display value */}
        <g transform="translate(50.5, 58.5)">
          <InteractiveZone 
            isActive={activeId === ControlId.DISPLAY}
            isDimmed={false}
            onClick={() => onInteract(ControlId.DISPLAY)}
            r={14}
          >
            <text 
              x="0" 
              y="4" 
              fill="#ff2020" 
              fontFamily="'JetBrains Mono', monospace" 
              fontSize="10.5" 
              fontWeight="950" 
              letterSpacing="1.5" 
              textAnchor="middle"
            >
              128
            </text>
          </InteractiveZone>
        </g>

        {/* Play/Record Buttons Graphic Below Tempo */}
        <g transform="translate(31, 112.5)">
          <InteractiveZone
            isActive={false}
            isDimmed={false}
            onClick={() => onInteract(ControlId.KNOB_TEMPO)}
            r={9}
          >
            {/* Play Button Base */}
            <rect x="-8.5" y="-4.75" width="17" height="9.5" rx="1.5" fill="url(#btnGrad)" stroke="#3e4554" strokeWidth="0.5" />
            {/* Green Play Triangle */}
            <polygon points="-2,-1.75 3,0 -2,1.75" fill="#22c55e" />
          </InteractiveZone>
        </g>
        <g transform="translate(66, 112.5)">
          <InteractiveZone
            isActive={false}
            isDimmed={false}
            onClick={() => onInteract(ControlId.KNOB_TEMPO)}
            r={9}
          >
            {/* Rec Button Base */}
            <rect x="-8.5" y="-4.75" width="17" height="9.5" rx="1.5" fill="url(#btnGrad)" stroke="#3e4554" strokeWidth="0.5" />
            {/* Red Record Circle symbol */}
            <circle cx="0" cy="0" r="2.2" fill="#ef4444" />
          </InteractiveZone>
        </g>

        {/* === RENDERING ALL SYNTHESIS CONTROLS / KNOBS === */}
        {/* Volume Knob */}
        <S1Knob 
          id={ControlId.KNOB_VOL}
          cx={334} cy={13}
          r={4.2}
          onInteract={onInteract}
          activeId={activeId}
          valueRotation={45}
        />

        {/* Tempo Knob */}
        <S1Knob 
          id={ControlId.KNOB_TEMPO}
          cx={51} cy={86}
          r={7.2}
          onInteract={onInteract}
          activeId={activeId}
          label="TEMPO / VALUE"
          labelY={14.8}
          valueRotation={10}
        />

        {/* COLUMN 1 - LFO at cx = 112 */}
        <S1Knob 
          id={ControlId.KNOB_LFO_RATE}
          cx={112} cy={52}
          onInteract={onInteract}
          activeId={activeId}
          label="RATE"
          valueRotation={90}
        />
        <S1Knob 
          id={ControlId.KNOB_OSC_WAVE}
          cx={112} cy={83}
          onInteract={onInteract}
          activeId={activeId}
          label="WAVE FORM"
          valueRotation={-60}
        />
        {/* 6 Visual Waveform selector icons stacked next to the Waveform knob */}
        <g opacity="0.65" strokeWidth="0.45" fill="none" stroke="#6b7280" transform="translate(94, 71)">
          {/* Sine */}
          <path d="M0,2 Q1.5,0 3,2 T6,2" />
          {/* Triangle */}
          <path d="M0,6 L2.5,4 L5,6" />
          {/* Saw */}
          <path d="M0,10 L4,7 L4,10 L6,10" />
          {/* Square */}
          <path d="M0,14 L1.5,14 L1.5,12 L4.5,12 L4.5,14 L6,14" />
          {/* Random / Noise icons indicator circles */}
          <text x="3" y="19" fontSize="2.8" stroke="none" fill="#6b7280" textAnchor="middle" fontWeight="bold">RND</text>
          <text x="3" y="23" fontSize="2.8" stroke="none" fill="#6b7280" textAnchor="middle" fontWeight="bold">NSE</text>
        </g>

        {/* COLUMN 2 - OSC Col 1 (RANGE / LFO) at cx = 148 */}
        <S1Knob 
          id={ControlId.KNOB_OSC_CHOP}
          cx={148} cy={52}
          onInteract={onInteract}
          activeId={activeId}
          label="RANGE"
          valueRotation={0}
        />
        {/* Accurate circular text prints for Range choices */}
        <g opacity="0.5" fill="#a1a1aa" fontSize="3" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">
          <text x="135" y="49">16'</text>
          <text x="141" y="41">8'</text>
          <text x="155" y="41">4'</text>
          <text x="161" y="49">2'</text>
          <text x="161" y="59">64'</text>
          <text x="135" y="59">32'</text>
        </g>

        <S1Knob 
          id={ControlId.KNOB_LFO_PITCH}
          cx={148} cy={83}
          onInteract={onInteract}
          activeId={activeId}
          label="LFO"
          valueRotation={-90}
        />
        
        {/* COLUMN 3 - OSC Col 2 (COLOR / SUB) with GREEN ident rings at cx = 184 */}
        <S1Knob 
          id={ControlId.KNOB_OSC_COLOR}
          cx={184} cy={52}
          ringColor="green"
          onInteract={onInteract}
          activeId={activeId}
          label="COLOR"
          labelY={17.5}
          valueRotation={-20}
        />
        {/* Pulse wave visual symbol under square waves color knob */}
        <g opacity="0.5" strokeWidth="0.5" fill="none" stroke="#10b981" transform="translate(181, 60.5)">
          <path d="M0,1.5 L1.5,1.5 L1.5,0 L4.5,0 L4.5,1.5 L6,1.5" />
        </g>

        <S1Knob 
          id={ControlId.KNOB_OSC_CHOP} 
          cx={184} cy={83}
          ringColor="green"
          onInteract={onInteract}
          activeId={activeId}
          label="SUB"
          valueRotation={120}
        />

        {/* COLUMN 4 - OSC Col 3 (DETUNE / NOISE) with GREEN ident rings at cx = 220 */}
        <S1Knob 
          id={ControlId.KNOB_OSC_COLOR} 
          cx={220} cy={52}
          ringColor="green"
          onInteract={onInteract}
          activeId={activeId}
          label="PWM/DETUNE"
          labelY={17.5}
          valueRotation={30}
        />
        {/* Sawtooth visual waves symbol under saw waves color / detune knob */}
        <g opacity="0.5" strokeWidth="0.5" fill="none" stroke="#10b981" transform="translate(217, 60.5)">
          <path d="M0,1.5 L2.5,0.2 L2.5,1.5 L5,0.2 L5,1.5" />
        </g>

        <S1Knob 
          id={ControlId.KNOB_NOISE} 
          cx={220} cy={83}
          ringColor="green"
          onInteract={onInteract}
          activeId={activeId}
          label="NOISE"
          valueRotation={-110}
        />

        {/* COLUMN 5 - FILTER Col 1 (FREQ / LFO) with ORANGE ident rings at cx = 262 */}
        <S1Knob 
          id={ControlId.KNOB_FLT_CUTOFF}
          cx={262} cy={52}
          ringColor="orange"
          onInteract={onInteract}
          activeId={activeId}
          label="FREQ"
          valueRotation={15}
        />
        <S1Knob 
          id={ControlId.KNOB_LFO_FILTER} 
          cx={262} cy={83}
          onInteract={onInteract}
          activeId={activeId}
          label="LFO"
          valueRotation={-45}
        />

        {/* COLUMN 6 - FILTER Col 2 (RESO / ENV) with ORANGE ident rings at cx = 298 */}
        <S1Knob 
          id={ControlId.KNOB_FLT_RES}
          cx={298} cy={52}
          ringColor="orange"
          onInteract={onInteract}
          activeId={activeId}
          label="RESO"
          valueRotation={-60}
        />
        <S1Knob 
          id={ControlId.KNOB_FLT_ENV} 
          cx={298} cy={83}
          ringColor="orange"
          onInteract={onInteract}
          activeId={activeId}
          label="ENV"
          valueRotation={80}
        />

        {/* BOTTOM ROW ENVELOPES (ENV A, D, S, R) at cy = 112.5 */}
        <S1Knob 
          id={ControlId.KNOB_ENV_A}
          cx={184} cy={112.5}
          onInteract={onInteract}
          activeId={activeId}
          valueRotation={-120}
        />
        <S1Knob 
          id={ControlId.KNOB_ENV_D}
          cx={220} cy={112.5}
          onInteract={onInteract}
          activeId={activeId}
          valueRotation={60}
        />
        <S1Knob 
          id={ControlId.KNOB_ENV_S}
          cx={262} cy={112.5}
          onInteract={onInteract}
          activeId={activeId}
          valueRotation={130}
        />
        <S1Knob 
          id={ControlId.KNOB_ENV_R}
          cx={298} cy={112.5}
          onInteract={onInteract}
          activeId={activeId}
          valueRotation={-45}
        />

        {/* COLUMN 7 - EFX (DELAY / REVERB) at cx = 334 */}
        <S1Knob 
          id={ControlId.KNOB_FX_DELAY}
          cx={334} cy={52}
          onInteract={onInteract}
          activeId={activeId}
          label="DELAY"
          valueRotation={-135}
        />
        <S1Knob 
          id={ControlId.KNOB_FX_REVERB}
          cx={334} cy={83}
          onInteract={onInteract}
          activeId={activeId}
          label="REVERB"
          valueRotation={-135}
        />

        {/* === INTERACTIVE MIDDLE-BOTTOM BUTTON ROW === */}
        {/* 1. Shift Button (Centered at cx = 31 cy = 140) */}
        <g transform="translate(31, 140)">
          <InteractiveZone
            isActive={activeId === ControlId.BTN_SHIFT}
            isDimmed={false}
            onClick={() => onInteract(ControlId.BTN_SHIFT)}
            r={16}
          >
            {/* Shift Base Plate key */}
            <rect x="-8.5" y="-5" width="17" height="10" rx="1.5" fill={mode === AppMode.SHIFT ? "#f97316" : "url(#btnGrad)"} stroke={mode === AppMode.SHIFT ? "#ff8c00" : "#4b5563"} strokeWidth="0.8" />
            <text x="0" y="1.5" fill="#ffffff" fontSize="4.2" fontFamily="sans-serif" textAnchor="middle" fontWeight="950" letterSpacing="0.1">SHIFT</text>
          </InteractiveZone>
        </g>

        {/* 2. OCTAVE Keys */}
        <g transform="translate(57, 140)">
          <InteractiveZone
            isActive={false}
            isDimmed={false}
            onClick={() => onInteract(ControlId.KNOB_TEMPO)}
            r={10}
          >
            <rect x="-4.75" y="-5" width="9.5" height="10" rx="1.5" fill="url(#btnGrad)" stroke="#4b5563" strokeWidth="0.8" />
            <text x="0" y="1.5" fill="#94a3b8" fontSize="3.8" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">OCT-</text>
          </InteractiveZone>
        </g>
        <g transform="translate(77.5, 140)">
          <InteractiveZone
            isActive={false}
            isDimmed={false}
            onClick={() => onInteract(ControlId.KNOB_TEMPO)}
            r={10}
          >
            <rect x="-4.75" y="-5" width="9.5" height="10" rx="1.5" fill="url(#btnGrad)" stroke="#4b5563" strokeWidth="0.8" />
            <text x="0" y="1.5" fill="#94a3b8" fontSize="3.8" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">OCT+</text>
          </InteractiveZone>
        </g>

        {/* 3. PATTERN and STEP Menu keys */}
        {/* PATTERN Button */}
        <g transform="translate(112, 112.5)">
          <InteractiveZone
            isActive={false}
            isDimmed={false}
            onClick={() => onInteract(ControlId.KNOB_TEMPO)}
            r={10}
          >
            <rect x="-8.5" y="-4.75" width="17" height="9.5" rx="1.5" fill="url(#btnGrad)" stroke="#525c6d" strokeWidth="0.8" />
            <text x="0" y="1.3" fill="#94a3b8" fontSize="3.4" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold" letterSpacing="0.1">PATTERN</text>
          </InteractiveZone>
        </g>

        {/* STEP Button (Corrected to be a single, elegant black button with an orange border) */}
        <g transform="translate(148, 112.5)">
          <InteractiveZone
            isActive={false}
            isDimmed={false}
            onClick={() => onInteract(ControlId.KNOB_TEMPO)}
            r={10}
          >
            <rect x="-8.5" y="-4.75" width="17" height="9.5" rx="1.5" fill="url(#btnGrad)" stroke="#f97316" strokeWidth="0.95" />
            <text x="0" y="1.3" fill="#f97316" fontSize="3.4" fontFamily="sans-serif" textAnchor="middle" fontWeight="950" letterSpacing="0.12">STEP</text>
          </InteractiveZone>
        </g>

        {/* 4. Sequencer Mode Option Parameter Keys (Middle Row) */}
        {/* OSC parameter bracket group */}
        <g transform="translate(118.5, 140)">
          <rect x="-4.75" y="-5" width="9.5" height="10" rx="1.5" fill="url(#btnGrad)" stroke="#4b5563" strokeWidth="0.8" />
          <text x="0" y="-1.0" fill="#94a3b8" fontSize="2.3" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">PWM</text>
          <text x="0" y="2.6" fill="#94a3b8" fontSize="2.0" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">DEPTH</text>
        </g>
        <g transform="translate(139, 140)">
          <rect x="-4.75" y="-5" width="9.5" height="10" rx="1.5" fill="url(#btnGrad)" stroke="#4b5563" strokeWidth="0.8" />
          <text x="0" y="-1.0" fill="#94a3b8" fontSize="2.3" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">PWM</text>
          <text x="0" y="2.6" fill="#94a3b8" fontSize="2.0" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">SRC</text>
        </g>
        <g transform="translate(159.5, 140)">
          <rect x="-4.75" y="-5" width="9.5" height="10" rx="1.5" fill="url(#btnGrad)" stroke="#4b5563" strokeWidth="0.8" />
          <text x="0" y="-1.0" fill="#94a3b8" fontSize="2.3" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">SUB</text>
          <text x="0" y="2.6" fill="#94a3b8" fontSize="2.0" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">OCT</text>
        </g>
        {/* Green brackets and subtexts printed for OSC parameters */}
        <path d="M114,146.5 L114,149.5 L164,149.5 L164,146.5" stroke="#10b981" strokeWidth="0.55" fill="none"/>
        <text x="139" y="154.5" fill="#10b981" fontSize="3.2" fontFamily="sans-serif" textAnchor="middle" fontWeight="black" letterSpacing="0.2">OSC</text>

        {/* ENV parameter bracket group */}
        <g transform="translate(200, 140)">
          <rect x="-4.75" y="-5" width="9.5" height="10" rx="1.5" fill="url(#btnGrad)" stroke="#4b5563" strokeWidth="0.8" />
          <text x="0" y="-1.0" fill="#94a3b8" fontSize="2.3" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">ENV</text>
          <text x="0" y="2.6" fill="#94a3b8" fontSize="2.0" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">TRG</text>
        </g>
        <g transform="translate(220.5, 140)">
          <rect x="-4.75" y="-5" width="9.5" height="10" rx="1.5" fill="url(#btnGrad)" stroke="#4b5563" strokeWidth="0.8" />
          <text x="0" y="1.4" fill="#94a3b8" fontSize="2.8" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">AMP</text>
        </g>
        {/* Green brackets and subtexts printed for ENV parameters */}
        <path d="M195.5,146.5 L195.5,149.5 M225,146.5 L225,149.5 M195.5,149.5 L225,149.5" stroke="#10b981" strokeWidth="0.55" fill="none"/>
        <text x="210.25" y="154.5" fill="#10b981" fontSize="3.2" fontFamily="sans-serif" textAnchor="middle" fontWeight="black" letterSpacing="0.2">ENV</text>

        {/* VOICE parameter bracket group */}
        <g transform="translate(261.5, 140)">
          <rect x="-4.75" y="-5" width="9.5" height="10" rx="1.5" fill="url(#btnGrad)" stroke="#4b5563" strokeWidth="0.8" />
          <text x="0" y="1.5" fill="#94a3b8" fontSize="3.2" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">POLY</text>
        </g>
        <g transform="translate(282, 140)">
          <rect x="-4.75" y="-5" width="9.5" height="10" rx="1.5" fill="url(#btnGrad)" stroke="#4b5563" strokeWidth="0.8" />
          <text x="0" y="-1.0" fill="#94a3b8" fontSize="2.3" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">PORTA</text>
          <text x="0" y="2.6" fill="#94a3b8" fontSize="2.0" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">ON</text>
        </g>
        <g transform="translate(302.5, 140)">
          <rect x="-4.75" y="-5" width="9.5" height="10" rx="1.5" fill="url(#btnGrad)" stroke="#4b5563" strokeWidth="0.8" />
          <text x="0" y="-1.0" fill="#94a3b8" fontSize="2.3" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">PORTA</text>
          <text x="0" y="2.6" fill="#94a3b8" fontSize="2.0" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">TIME</text>
        </g>
        {/* Orange brackets and subtexts printed for Voice/Portamento parameters */}
        <path d="M257,146.5 L257,149.5 L307,149.5 L307,146.5" stroke="#f97316" strokeWidth="0.55" fill="none"/>
        <text x="282" y="154.5" fill="#f97316" fontSize="3.2" fontFamily="sans-serif" textAnchor="middle" fontWeight="black" letterSpacing="0.2">PORTAMENTO</text>

        {/* 5. Hold/Manual buttons (Far Right) */}
        {/* D-MOTION Button (Corrected to be single line label on capital cap) */}
        <g transform="translate(334, 112.5)">
          <InteractiveZone
            isActive={false}
            isDimmed={false}
            onClick={() => onInteract(ControlId.KNOB_TEMPO)}
            r={10}
          >
            <rect x="-8.5" y="-4.75" width="17" height="9.5" rx="1.5" fill="url(#btnGrad)" stroke="#525c6d" strokeWidth="0.8" />
            <text x="0" y="1.3" fill="#94a3b8" fontSize="2.7" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold" letterSpacing="0.05">D-MOTION</text>
          </InteractiveZone>
        </g>
        {/* Panel label below HOLD button: MANUAL */}
        <text x="334" y="154.5" fill="#9ca3af" fontSize="3.3" fontFamily="sans-serif" fontWeight="950" textAnchor="middle" letterSpacing="0.1">MANUAL</text>
        <g transform="translate(334, 140)">
          <rect x="-8.5" y="-5" width="17" height="10" rx="1.5" fill="url(#btnGrad)" stroke="#4b5563" strokeWidth="0.8" />
          <text x="0" y="1.5" fill="#ffffff" fontSize="3.8" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">HOLD</text>
        </g>

        {/* === UNIFIED BOTTOM MIDDLE ROW TEXT LABELS === */}
        {/* Perfectly leveled high contrast text rows that won't clip panels or margins */}
        <text x="112" y="124.0" fill="#9ea3af" fontSize="3.1" fontFamily="sans-serif" fontWeight="950" textAnchor="middle" letterSpacing="0.1">STEP LOOP</text>
        <text x="148" y="124.0" fill="#9ea3af" fontSize="3.1" fontFamily="sans-serif" fontWeight="950" textAnchor="middle" letterSpacing="0.1">KEY TRANSPOSE</text>
        <text x="184" y="124.0" fill="#9ea3af" fontSize="3.1" fontFamily="sans-serif" fontWeight="950" textAnchor="middle" letterSpacing="0.1">ATTACK</text>
        <text x="220" y="124.0" fill="#9ea3af" fontSize="3.1" fontFamily="sans-serif" fontWeight="950" textAnchor="middle" letterSpacing="0.1">DECAY</text>
        <text x="262" y="124.0" fill="#9ea3af" fontSize="3.1" fontFamily="sans-serif" fontWeight="950" textAnchor="middle" letterSpacing="0.1">SUSTAIN</text>
        <text x="298" y="124.0" fill="#9ea3af" fontSize="3.1" fontFamily="sans-serif" fontWeight="950" textAnchor="middle" letterSpacing="0.1">RELEASE</text>
        <text x="334" y="124.0" fill="#9ea3af" fontSize="3.1" fontFamily="sans-serif" fontWeight="950" textAnchor="middle" letterSpacing="0.1">DESTINATION</text>


        {/* === STEP SEQUENCER KEYBOARD BUTTONS ROW (1-16) === */}
        {/* Center Y = 168 for exact horizontal alignments of pads, labeled underneath */}
        <SequencerPad id={ControlId.PAD_1} index={0} cx={26.5} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="EXIT" subLabel=" " />
        <SequencerPad id={ControlId.PAD_2} index={1} cx={47.0} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="ENTER" subLabel=" " />
        <SequencerPad id={ControlId.PAD_3} index={2} cx={67.5} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="SHUFFLE" subLabel=" " />
        <SequencerPad id={ControlId.PAD_4} index={3} cx={88.0} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="LAST" subLabel=" " />
        <SequencerPad id={ControlId.PAD_5} index={4} cx={108.5} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="DRAW" subLabel=" " />
        <SequencerPad id={ControlId.PAD_6} index={5} cx={129.0} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="CHOP" subLabel=" " />
        <SequencerPad id={ControlId.PAD_7} index={6} cx={149.5} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="FILTER" subLabel="KYBD" />
        <SequencerPad id={ControlId.PAD_8} index={7} cx={170.0} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="ON" subLabel=" " />
        <SequencerPad id={ControlId.PAD_9} index={8} cx={190.5} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="TYPE" subLabel=" " />
        <SequencerPad id={ControlId.PAD_10} index={9} cx={211.0} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="RATE" subLabel=" " />
        <SequencerPad id={ControlId.PAD_11} index={10} cx={231.5} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="NOTE" subLabel=" " />
        <SequencerPad id={ControlId.PAD_12} index={11} cx={252.0} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="CLEAR" subLabel="MOTION" />
        <SequencerPad id={ControlId.PAD_13} index={12} cx={272.5} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="DELAY" subLabel=" " />
        <SequencerPad id={ControlId.PAD_14} index={13} cx={293.0} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="REVERB" subLabel=" " />
        <SequencerPad id={ControlId.PAD_15} index={14} cx={313.5} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="MENU" subLabel="MIDI" />
        <SequencerPad id={ControlId.PAD_16} index={15} cx={334.0} cy={168} activeId={activeId} mode={mode} onInteract={onInteract} label="WRITE" subLabel=" " />

        {/* Bottom panel bracket under OSC (Pads 5 & 6) */}
        <path d="M104,185 L104,187 L133,187 L133,185" stroke="#10b981" strokeWidth="0.55" fill="none"/>
        <text x="118.5" y="192" fill="#10b981" fontSize="3.1" fontFamily="sans-serif" fontWeight="black" textAnchor="middle" letterSpacing="0.1">OSC</text>

        {/* Bottom panel bracket under ARPEGGIATOR (Pads 8, 9, 10, 11) */}
        <path d="M166,185 L166,187 L235,187 L235,185" stroke="#f59e0b" strokeWidth="0.55" fill="none" />
        <text x="200.5" y="192" fill="#f59e0b" fontSize="3.1" fontFamily="sans-serif" fontWeight="950" textAnchor="middle" letterSpacing="0.1">ARPEGGIATOR</text>

      </svg>
    </div>
  );
};
