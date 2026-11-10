
import React, { useId } from 'react';
import { ControlId, AppMode } from '../types';
import { InteractiveZone } from '../../../components/ui/PedalPrimitives';

interface ApolloFaceplateProps {
  activeId: string | null;
  onInteract: (id: string) => void;
  mode: AppMode;
}

export const ApolloFaceplate: React.FC<ApolloFaceplateProps> = ({ activeId, onInteract, mode }) => {
  const uid = useId().replace(/:/g, '');
  
  const handleInteraction = (id: ControlId) => {
    onInteract(id);
  };

  const commonProps = (id: ControlId) => ({
    isActive: activeId === id,
    isDimmed: false, // Could implement dimming based on mode if desired
    onClick: () => handleInteraction(id),
  });

  return (
    <div className="relative w-full aspect-[800/660]">
      <svg viewBox="0 0 800 660" xmlns="http://www.w3.org/2000/svg" className="w-full h-full rounded-[40px]">
        <defs>
            {/* Chassis Gradient */}
            <linearGradient id={`${uid}-chassisGrad`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#666666" stopOpacity="1" />
                <stop offset="10%" stopColor="#555555" stopOpacity="1" />
                <stop offset="100%" stopColor="#3a3a3a" stopOpacity="1" />
            </linearGradient>

            {/* Knob Gradient */}
            <radialGradient id={`${uid}-knobGrad`} cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
                <stop offset="0%" stopColor="#f0f0f0" stopOpacity="1" />
                <stop offset="40%" stopColor="#bfbfbf" stopOpacity="1" />
                <stop offset="90%" stopColor="#808080" stopOpacity="1" />
                <stop offset="100%" stopColor="#505050" stopOpacity="1" />
            </radialGradient>
            
            {/* Knob Face Gradient */}
            <linearGradient id={`${uid}-knobFaceGrad`} x1="0%" y1="0%" x2="100%" y2="100%">
                 <stop offset="0%" stopColor="#e0e0e0" stopOpacity="1" />
                 <stop offset="50%" stopColor="#a0a0a0" stopOpacity="1" />
                 <stop offset="51%" stopColor="#ffffff" stopOpacity="1" />
                 <stop offset="100%" stopColor="#909090" stopOpacity="1" />
            </linearGradient>

            {/* Button Gradient */}
            <linearGradient id={`${uid}-buttonGrad`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#5a5a5a" stopOpacity="1" />
                <stop offset="100%" stopColor="#2a2a2a" stopOpacity="1" />
            </linearGradient>
        </defs>

        {/* Main Chassis Body - Height reduced */}
        <rect x="20" y="20" width="760" height="620" rx="30" ry="30" fill={`url(#${uid}-chassisGrad)`} />
        
        {/* Top Vents */}
        <g fill="#222" transform="translate(40, 20)">
            {[0, 35, 70, 105, 140, 175, 210, 245].map((x, i) => (
               <rect key={`vl-${i}`} x={20 + x} y="0" width="15" height="40" rx="5" />
            ))}
            {[0, 35, 70, 105, 140, 175, 210, 245].map((x, i) => (
               <rect key={`vr-${i}`} x={440 + x} y="0" width="15" height="40" rx="5" />
            ))}
        </g>

        {/* Logo Text - Moved Right, Reduced Font Size */}
        <text x="420" y="85" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="24" fill="#ddd">
            apollo twin <tspan fontWeight="normal" fill="#aaa">| x</tspan>
        </text>

        {/* Main Black Display Panel Background - Shifted Left 10px, Up 30px from previous */}
        <path d="M 140 140 
                 L 640 140 
                 L 640 370 
                 Q 640 380 630 380 
                 L 530 380 
                 Q 490 380 470 350 
                 A 110 110 0 0 0 310 350
                 Q 290 380 250 380
                 L 150 380
                 Q 140 380 140 370
                 Z" 
                 fill="#080808" stroke="#111" strokeWidth="2" />

        {/* LED Arcs - Shifted Left 10px, Up 30px (Center 390, 290) */}
        <g transform="translate(390, 290)">
            {/* Left side (Green) */}
            <g stroke="#0f0" strokeWidth="6" strokeLinecap="round">
                 <line x1="-107" y1="-89" x2="-96" y2="-80" />
                 <line x1="-121" y1="-70" x2="-108" y2="-62" />
                 <line x1="-131" y1="-47" x2="-117" y2="-42" />
                 <line x1="-138" y1="-23" x2="-123" y2="-20" />
                 <line x1="-140" y1="0" x2="-125" y2="0" />
                 <line x1="-138" y1="23" x2="-123" y2="20" />
                 <line x1="-131" y1="47" x2="-117" y2="42" />
                 <line x1="-121" y1="70" x2="-108" y2="62" />
                 <line x1="-107" y1="89" x2="-96" y2="80" />
            </g>
            {/* Right side (Green) */}
            <g stroke="#0f0" strokeWidth="6" strokeLinecap="round">
                 <line x1="107" y1="-89" x2="96" y2="-80" />
                 <line x1="121" y1="-70" x2="108" y2="-62" />
                 <line x1="131" y1="-47" x2="117" y2="-42" />
                 <line x1="138" y1="-23" x2="123" y2="-20" />
                 <line x1="140" y1="0" x2="125" y2="0" />
                 <line x1="138" y1="23" x2="123" y2="20" />
                 <line x1="131" y1="47" x2="117" y2="42" />
                 <line x1="121" y1="70" x2="108" y2="62" />
                 <line x1="107" y1="89" x2="96" y2="80" />
            </g>
            {/* Top Center (Active Green) */}
             <g stroke="#3f3" strokeWidth="6" strokeLinecap="round">
                <line x1="-89" y1="-107" x2="-80" y2="-96" />
                <line x1="-70" y1="-121" x2="-62" y2="-108" />
                <line x1="-47" y1="-131" x2="-42" y2="-117" />
                <line x1="-23" y1="-138" x2="-20" y2="-123" />
                <line x1="0" y1="-140" x2="0" y2="-125" />
                <line x1="23" y1="-138" x2="20" y2="-123" />
                <line x1="47" y1="-131" x2="42" y2="-117" />
                <line x1="70" y1="-121" x2="62" y2="-108" />
                <line x1="89" y1="-107" x2="80" y2="-96" />
             </g>
        </g>

        {/* Meters (Left) - Shifted Left 10px, Up 30px (160, 210) */}
        <g transform="translate(160, 210)">
             <InteractiveZone {...commonProps(ControlId.METER_LEFT)} r={50}>
                {/* Hitbox adjustment */}
                <rect x="0" y="0" width="60" height="120" fill="transparent" />

                {/* Reduced font size for CH1/CH2 */}
                <text x="11" y="-15" fill="#aaa" fontSize="9" fontFamily="Arial" textAnchor="middle">CH1</text>
                <text x="46" y="-15" fill="#aaa" fontSize="9" fontFamily="Arial" textAnchor="middle">CH2</text>
                
                {/* Bars Left Channel - Centered at x=11 */}
                <rect x="5" y="0" width="12" height="4" fill="#f00" />
                <rect x="5" y="8" width="12" height="4" fill="#f00" />
                <rect x="5" y="16" width="12" height="4" fill="#fa0" />
                <rect x="5" y="24" width="12" height="4" fill="#fa0" />
                {[0,1,2,3,4].map(i => <rect key={i} x="5" y={32 + i*8} width="12" height="4" fill="#0c0" />)}

                {/* Bars Right Channel - Centered at x=46 */}
                <rect x="40" y="0" width="12" height="4" fill="#f00" />
                <rect x="40" y="8" width="12" height="4" fill="#f00" />
                <rect x="40" y="16" width="12" height="4" fill="#fa0" />
                <rect x="40" y="24" width="12" height="4" fill="#fa0" />
                {[0,1,2,3,4].map(i => <rect key={i} x="40" y={32 + i*8} width="12" height="4" fill="#0c0" />)}

                {/* Input Mode Labels - Reduced Size and Spacing */}
                <text x="11" y="95" textAnchor="middle" fill="#0f0" fontSize="8" fontWeight="bold" fontFamily="Arial">MIC</text>
                <text x="46" y="95" textAnchor="middle" fill="#aa0" fontSize="8" fontWeight="bold" fontFamily="Arial">LINE</text>
                <text x="11" y="108" textAnchor="middle" fill="#aa0" fontSize="8" fontWeight="bold" fontFamily="Arial">HI-Z</text>
             </InteractiveZone>
        </g>

        {/* Meters (Right) - Shifted Left 10px, Up 30px (550, 210) */}
        <g transform="translate(550, 210)">
            <InteractiveZone {...commonProps(ControlId.METER_RIGHT)} r={50}>
                <rect x="0" y="0" width="60" height="120" fill="transparent" />

                <text x="-15" y="-15" fill="#aaa" fontSize="14" fontFamily="Arial">MONITOR</text>
                
                {/* Bars L */}
                <rect x="0" y="0" width="12" height="4" fill="#f00" opacity="0.5" />
                <rect x="0" y="8" width="12" height="4" fill="#f00" opacity="0.5" />
                <rect x="0" y="16" width="12" height="4" fill="#fa0" />
                <rect x="0" y="24" width="12" height="4" fill="#fa0" />
                {[0,1,2,3,4].map(i => <rect key={i} x="0" y={32 + i*8} width="12" height="4" fill="#0f0" />)}

                {/* Bars R */}
                <rect x="30" y="0" width="12" height="4" fill="#f00" opacity="0.5" />
                <rect x="30" y="8" width="12" height="4" fill="#f00" opacity="0.5" />
                <rect x="30" y="16" width="12" height="4" fill="#fa0" />
                <rect x="30" y="24" width="12" height="4" fill="#fa0" />
                {[0,1,2,3,4].map(i => <rect key={i} x="30" y={32 + i*8} width="12" height="4" fill="#0f0" />)}

                <text x="20" y="95" textAnchor="middle" fill="#ddd" fontSize="12" fontFamily="Arial">HEADPHONE</text>
             </InteractiveZone>
        </g>

        {/* Main Knob - Shifted Left 10px, Up 30px (390, 290) */}
        <g transform="translate(390, 290)">
            <InteractiveZone {...commonProps(ControlId.KNOB_MAIN)} r={110}>
                {/* Outer Ring/Shadow */}
                <circle cx="0" cy="0" r="110" fill="#222" />
                {/* Main Silver Body */}
                <circle cx="0" cy="0" r="105" fill={`url(#${uid}-knobGrad)`} stroke="#888" strokeWidth="2"/>
                {/* Inner Face */}
                <circle cx="0" cy="0" r="80" fill={`url(#${uid}-knobFaceGrad)`} stroke="#ccc" strokeWidth="1" />
                {/* Center point */}
                <circle cx="0" cy="0" r="5" fill="#333" opacity="0.5" />
            </InteractiveZone>
        </g>

        {/* Bottom Controls Area - Shifted Up 30px */}
        
        {/* Preamp Button */}
        <g transform="translate(150, 490)">
            <InteractiveZone {...commonProps(ControlId.BTN_PREAMP)} r={30}>
                <text x="15" y="-15" textAnchor="middle" fill="#aaa" fontSize="14" fontFamily="Arial">PREAMP</text>
                <rect x="-10" y="0" width="50" height="40" rx="3" fill={`url(#${uid}-buttonGrad)`} stroke="#111" strokeWidth="2" />
                <path d="M -8 2 L 38 2 L 38 20 L -8 20 Z" fill="white" opacity="0.1" pointerEvents="none" />
            </InteractiveZone>
        </g>

        {/* Monitor Button */}
        <g transform="translate(620, 490)">
            <InteractiveZone {...commonProps(ControlId.BTN_MONITOR)} r={30}>
                <text x="15" y="-15" textAnchor="middle" fill="#aaa" fontSize="14" fontFamily="Arial">MONITOR</text>
                <rect x="-10" y="0" width="50" height="40" rx="3" fill={`url(#${uid}-buttonGrad)`} stroke="#111" strokeWidth="2" />
                <path d="M -8 2 L 38 2 L 38 20 L -8 20 Z" fill="white" opacity="0.1" pointerEvents="none"/>
            </InteractiveZone>
        </g>

        {/* Center Display Strip */}
        <rect x="230" y="475" width="340" height="40" rx="20" fill="#050505" stroke="#222" strokeWidth="1" />
        
        {/* Strip Indicators (Visual only) */}
        <g transform="translate(260, 500)" fontFamily="Arial" fontSize="10" fontWeight="bold" pointerEvents="none">
            {/* INPUT/TALK */}
            <text x="0" y="-5" fill={mode === AppMode.PREAMP ? "#0f0" : "#555"}>INPUT</text>
            <text x="0" y="8" fill={mode === AppMode.MONITOR ? "#0f0" : "#555"}>TALK</text>
            
            {/* HPF/DIM */}
            <path d="M 45 -5 L 55 -5 L 60 -10" stroke={mode === AppMode.PREAMP ? "#aa0" : "#553"} strokeWidth="2" fill="none" />
            <text x="45" y="8" fill={mode === AppMode.MONITOR ? "#aa0" : "#553"}>DIM</text>

            {/* +48V/ALT */}
            <text x="90" y="-5" fill={mode === AppMode.PREAMP ? "#f44" : "#522"}>+48V</text>
            <text x="95" y="8" fill={mode === AppMode.MONITOR ? "#f44" : "#522"}>ALT</text>

            {/* PAD/FCN */}
            <text x="140" y="-5" fill={mode === AppMode.PREAMP ? "#aa0" : "#553"}>PAD</text>
            <text x="140" y="8" fill={mode === AppMode.MONITOR ? "#aa0" : "#553"}>FCN</text>

            {/* POLARITY/MONO */}
            <circle cx="195" cy="-8" r="4" stroke={mode === AppMode.PREAMP ? "#aa0" : "#553"} strokeWidth="1.5" fill="none"/>
            <line x1="192" y1="-5" x2="198" y2="-11" stroke={mode === AppMode.PREAMP ? "#aa0" : "#553"} strokeWidth="1.5" />
            <text x="180" y="8" fill={mode === AppMode.MONITOR ? "#aa0" : "#553"}>MONO</text>

            {/* LINK/MUTE */}
            <text x="230" y="-5" fill={mode === AppMode.PREAMP ? "#0f0" : "#353"}>LINK</text>
            <text x="230" y="8" fill={mode === AppMode.MONITOR ? "#f00" : "#522"}>MUTE</text>
        </g>


        {/* Bottom Row Buttons - Shifted Up 30px */}
        <g transform="translate(250, 550)">
             {/* 1 */}
             <InteractiveZone {...commonProps(ControlId.BTN_1)} r={20}>
                <rect x="0" y="0" width="35" height="30" rx="2" fill={`url(#${uid}-buttonGrad)`} stroke="#111" strokeWidth="2"/>
             </InteractiveZone>
             {/* 2 */}
             <g transform="translate(55,0)">
                <InteractiveZone {...commonProps(ControlId.BTN_2)} r={20}>
                    <rect x="0" y="0" width="35" height="30" rx="2" fill={`url(#${uid}-buttonGrad)`} stroke="#111" strokeWidth="2"/>
                </InteractiveZone>
             </g>
             {/* 3 */}
             <g transform="translate(110,0)">
                <InteractiveZone {...commonProps(ControlId.BTN_3)} r={20}>
                    <rect x="0" y="0" width="35" height="30" rx="2" fill={`url(#${uid}-buttonGrad)`} stroke="#111" strokeWidth="2"/>
                </InteractiveZone>
             </g>
             {/* 4 */}
             <g transform="translate(165,0)">
                <InteractiveZone {...commonProps(ControlId.BTN_4)} r={20}>
                    <rect x="0" y="0" width="35" height="30" rx="2" fill={`url(#${uid}-buttonGrad)`} stroke="#111" strokeWidth="2"/>
                </InteractiveZone>
             </g>
             {/* 5 */}
             <g transform="translate(220,0)">
                <InteractiveZone {...commonProps(ControlId.BTN_5)} r={20}>
                    <rect x="0" y="0" width="35" height="30" rx="2" fill={`url(#${uid}-buttonGrad)`} stroke="#111" strokeWidth="2"/>
                </InteractiveZone>
             </g>
             {/* 6 */}
             <g transform="translate(275,0)">
                <InteractiveZone {...commonProps(ControlId.BTN_6)} r={20}>
                    <rect x="0" y="0" width="35" height="30" rx="2" fill={`url(#${uid}-buttonGrad)`} stroke="#111" strokeWidth="2"/>
                </InteractiveZone>
             </g>
        </g>

        {/* Mic Hole - Shifted Left 10px, Up 30px */}
        <circle cx="390" cy="430" r="4" fill="#000" stroke="#333" strokeWidth="1" />

      </svg>
    </div>
  );
};
