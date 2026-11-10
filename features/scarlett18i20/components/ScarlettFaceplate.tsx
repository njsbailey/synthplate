
import React from 'react';
import { ControlId, AppMode } from '../types';
import { InteractiveZone } from '../../../components/ui/PedalPrimitives';

interface ScarlettFaceplateProps {
  activeId: string | null;
  onInteract: (id: string) => void;
  mode: AppMode;
}

export const ScarlettFaceplate: React.FC<ScarlettFaceplateProps> = ({ activeId, onInteract }) => {
  const handleInteraction = (id: ControlId) => {
    onInteract(id);
  };

  const commonProps = (id: ControlId) => ({
    isActive: activeId === id,
    isDimmed: false,
    onClick: () => handleInteraction(id),
  });

  return (
    <div className="relative w-full aspect-[1600/150] shadow-2xl rounded">
      <svg viewBox="0 0 1600 150" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
            <linearGradient id="redCase" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#900000" />
                <stop offset="10%" stopColor="#d01010" />
                <stop offset="20%" stopColor="#a60000" />
                <stop offset="90%" stopColor="#700000" />
                <stop offset="100%" stopColor="#500000" />
            </linearGradient>

            <linearGradient id="matteBlack" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#353535" />
                <stop offset="100%" stopColor="#1a1a1a" />
            </linearGradient>

            <linearGradient id="glossBlack" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#111" />
                <stop offset="45%" stopColor="#000" />
                <stop offset="55%" stopColor="#000" />
                <stop offset="100%" stopColor="#151515" />
            </linearGradient>

            <radialGradient id="knobSurface" cx="50%" cy="50%" r="50%">
                <stop offset="70%" stopColor="#2a2a2a" />
                <stop offset="95%" stopColor="#000" />
                <stop offset="100%" stopColor="#111" />
            </radialGradient>

            <linearGradient id="btnMatte" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#444" />
                <stop offset="100%" stopColor="#222" />
            </linearGradient>

            <pattern id="micGrille" x="0" y="0" width="2" height="2" patternUnits="userSpaceOnUse">
                <rect width="2" height="2" fill="#222"/>
                <circle cx="1" cy="1" r="0.8" fill="#444" />
            </pattern>

            <style>
                {`
                .text-label { font-family: Arial, sans-serif; fill: #aaa; font-size: 9px; letter-spacing: 0.5px; pointer-events: none; }
                .text-sub { font-family: Arial, sans-serif; fill: #666; font-size: 7px; font-weight: bold; pointer-events: none; }
                .text-brand { font-family: Arial, sans-serif; fill: #fff; font-size: 14px; font-weight: bold; pointer-events: none; }
                .btn-circle { fill: url(#btnMatte); stroke: #000; stroke-width: 0.5; }
                .meter-segment { rx: 0.5px; }
                .jack-body { fill: #111; stroke: #444; stroke-width: 0.8; }
                .jack-silver { fill: #ccc; }
                `}
            </style>
        </defs>

        {/* 1. Rackmount Chassis */}
        <rect x="0" y="0" width="1600" height="150" rx="4" fill="url(#redCase)" />
        
        {/* 2. Faceplate Insert */}
        <rect x="4" y="4" width="1592" height="142" fill="url(#matteBlack)" />
        
        {/* 3. Glossy Screen Strip */}
        <rect x="650" y="4" width="300" height="142" fill="url(#glossBlack)" />
        
        {/* Dividers */}
        <line x1="648" y1="10" x2="648" y2="140" stroke="#555" strokeWidth="1" opacity="0.5" />
        <line x1="952" y1="10" x2="952" y2="140" stroke="#555" strokeWidth="1" opacity="0.5" />

        {/* === LEFT SECTION === */}
        
        {/* Inputs 1 & 2 */}
        <g transform="translate(130, 75)">
            <g transform="translate(-40, 0)">
                <InteractiveZone {...commonProps(ControlId.INPUT_JACK_1)} r={28}>
                    <circle cx="0" cy="0" r="28" className="jack-body" />
                    <circle cx="-10" cy="-9" r="2.5" className="jack-silver" />
                    <circle cx="10" cy="-9" r="2.5" className="jack-silver" />
                    <circle cx="0" cy="12" r="2.5" className="jack-silver" />
                    <circle cx="0" cy="0" r="9" fill="#000" stroke="#333" strokeWidth="0.5"/>
                    <path d="M -7 -32 L 7 -32 L 5 -25 L -5 -25 Z" fill="#222" stroke="#444" strokeWidth="0.5" />
                    <text x="0" y="-40" textAnchor="middle" className="text-sub">1</text>
                </InteractiveZone>
            </g>
            <g transform="translate(40, 0)">
                <InteractiveZone {...commonProps(ControlId.INPUT_JACK_2)} r={28}>
                    <circle cx="0" cy="0" r="28" className="jack-body" />
                    <circle cx="-10" cy="-9" r="2.5" className="jack-silver" />
                    <circle cx="10" cy="-9" r="2.5" className="jack-silver" />
                    <circle cx="0" cy="12" r="2.5" className="jack-silver" />
                    <circle cx="0" cy="0" r="9" fill="#000" stroke="#333" strokeWidth="0.5"/>
                    <path d="M -7 -32 L 7 -32 L 5 -25 L -5 -25 Z" fill="#222" stroke="#444" strokeWidth="0.5" />
                    <text x="0" y="-40" textAnchor="middle" className="text-sub">2</text>
                </InteractiveZone>
            </g>
            <text x="0" y="-55" textAnchor="middle" className="text-label">Inputs</text>
        </g>

        {/* Channel Select Buttons */}
        <g transform="translate(250, 75)">
             <text x="52" y="-55" textAnchor="middle" className="text-label">Select</text>
             <g transform="translate(0, -20)">
                 <g transform="translate(0,0)"><InteractiveZone {...commonProps(ControlId.BTN_SEL_1)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="24" textAnchor="middle" className="text-sub">1</text></InteractiveZone></g>
                 <g transform="translate(35,0)"><InteractiveZone {...commonProps(ControlId.BTN_SEL_2)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="24" textAnchor="middle" className="text-sub">2</text></InteractiveZone></g>
                 <g transform="translate(70,0)"><InteractiveZone {...commonProps(ControlId.BTN_SEL_3)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="24" textAnchor="middle" className="text-sub">3</text></InteractiveZone></g>
                 <g transform="translate(105,0)"><InteractiveZone {...commonProps(ControlId.BTN_SEL_4)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="24" textAnchor="middle" className="text-sub">4</text></InteractiveZone></g>
             </g>
             <g transform="translate(0, 20)">
                 <g transform="translate(0,0)"><InteractiveZone {...commonProps(ControlId.BTN_SEL_5)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="24" textAnchor="middle" className="text-sub">5</text></InteractiveZone></g>
                 <g transform="translate(35,0)"><InteractiveZone {...commonProps(ControlId.BTN_SEL_6)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="24" textAnchor="middle" className="text-sub">6</text></InteractiveZone></g>
                 <g transform="translate(70,0)"><InteractiveZone {...commonProps(ControlId.BTN_SEL_7)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="24" textAnchor="middle" className="text-sub">7</text></InteractiveZone></g>
                 <g transform="translate(105,0)"><InteractiveZone {...commonProps(ControlId.BTN_SEL_8)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="24" textAnchor="middle" className="text-sub">8</text></InteractiveZone></g>
             </g>
        </g>

        {/* Input Encoder */}
        <g transform="translate(445, 75)">
            <text x="0" y="-55" textAnchor="middle" className="text-label">Input</text>
            <InteractiveZone {...commonProps(ControlId.KNOB_INPUT)} r={40}>
                <circle cx="0" cy="0" r="38" fill="none" stroke="#000" strokeWidth="3" />
                <circle cx="0" cy="0" r="38" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="140 120" transform="rotate(135)" opacity="0.9" />
                <circle cx="0" cy="0" r="32" fill="url(#knobSurface)" stroke="#000" strokeWidth="1" />
            </InteractiveZone>
        </g>

        {/* Preamp Functions */}
        <g transform="translate(530, 75)">
            <g transform="translate(0, -20)">
                <g transform="translate(0,0)"><InteractiveZone {...commonProps(ControlId.BTN_LINK)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="-14" textAnchor="middle" className="text-label">Link</text></InteractiveZone></g>
                <g transform="translate(35,0)">
                    <InteractiveZone {...commonProps(ControlId.BTN_48V)} r={10}>
                        <circle cx="0" cy="0" r="9" className="btn-circle"/> 
                        <text x="0" y="-14" textAnchor="middle" className="text-label" fill="#f66">48V</text>
                        <circle cx="0" cy="0" r="2" fill="#f00"/>
                    </InteractiveZone>
                </g>
                <g transform="translate(70,0)"><InteractiveZone {...commonProps(ControlId.BTN_INST)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="-14" textAnchor="middle" className="text-label">Inst</text></InteractiveZone></g>
            </g>
            <g transform="translate(0, 20)">
                <g transform="translate(0,0)"><InteractiveZone {...commonProps(ControlId.BTN_AUTO)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="26" textAnchor="middle" className="text-label">Auto</text></InteractiveZone></g>
                <g transform="translate(35,0)"><InteractiveZone {...commonProps(ControlId.BTN_SAFE)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="26" textAnchor="middle" className="text-label">Safe</text></InteractiveZone></g>
                <g transform="translate(70,0)">
                    <InteractiveZone {...commonProps(ControlId.BTN_AIR)} r={10}>
                        <circle cx="0" cy="0" r="9" className="btn-circle"/> 
                        <text x="0" y="26" textAnchor="middle" className="text-label" fill="#fa0">Air</text>
                        <circle cx="0" cy="0" r="2" fill="#fa0"/>
                    </InteractiveZone>
                </g>
            </g>
        </g>

        {/* Screen/Meters */}
        <g transform="translate(800, 42)"> 
             <InteractiveZone {...commonProps(ControlId.METER_DISPLAY)} r={60}>
                {/* Hitbox */}
                <rect x="-80" y="0" width="160" height="70" fill="transparent" />
                
                <g id="meterStrip">
                    <rect x="0" y="0" width="4" height="66" fill="#222" opacity="0.8"/>
                    <rect x="0" y="0" width="4" height="3" fill="#f00" className="meter-segment" opacity="0.2"/>
                    <rect x="0" y="4" width="4" height="3" fill="#fa0" className="meter-segment" opacity="0.2"/>
                    <rect x="0" y="8" width="4" height="3" fill="#fa0" className="meter-segment" opacity="0.2"/>
                    <rect x="0" y="12" width="4" height="3" fill="#fa0" className="meter-segment" opacity="0.2"/>
                    <rect x="0" y="16" width="4" height="3" fill="#0f0" className="meter-segment"/>
                    <rect x="0" y="20" width="4" height="3" fill="#0f0" className="meter-segment"/>
                    <rect x="0" y="24" width="4" height="3" fill="#0f0" className="meter-segment"/>
                    <rect x="0" y="28" width="4" height="3" fill="#0f0" className="meter-segment"/>
                    <rect x="0" y="32" width="4" height="3" fill="#0f0" className="meter-segment"/>
                    <rect x="0" y="36" width="4" height="3" fill="#0f0" className="meter-segment"/>
                    <rect x="0" y="40" width="4" height="3" fill="#0f0" className="meter-segment"/>
                    <rect x="0" y="44" width="4" height="3" fill="#0f0" className="meter-segment"/>
                    <rect x="0" y="48" width="4" height="3" fill="#0f0" className="meter-segment"/>
                    <rect x="0" y="52" width="4" height="3" fill="#0f0" className="meter-segment"/>
                    <rect x="0" y="56" width="4" height="3" fill="#0f0" className="meter-segment"/>
                    <rect x="0" y="60" width="4" height="3" fill="#0f0" className="meter-segment"/>
                </g>

                <g transform="translate(-65,0)">
                    <use href="#meterStrip" x="0"/>   <text x="2" y="78" textAnchor="middle" className="text-sub">1</text>
                    <use href="#meterStrip" x="12"/>  <text x="14" y="78" textAnchor="middle" className="text-sub">2</text>
                    <use href="#meterStrip" x="24"/>  <text x="26" y="78" textAnchor="middle" className="text-sub">3</text>
                    <use href="#meterStrip" x="36"/>  <text x="38" y="78" textAnchor="middle" className="text-sub">4</text>
                    <use href="#meterStrip" x="48"/>  <text x="50" y="78" textAnchor="middle" className="text-sub">5</text>
                    <use href="#meterStrip" x="60"/>  <text x="62" y="78" textAnchor="middle" className="text-sub">6</text>
                    <use href="#meterStrip" x="72"/>  <text x="74" y="78" textAnchor="middle" className="text-sub">7</text>
                    <use href="#meterStrip" x="84"/>  <text x="86" y="78" textAnchor="middle" className="text-sub">8</text>
                    
                    <g transform="translate(108, 0)">
                        <use href="#meterStrip" x="0"/>
                        <use href="#meterStrip" x="12"/>
                        <text x="8" y="78" textAnchor="middle" className="text-sub">L R</text>
                        <text x="24" y="5" className="text-sub" fill="#fff">0</text>
                        <text x="24" y="21" className="text-sub">-12</text>
                        <text x="24" y="37" className="text-sub">-24</text>
                        <text x="24" y="53" className="text-sub">-42</text>
                    </g>
                </g>
            </InteractiveZone>
        </g>

        {/* Monitor & Talkback */}
        <g transform="translate(1030, 75)">
            <g transform="translate(0, -20)">
                <g transform="translate(0,0)"><InteractiveZone {...commonProps(ControlId.BTN_ALT)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="-14" textAnchor="middle" className="text-label">Alt</text></InteractiveZone></g>
                <g transform="translate(35,0)"><InteractiveZone {...commonProps(ControlId.BTN_DIM)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="-14" textAnchor="middle" className="text-label">Dim</text></InteractiveZone></g>
            </g>
            <g transform="translate(0, 20)">
                <g transform="translate(0,0)"><InteractiveZone {...commonProps(ControlId.BTN_MUTE)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="26" textAnchor="middle" className="text-label">Mute</text></InteractiveZone></g>
                <g transform="translate(35,0)"><InteractiveZone {...commonProps(ControlId.BTN_TALK)} r={10}><circle cx="0" cy="0" r="9" className="btn-circle"/> <text x="0" y="26" textAnchor="middle" className="text-label">Talk</text></InteractiveZone></g>
            </g>
            <g transform="translate(26, 38)">
                <rect x="0" y="0" width="18" height="6" rx="2" fill="url(#micGrille)" stroke="#333" />
            </g>
        </g>

        {/* Output Encoder */}
        <g transform="translate(1150, 75)">
            <text x="0" y="-55" textAnchor="middle" className="text-label">Output</text>
            <InteractiveZone {...commonProps(ControlId.KNOB_OUTPUT)} r={40}>
                <circle cx="0" cy="0" r="38" fill="none" stroke="#000" strokeWidth="3" />
                <circle cx="0" cy="0" r="38" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="140 120" transform="rotate(135)" opacity="0.9" />
                <circle cx="0" cy="0" r="32" fill="url(#knobSurface)" stroke="#000" strokeWidth="1" />
            </InteractiveZone>
            <text x="0" y="60" textAnchor="middle" className="text-brand">Scarlett <tspan fontWeight="normal" fill="#999">18i20</tspan></text>
        </g>

        {/* Headphones */}
        <g transform="translate(1350, 75)">
            <g transform="translate(-80, -35)">
                 <path d="M 0 0 L 10 0 L 10 6 L 0 6 Z" fill="#333" />
                 <circle cx="5" cy="3" r="1.5" fill="#fff" />
            </g>

            <g transform="translate(-30, -10)">
                <InteractiveZone {...commonProps(ControlId.KNOB_HP_1)} r={16}>
                    <circle cx="0" cy="0" r="14" fill="url(#knobSurface)" />
                    <circle cx="0" cy="0" r="14" fill="none" stroke="#0f0" strokeWidth="1.5" strokeDasharray="60 40" transform="rotate(135)" opacity="0.8"/>
                    <text x="0" y="26" textAnchor="middle" className="text-sub">1</text>
                    <circle cx="0" cy="40" r="8" fill="#000" stroke="#333" strokeWidth="1"/>
                </InteractiveZone>
            </g>
            
            <g transform="translate(30, -10)">
                <InteractiveZone {...commonProps(ControlId.KNOB_HP_2)} r={16}>
                    <circle cx="0" cy="0" r="14" fill="url(#knobSurface)" />
                    <circle cx="0" cy="0" r="14" fill="none" stroke="#0f0" strokeWidth="1.5" strokeDasharray="60 40" transform="rotate(135)" opacity="0.8"/>
                    <text x="0" y="26" textAnchor="middle" className="text-sub">2</text>
                    <circle cx="0" cy="40" r="8" fill="#000" stroke="#333" strokeWidth="1"/>
                </InteractiveZone>
            </g>
            
            <g transform="translate(100, 0)">
                <InteractiveZone {...commonProps(ControlId.SWITCH_POWER)} r={20}>
                    <rect x="-8" y="-12" width="16" height="24" rx="2" fill="#111" stroke="#444" strokeWidth="1" />
                    <path d="M -5 -6 L 5 -6 L 5 10 L -5 10 Z" fill="#222" />
                    <text x="0" y="22" textAnchor="middle" className="text-sub">I</text>
                </InteractiveZone>
            </g>
        </g>

      </svg>
    </div>
  );
};
