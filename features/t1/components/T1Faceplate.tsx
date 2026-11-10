
import React from 'react';
import { ControlId, AppMode } from '../types';
import { CONTROLS } from '../data';
import { T1Knob, T1Pad, T1Button } from './T1Primitives';

interface T1FaceplateProps {
  activeId: string | null;
  onInteract: (id: string) => void;
  mode: AppMode;
}

export const T1Faceplate: React.FC<T1FaceplateProps> = ({ activeId, onInteract, mode }) => {
  const isRelevant = (id: ControlId) => {
    if (mode === AppMode.OVERVIEW) return true;
    const control = CONTROLS[id];
    if (!control) return false;
    return true; 
  };

  const commonProps = (id: ControlId) => ({
    isActive: activeId === id,
    isDimmed: !isRelevant(id),
    onClick: () => onInteract(id)
  });

  // Dimensions - Highly Compact Rectangular Layout
  const W = 680;
  const H = 265;
  
  // Layout Logic:
  // Aligning start of Knob 1 with start of Pad 1
  // Aligning end of Knob 9 with end of Btn 4
  const startX = 34;
  
  // Pads & Buttons Grid
  const padSpacing = 52;
  const padsWidth = 7 * padSpacing; 
  const padsEndX = startX + padsWidth; 
  
  const logoGap = 40;
  const btnStartX = padsEndX + logoGap; // 34 + 364 + 40 = 438
  
  // 4 buttons, 3 gaps
  const btnWidth = 3 * padSpacing; 
  const gridEndX = btnStartX + btnWidth; // 438 + 156 = 594
  
  // Knob Grid (9 knobs, 8 gaps)
  // Knobs span exactly from startX to gridEndX
  const totalSpan = gridEndX - startX; // 560
  const knobSpacing = totalSpan / 8; // 70px

  const knobY1 = 38;
  const knobY2 = 100;
  const padY1 = 175;
  const padY2 = 225;

  return (
    <div className="relative w-full aspect-[680/265] shadow-2xl rounded-lg">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full rounded-lg overflow-hidden bg-[#151515]">
        
        {/* Faceplate Background */}
        <rect x="0" y="0" width={W} height={H} fill="#181818" stroke="#000" strokeWidth="2" />
        
        {/* Sections Dividers */}
        <line x1="20" y1="145" x2={W-20} y2="145" stroke="#333" strokeWidth="1" />
        
        {/* --- ROW 1 KNOBS (9) --- */}
        <T1Knob cx={startX + knobSpacing*0} cy={knobY1} label="steps" subLabel="velocity" {...commonProps(ControlId.KNOB_STEPS)} />
        <T1Knob cx={startX + knobSpacing*1} cy={knobY1} label="pulses" subLabel="rotate" {...commonProps(ControlId.KNOB_PULSES)} />
        <T1Knob cx={startX + knobSpacing*2} cy={knobY1} label="cycles" {...commonProps(ControlId.KNOB_CYCLES)} />
        <T1Knob cx={startX + knobSpacing*3} cy={knobY1} label="division" {...commonProps(ControlId.KNOB_DIVISION)} />
        <T1Knob cx={startX + knobSpacing*4} cy={knobY1} label="velocity" subLabel="prob" {...commonProps(ControlId.KNOB_VELOCITY)} />
        <T1Knob cx={startX + knobSpacing*5} cy={knobY1} label="sustain" {...commonProps(ControlId.KNOB_SUSTAIN)} />
        <T1Knob cx={startX + knobSpacing*6} cy={knobY1} label="pitch" subLabel="harmony" {...commonProps(ControlId.KNOB_PITCH)} />
        <T1Knob cx={startX + knobSpacing*7} cy={knobY1} label="length" subLabel="quant" {...commonProps(ControlId.KNOB_LENGTH)} />
        <T1Knob cx={startX + knobSpacing*8} cy={knobY1} label="tempo" {...commonProps(ControlId.KNOB_TEMPO)} />

        {/* --- ROW 2 KNOBS (9) --- */}
        <T1Knob cx={startX + knobSpacing*0} cy={knobY2} label="repeats" subLabel="offset" {...commonProps(ControlId.KNOB_REPEATS)} />
        <T1Knob cx={startX + knobSpacing*1} cy={knobY2} label="time" subLabel="pace" {...commonProps(ControlId.KNOB_TIME)} />
        <T1Knob cx={startX + knobSpacing*2} cy={knobY2} label="voicing" subLabel="range" {...commonProps(ControlId.KNOB_VOICING)} />
        <T1Knob cx={startX + knobSpacing*3} cy={knobY2} label="range" {...commonProps(ControlId.KNOB_RANGE)} />
        <T1Knob cx={startX + knobSpacing*4} cy={knobY2} label="groove" subLabel="style" {...commonProps(ControlId.KNOB_GROOVE)} />
        <T1Knob cx={startX + knobSpacing*5} cy={knobY2} label="timing" subLabel="delay" {...commonProps(ControlId.KNOB_TIMING)} />
        <T1Knob cx={startX + knobSpacing*6} cy={knobY2} label="harmony" subLabel="scale" {...commonProps(ControlId.KNOB_HARMONY)} />
        <T1Knob cx={startX + knobSpacing*7} cy={knobY2} label="channel" subLabel="out" {...commonProps(ControlId.KNOB_CHANNEL)} />
        <T1Knob cx={startX + knobSpacing*8} cy={knobY2} label="random" subLabel="rate" {...commonProps(ControlId.KNOB_RANDOM)} />

        {/* --- PADS ROW 1 --- */}
        <T1Pad cx={startX + padSpacing*0} cy={padY1} label="1" {...commonProps(ControlId.PAD_1)} />
        <T1Pad cx={startX + padSpacing*1} cy={padY1} label="2" {...commonProps(ControlId.PAD_2)} />
        <T1Pad cx={startX + padSpacing*2} cy={padY1} label="3" {...commonProps(ControlId.PAD_3)} />
        <T1Pad cx={startX + padSpacing*3} cy={padY1} label="4" {...commonProps(ControlId.PAD_4)} />
        <T1Pad cx={startX + padSpacing*4} cy={padY1} label="5" {...commonProps(ControlId.PAD_5)} />
        <T1Pad cx={startX + padSpacing*5} cy={padY1} label="6" {...commonProps(ControlId.PAD_6)} />
        <T1Pad cx={startX + padSpacing*6} cy={padY1} label="7" {...commonProps(ControlId.PAD_7)} />
        <T1Pad cx={startX + padSpacing*7} cy={padY1} label="8" {...commonProps(ControlId.PAD_8)} />

        {/* --- PADS ROW 2 --- */}
        <T1Pad cx={startX + padSpacing*0} cy={padY2} label="9" {...commonProps(ControlId.PAD_9)} />
        <T1Pad cx={startX + padSpacing*1} cy={padY2} label="10" {...commonProps(ControlId.PAD_10)} />
        <T1Pad cx={startX + padSpacing*2} cy={padY2} label="11" {...commonProps(ControlId.PAD_11)} />
        <T1Pad cx={startX + padSpacing*3} cy={padY2} label="12" {...commonProps(ControlId.PAD_12)} />
        <T1Pad cx={startX + padSpacing*4} cy={padY2} label="13" {...commonProps(ControlId.PAD_13)} />
        <T1Pad cx={startX + padSpacing*5} cy={padY2} label="14" {...commonProps(ControlId.PAD_14)} />
        <T1Pad cx={startX + padSpacing*6} cy={padY2} label="15" {...commonProps(ControlId.PAD_15)} />
        <T1Pad cx={startX + padSpacing*7} cy={padY2} label="16" {...commonProps(ControlId.PAD_16)} />

        {/* --- LOGO --- */}
        <g transform="translate(418, 220) rotate(-90)">
           <text x="0" y="0" fill="#444" fontSize="20" fontWeight="bold" fontFamily="monospace">t|so</text>
        </g>

        {/* --- CONTROL BUTTONS (4 cols, 2 rows) --- */}
        {/* Row 1: PLAY | BLANK | MUTE | TEMP */}
        <T1Button cx={btnStartX + padSpacing*0} cy={padY1} label="play" {...commonProps(ControlId.BTN_PLAY)} />
        {/* Blank Gap at Index 1 */}
        <T1Button cx={btnStartX + padSpacing*2} cy={padY1} label="mute" {...commonProps(ControlId.BTN_MUTE)} />
        <T1Button cx={btnStartX + padSpacing*3} cy={padY1} label="temp" {...commonProps(ControlId.BTN_TEMP)} />

        {/* Row 2: BANK | PATTERN | CTRL | CLEAR */}
        <T1Button cx={btnStartX + padSpacing*0} cy={padY2} label="bank" subLabel="save" {...commonProps(ControlId.BTN_BANK)} />
        <T1Button cx={btnStartX + padSpacing*1} cy={padY2} label="pattern" subLabel="select" {...commonProps(ControlId.BTN_PATTERN)} />
        <T1Button cx={btnStartX + padSpacing*2} cy={padY2} label="ctrl" {...commonProps(ControlId.BTN_CTRL)} />
        <T1Button cx={btnStartX + padSpacing*3} cy={padY2} label="clear" subLabel="copy" {...commonProps(ControlId.BTN_CLEAR)} />

      </svg>
    </div>
  );
};
