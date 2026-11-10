
import React from 'react';
import { ControlId, AppMode } from '../types';
import { InteractiveZone } from '../../../components/ui/PedalPrimitives';

interface DigitaktFaceplateProps {
  activeId: string | null;
  onInteract: (id: string) => void;
  mode: AppMode;
}

export const DigitaktFaceplate: React.FC<DigitaktFaceplateProps> = ({ activeId, onInteract, mode }) => {
  const W = 934;
  const H = 740;

  const handleInteraction = (id: ControlId) => {
    onInteract(id);
  };

  const commonProps = (id: ControlId) => ({
    isActive: activeId === id,
    isDimmed: false,
    onClick: () => handleInteraction(id),
  });

  return (
    <div className="relative w-full aspect-[934/740] shadow-2xl rounded-md">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full rounded-md overflow-hidden bg-[#1a1b1d]">
        <defs>
            <style>
            {`
                .bg-body { fill: #1a1b1d; }
                .bg-btn { fill: #222325; stroke: #0a0b0c; strokeWidth: 1; }
                .bg-func { fill: #c78110; stroke: #7c4f08; strokeWidth: 1; }
                .bg-knob { fill: #151617; stroke: #0a0b0c; strokeWidth: 1; }
                .bg-knob-face { fill: #2a2b2d; }
                .bg-screen-bezel { fill: #080809; stroke: #0e0f10; strokeWidth: 1; }
                .bg-oled { fill: #000000; }
                .bg-pad { fill: #151618; stroke: #0a0b0c; strokeWidth: 1; }
                .text-primary { fill: #dfe1e6; }
                .text-secondary { fill: #e1a22b; }
                .text-dim { fill: #a0a2a5; }
            `}
            </style>

            <g id="jack">
              <circle r="8.5" fill="#1b1c1e" stroke="#3c3d40" strokeWidth="1"/>
              <circle r="3.2" fill="#0c0c0d"/>
            </g>

            <g id="miniScrew">
              <circle r="6" fill="#2f3032" stroke="#1b1c1e" strokeWidth="1"/>
              <path d="M-3,0 L3,0 M0,-3 L0,3" stroke="#121315" strokeWidth="1.2" opacity="0.7"/>
            </g>

            <g id="knob">
              <circle r="26" className="bg-knob"/>
              <circle r="22" className="bg-knob-face"/>
              <rect x="-1" y="-20" width="2" height="10" rx="0.5" fill="#ffffff" opacity="0.8"/>
            </g>

            <g id="sqBtn">
              <rect x="-20.5" y="-17" width="41" height="34" rx="3" className="bg-btn"/>
            </g>

            <g id="wideBtn">
              <rect x="-30" y="-18" width="60" height="36" rx="4" className="bg-btn"/>
            </g>

            <g id="smBtn">
              <rect x="-22" y="-18" width="44" height="36" rx="4" className="bg-btn"/>
            </g>

            <g id="rectBtn">
              <rect x="-31" y="-20" width="62" height="40" rx="4" className="bg-btn"/>
            </g>

            <g id="pad">
              <rect x="-31.5" y="-26.5" width="63" height="53" rx="5" className="bg-pad"/>
            </g>
        </defs>

        {/* Main Body */}
        <rect x="10" y="10" width="914" height="720" rx="4" className="bg-body" stroke="#000" strokeWidth="1"/>

        {/* Panel Screws */}
        <g opacity="0.9" pointerEvents="none">
            <g transform="translate(35,35)"><use href="#miniScrew"/></g>
            <g transform="translate(899,35)"><use href="#miniScrew"/></g>
            <g transform="translate(35,705)"><use href="#miniScrew"/></g>
            <g transform="translate(467,705)"><use href="#miniScrew"/></g>
            <g transform="translate(899,705)"><use href="#miniScrew"/></g>
        </g>

        {/* Top I/O Section */}
        <g fontFamily="Helvetica, Arial, sans-serif" fontSize="10" fill="#a0a2a5" opacity="0.9">
            <InteractiveZone {...commonProps(ControlId.PORTS_AUDIO)} r={60}>
                <g transform="translate(90,35)">
                    <use href="#jack"/>
                    <path d="M-8,-2 C-8,-12 8,-12 8,-2" fill="none" stroke="#a0a2a5" strokeWidth="1" opacity="0.7"/>
                </g>
                <text x="170" y="25" textAnchor="middle">L ···· Out ···· R</text>
                <g transform="translate(130,35) scale(0.8)"><use href="#jack"/></g>
                <g transform="translate(210,35) scale(0.8)"><use href="#jack"/></g>
                <text x="290" y="25" textAnchor="middle">L ···· In ···· R</text>
                <g transform="translate(250,35) scale(0.8)"><use href="#jack"/></g>
                <g transform="translate(330,35) scale(0.8)"><use href="#jack"/></g>
            </InteractiveZone>

            <InteractiveZone {...commonProps(ControlId.PORTS_MIDI)} r={60}>
                <text x="410" y="25" textAnchor="middle">MIDI In</text>
                <g transform="translate(410,35) scale(0.8)"><use href="#jack"/></g>
                <text x="490" y="25" textAnchor="middle">MIDI Out</text>
                <g transform="translate(490,35) scale(0.8)"><use href="#jack"/></g>
                <text x="570" y="25" textAnchor="middle">MIDI Thru</text>
                <g transform="translate(570,35) scale(0.8)"><use href="#jack"/></g>
                <text x="650" y="25" textAnchor="middle">USB</text>
                <rect x="638" y="30" width="24" height="10" rx="2" fill="#0f1011" stroke="#3c3d40"/>
            </InteractiveZone>
        </g>
  
        {/* Main Panel Components */}
        <g transform="translate(0,40)">
            {/* Main and Level Knobs */}
            <g fontFamily="Helvetica, Arial, sans-serif" fontSize="11" fill="#c9cbcf">
                <g transform="translate(90,110)">
                    <InteractiveZone {...commonProps(ControlId.KNOB_MAIN)} r={30}>
                        <use href="#knob"/>
                    </InteractiveZone>
                </g>
                <text x="90" y="155" textAnchor="middle">Main Volume</text>
                
                <g transform="translate(90,220)">
                    <InteractiveZone {...commonProps(ControlId.KNOB_LEVEL)} r={30}>
                        <use href="#knob"/>
                    </InteractiveZone>
                </g>
                <text x="90" y="265" textAnchor="middle">Level/Data</text>
                <text x="90" y="280" textAnchor="middle" fontSize="10" fill="#c78110">Preset Pool</text>
            </g>

            {/* OLED Screen Area */}
            <g transform="translate(150,90)" pointerEvents="none">
                <rect x="0" y="0" width="340" height="200" rx="2" className="bg-screen-bezel"/>
                <rect x="20" y="20" width="300" height="130" className="bg-oled"/>
                <g fontFamily="'Courier New', monospace" fill="#eef0f2">
                    <rect x="20" y="20" width="300" height="24" fill="#ffffff" opacity="0.05"/>
                    <text x="25" y="38" fontSize="14" fontWeight="bold">A01</text>
                    <text x="60" y="38" fontSize="14" fontWeight="bold">WISPDISK</text>
                    <text x="260" y="38" fontSize="12">147.0</text>
                    <text x="25" y="60" fontSize="10" fill="#c78110">SMP</text>
                    <path d="M55,52 h20 v8 h-20 Z" fill="none" stroke="#eef0f2" strokeWidth="1"/>
                    <path d="M57,56 h16" stroke="#eef0f2"/>
                    <text x="25" y="90" fontSize="20" fontWeight="bold" fill="#c78110">13</text>
                    <rect x="60" y="65" width="250" height="60" fill="none" stroke="#333"/>
                    <path d="M60,95 l5,-10 l5,20 l10,-30 l5,40 l10,-20 l10,10 l10,-5 l20,30 l10,-40 l10,20 l10,-10 l20,5 l10,-5 l20,10 l10,-10 l20,20 l10,-15 l10,5 l20,-5 l10,10 l5,-5" 
                        fill="none" stroke="#eef0f2" strokeWidth="1.5" strokeLinejoin="round"/>
                    <text x="35" y="142" fontSize="10" fill="#888">LEV</text>
                    <text x="90" y="142" fontSize="10" fill="#888">STRT</text>
                    <text x="160" y="142" fontSize="10" fill="#888">LEN</text>
                    <text x="230" y="142" fontSize="10" fill="#888">LOOP</text>
                </g>
                <text x="20" y="180" fontFamily="Helvetica, Arial, sans-serif" fontSize="20" fill="#eef0f2" fontWeight="bold">Digitakt II</text>
            </g>

            {/* Encoder A-H Grid */}
            <g fontFamily="Helvetica, Arial, sans-serif" fontSize="12" fill="#c9cbcf">
                <g transform="translate(530,116)"><InteractiveZone {...commonProps(ControlId.KNOB_A)} r={30}><use href="#knob"/></InteractiveZone></g><text x="530" y="161" textAnchor="middle">A</text>
                <g transform="translate(640,116)"><InteractiveZone {...commonProps(ControlId.KNOB_B)} r={30}><use href="#knob"/></InteractiveZone></g><text x="640" y="161" textAnchor="middle">B</text>
                <g transform="translate(750,116)"><InteractiveZone {...commonProps(ControlId.KNOB_C)} r={30}><use href="#knob"/></InteractiveZone></g><text x="750" y="161" textAnchor="middle">C</text>
                <g transform="translate(860,116)"><InteractiveZone {...commonProps(ControlId.KNOB_D)} r={30}><use href="#knob"/></InteractiveZone></g><text x="860" y="161" textAnchor="middle">D</text>
                <g transform="translate(530,226)"><InteractiveZone {...commonProps(ControlId.KNOB_E)} r={30}><use href="#knob"/></InteractiveZone></g><text x="530" y="271" textAnchor="middle">E</text>
                <g transform="translate(640,226)"><InteractiveZone {...commonProps(ControlId.KNOB_F)} r={30}><use href="#knob"/></InteractiveZone></g><text x="640" y="271" textAnchor="middle">F</text>
                <g transform="translate(750,226)"><InteractiveZone {...commonProps(ControlId.KNOB_G)} r={30}><use href="#knob"/></InteractiveZone></g><text x="750" y="271" textAnchor="middle">G</text>
                <g transform="translate(860,226)"><InteractiveZone {...commonProps(ControlId.KNOB_H)} r={30}><use href="#knob"/></InteractiveZone></g><text x="860" y="271" textAnchor="middle">H</text>
            </g>
        </g>

        {/* Button Clusters */}
        <g transform="translate(0, 20)">
            {/* Parameter Page Buttons */}
            <g fontFamily="Helvetica, Arial, sans-serif">
                <g transform="translate(530,356)">
                    <InteractiveZone {...commonProps(ControlId.BTN_TRIG)} r={24}>
                        <use href="#sqBtn"/><text x="0" y="6" textAnchor="middle" className="text-primary" fontSize="11" fontWeight="bold">TRIG</text>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Quantize</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(596,356)">
                    <InteractiveZone {...commonProps(ControlId.BTN_SRC)} r={24}>
                        <use href="#sqBtn"/><text x="0" y="6" textAnchor="middle" className="text-primary" fontSize="11" fontWeight="bold">SRC</text>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Machine</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(662,356)">
                    <InteractiveZone {...commonProps(ControlId.BTN_FLTR)} r={24}>
                        <use href="#sqBtn"/><text x="0" y="6" textAnchor="middle" className="text-primary" fontSize="11" fontWeight="bold">FLTR</text>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Setup</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(728,356)">
                    <InteractiveZone {...commonProps(ControlId.BTN_AMP)} r={24}>
                        <use href="#sqBtn"/><text x="0" y="6" textAnchor="middle" className="text-primary" fontSize="11" fontWeight="bold">AMP</text>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Sequencer</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(794,356)">
                    <InteractiveZone {...commonProps(ControlId.BTN_FX)} r={24}>
                        <use href="#sqBtn"/><text x="0" y="6" textAnchor="middle" className="text-primary" fontSize="11" fontWeight="bold">FX</text>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Send FX</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(860,356)">
                    <InteractiveZone {...commonProps(ControlId.BTN_MOD)} r={24}>
                        <use href="#sqBtn"/><text x="0" y="6" textAnchor="middle" className="text-primary" fontSize="11" fontWeight="bold">MOD</text>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Mixer</text>
                    </InteractiveZone>
                </g>
            </g>

            {/* Function and Left Navigation */}
            <g fontFamily="Helvetica, Arial, sans-serif">
                <g transform="translate(90,356)">
                    <InteractiveZone {...commonProps(ControlId.BTN_FUNC)} r={24}>
                        <rect x="-30" y="-18" width="60" height="36" rx="4" className="bg-func"/>
                        <text x="0" y="5" textAnchor="middle" fill="#3a2a05" fontWeight="900" fontSize="12">FUNC</text>
                    </InteractiveZone>
                </g>
                
                {/* Secondary Function Row */}
                <g transform="translate(172,356)">
                    <InteractiveZone {...commonProps(ControlId.BTN_PERFORM)} r={22}>
                        <use href="#smBtn"/>
                        <path d="M-6,4 L-6,-6 L4,-8 L4,2 M-8,4 a2,2 0 1,1 4,0 a2,2 0 1,1 -4,0 M2,2 a2,2 0 1,1 4,0 a2,2 0 1,1 -4,0" fill="#dfe1e6" opacity="0.9"/>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Perform</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(247,356)">
                    <InteractiveZone {...commonProps(ControlId.BTN_SAVE_PROJ)} r={22}>
                        <use href="#smBtn"/>
                        <circle r="6" fill="none" stroke="#dfe1e6" strokeWidth="2" opacity="0.9"/>
                        <path d="M0,-9 L0,-6 M0,9 L0,6 M-9,0 L-6,0 M9,0 L6,0 M-6,-6 L-4,-4 M6,6 L4,4 M-6,6 L-4,4 M6,-6 L4,-4" stroke="#dfe1e6" strokeWidth="2" strokeLinecap="round" opacity="0.9"/>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Save Proj</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(322,356)">
                    <InteractiveZone {...commonProps(ControlId.BTN_SAMPLES)} r={22}>
                        <use href="#smBtn"/>
                        <path d="M-10,0 L-5,-6 L0,4 L5,-8 L10,0" fill="none" stroke="#dfe1e6" strokeWidth="2" strokeLinecap="round" opacity="0.9"/>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Samples</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(397,356)">
                    <InteractiveZone {...commonProps(ControlId.BTN_TAP)} r={22}>
                        <use href="#smBtn"/>
                        <path d="M-6,8 L0,-8 L6,8 Z" fill="none" stroke="#dfe1e6" strokeWidth="1.5" opacity="0.9"/>
                        <line x1="0" y1="4" x2="4" y2="-4" stroke="#dfe1e6" strokeWidth="1.5" opacity="0.9"/>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Tap Tempo</text>
                    </InteractiveZone>
                </g>

                {/* Copy/Paste/Clear Sub-Cluster */}
                <g transform="translate(207,419)">
                    <InteractiveZone {...commonProps(ControlId.BTN_COPY)} r={30}>
                        <use href="#rectBtn"/>
                        <circle r="8" fill="none" stroke="#ff4a4a" strokeWidth="2.5" opacity="0.9"/>
                        <text x="0" y="34" textAnchor="middle" className="text-secondary" fontSize="10">Copy</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(285,419)">
                    <InteractiveZone {...commonProps(ControlId.BTN_CLEAR)} r={30}>
                        <use href="#rectBtn"/>
                        <path d="M-6,-8 L8,0 L-6,8 Z" fill="none" stroke="#46ff68" strokeWidth="2.5" strokeLinejoin="round" opacity="0.9"/>
                        <text x="0" y="34" textAnchor="middle" className="text-secondary" fontSize="10">Clear</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(362,419)">
                    <InteractiveZone {...commonProps(ControlId.BTN_PASTE)} r={30}>
                        <use href="#rectBtn"/>
                        <rect x="-7" y="-7" width="14" height="14" rx="1" fill="none" stroke="#dfe1e6" strokeWidth="2.5" opacity="0.9"/>
                        <text x="0" y="34" textAnchor="middle" className="text-secondary" fontSize="10">Paste</text>
                    </InteractiveZone>
                </g>
            </g>

            {/* Left Utility Column */}
            <g fontFamily="Helvetica, Arial, sans-serif">
                <g transform="translate(90,416)">
                    <InteractiveZone {...commonProps(ControlId.BTN_KB)} r={24}>
                        <use href="#sqBtn"/>
                        <rect x="-10" y="-8" width="20" height="16" fill="none" stroke="#dfe1e6" strokeWidth="1.5"/>
                        <line x1="-3" y1="-8" x2="-3" y2="2" stroke="#dfe1e6" strokeWidth="1.5"/>
                        <line x1="3" y1="-8" x2="3" y2="2" stroke="#dfe1e6" strokeWidth="1.5"/>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">KB Setup</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(90,486)">
                    <InteractiveZone {...commonProps(ControlId.BTN_TRK)} r={30}>
                        <use href="#wideBtn"/>
                        <text x="0" y="5" textAnchor="middle" className="text-primary" fontSize="12" fontWeight="bold">TRK</text>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Mute Mode</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(90,556)">
                    <InteractiveZone {...commonProps(ControlId.BTN_PTN)} r={30}>
                        <use href="#wideBtn"/>
                        <text x="0" y="5" textAnchor="middle" className="text-primary" fontSize="12" fontWeight="bold">PTN</text>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Bank</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(90,626)">
                    <InteractiveZone {...commonProps(ControlId.BTN_SONG)} r={30}>
                        <use href="#wideBtn"/>
                        <text x="0" y="5" textAnchor="middle" className="text-primary" fontSize="12" fontWeight="bold">SONG</text>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Song Edit</text>
                    </InteractiveZone>
                </g>
            </g>

            {/* Navigation and Page Controls */}
            <g fontFamily="Helvetica, Arial, sans-serif">
                <g transform="translate(530,440)">
                    <InteractiveZone {...commonProps(ControlId.BTN_YES)} r={24}>
                        <use href="#sqBtn"/><text x="0" y="5" textAnchor="middle" className="text-primary" fontSize="10" fontWeight="bold">YES</text>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Save</text>
                    </InteractiveZone>
                </g>
                <g transform="translate(530,496)">
                    <InteractiveZone {...commonProps(ControlId.BTN_NO)} r={24}>
                        <use href="#sqBtn"/><text x="0" y="5" textAnchor="middle" className="text-primary" fontSize="10" fontWeight="bold">NO</text>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Reload</text>
                    </InteractiveZone>
                </g>
                
                {/* UP Arrow */}
                <g transform="translate(662,440)">
                    <InteractiveZone {...commonProps(ControlId.BTN_UP)} r={24}>
                        <use href="#sqBtn"/><path d="M0,-6 L-6,4 L6,4 Z" fill="#dfe1e6" opacity="0.9"/>
                    </InteractiveZone>
                </g>
                
                {/* LEFT Arrow */}
                <g transform="translate(614,496)">
                    <InteractiveZone {...commonProps(ControlId.BTN_LEFT)} r={24}>
                        <use href="#sqBtn"/><path d="M-6,0 L4,-6 L4,6 Z" fill="#dfe1e6" opacity="0.9"/>
                        <text x="0" y="32" textAnchor="middle" className="text-dim" fontSize="10">μTime-</text>
                    </InteractiveZone>
                </g>
                
                {/* DOWN Arrow */}
                <g transform="translate(662,496)">
                    <InteractiveZone {...commonProps(ControlId.BTN_DOWN)} r={24}>
                        <use href="#sqBtn"/><path d="M0,6 L-6,-4 L6,-4 Z" fill="#dfe1e6" opacity="0.9"/>
                        <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Trig Mode</text>
                    </InteractiveZone>
                </g>
                
                {/* RIGHT Arrow */}
                <g transform="translate(710,496)">
                    <InteractiveZone {...commonProps(ControlId.BTN_RIGHT)} r={24}>
                        <use href="#sqBtn"/><path d="M6,0 L-4,-6 L-4,6 Z" fill="#dfe1e6" opacity="0.9"/>
                        <text x="0" y="32" textAnchor="middle" className="text-dim" fontSize="10">μTime+</text>
                    </InteractiveZone>
                </g>
                
                {/* PAGE Section */}
                <g transform="translate(860, 475) scale(1.1)">
                    <InteractiveZone {...commonProps(ControlId.BTN_PAGE)} r={30}>
                        <g transform="translate(0, 20)">
                            <use href="#sqBtn"/><text x="0" y="5" textAnchor="middle" className="text-primary" fontSize="11" fontWeight="bold">PAGE</text>
                            <text x="0" y="32" textAnchor="middle" className="text-secondary" fontSize="10">Fill/Setup</text>
                        </g>
                        {/* LEDs */}
                        <g transform="translate(-27, -32) scale(1.35)">
                            <g fill="#330000" stroke="#000" strokeWidth="0.5">
                                <circle cx="0" cy="0" r="3.8"/> <circle cx="13" cy="0" r="3.8"/> <circle cx="26" cy="0" r="3.8"/> <circle cx="39" cy="0" r="3.8"/>
                                <circle cx="0" cy="13" r="3.8"/> <circle cx="13" cy="13" r="3.8"/> <circle cx="26" cy="13" r="3.8"/> <circle cx="39" cy="13" r="3.8"/>
                            </g>
                            <circle cx="0" cy="0" r="3.2" fill="#ff0000"/>
                            <circle cx="13" cy="0" r="3.2" fill="#ff0000"/>
                        </g>
                    </InteractiveZone>
                </g>
            </g>

            {/* Trig Pads (1-16) */}
            <g transform="translate(0, -20)">
                <g fontFamily="Helvetica, Arial, sans-serif" fontSize="24" fontWeight="bold">
                    <g transform="translate(190,600)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_1)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#ff3d3d">1</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(275,600)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_2)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#e1a22b">2</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(360,600)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_3)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#444">3</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(445,600)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_4)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#ff3d3d">4</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(530,600)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_5)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#ffffff">5</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(615,600)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_6)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#444">6</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(700,600)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_7)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#444">7</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(785,600)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_8)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#444">8</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(190,680)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_9)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#ff3d3d">9</text>
                            <text x="0" y="45" textAnchor="middle" fontSize="8" fill="#555" fontWeight="normal">Track/Mute</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(275,680)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_10)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#666">10</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(360,680)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_11)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#ff3d3d">11</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(445,680)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_12)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#e1a22b">12</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(530,680)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_13)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#666">13</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(615,680)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_14)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#ff3d3d">14</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(700,680)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_15)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#ff3d3d">15</text>
                        </InteractiveZone>
                    </g>
                    <g transform="translate(785,680)">
                        <InteractiveZone {...commonProps(ControlId.TRIG_16)} r={32}>
                            <use href="#pad"/><text x="0" y="10" textAnchor="middle" fill="#46ff68">16</text>
                        </InteractiveZone>
                    </g>
                </g>
            </g>
        </g>
      </svg>
    </div>
  );
};
