
import React from 'react';

export const MiniScarlettIcon = () => {
  return (
    <div className="w-full h-auto">
      <svg viewBox="0 0 1600 150" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Chassis */}
        <rect x="0" y="0" width="1600" height="150" rx="4" fill="#900000" stroke="#500000" strokeWidth="2"/>
        
        {/* Faceplate */}
        <rect x="4" y="4" width="1592" height="142" fill="#222" />
        
        {/* Screen */}
        <rect x="650" y="4" width="300" height="142" fill="#000" />
        
        {/* Input Jacks */}
        <circle cx="90" cy="75" r="28" fill="#111" stroke="#333" strokeWidth="1" />
        <circle cx="170" cy="75" r="28" fill="#111" stroke="#333" strokeWidth="1" />
        
        {/* Select Buttons */}
        <g transform="translate(300, 65)">
            {[0, 35, 70, 105].map(x => <circle key={x} cx={x} cy="0" r="9" fill="#333" />)}
            {[0, 35, 70, 105].map(x => <circle key={x+200} cx={x} cy="20" r="9" fill="#333" />)}
        </g>

        {/* Input Knob */}
        <circle cx="445" cy="75" r="32" fill="#1a1a1a" stroke="#000" />
        <circle cx="445" cy="75" r="38" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="100 100" opacity="0.5"/>

        {/* Output Knob */}
        <circle cx="1150" cy="75" r="32" fill="#1a1a1a" stroke="#000" />
        
        {/* Headphone Knobs */}
        <circle cx="1320" cy="65" r="14" fill="#1a1a1a" />
        <circle cx="1380" cy="65" r="14" fill="#1a1a1a" />
      </svg>
    </div>
  );
}
