
import React from 'react';

export const MiniApolloIcon = () => {
  return (
    <div className="w-full h-auto">
        <svg viewBox="0 0 800 660" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect x="20" y="20" width="760" height="620" rx="30" ry="30" fill="#3a3a3a" stroke="#111" strokeWidth="2"/>
            
            {/* Display shape - Shifted */}
            <path d="M 140 140 L 640 140 L 640 370 Q 640 380 630 380 L 530 380 Q 490 380 470 350 A 110 110 0 0 0 310 350 Q 290 380 250 380 L 150 380 Q 140 380 140 370 Z" fill="#080808"/>

            {/* Knob - Shifted */}
            <circle cx="390" cy="290" r="105" fill="#e0e0e0" stroke="#888" strokeWidth="2"/>
            <circle cx="390" cy="290" r="80" fill="#f0f0f0" stroke="#ccc" strokeWidth="1"/>
            
            {/* Green LEDs - Shifted */}
            <path d="M 310 290 A 80 80 0 0 1 470 290" fill="none" stroke="#0f0" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 10"/>

            {/* Bottom Buttons - Shifted */}
            <rect x="150" y="490" width="50" height="40" rx="3" fill="#2a2a2a"/>
            <rect x="600" y="490" width="50" height="40" rx="3" fill="#2a2a2a"/>
            
            {/* Function Buttons - Shifted */}
            <g transform="translate(250, 550)">
                {[0,1,2,3,4,5].map(i => (
                    <rect key={i} x={i*55} y="0" width="35" height="30" rx="2" fill="#2a2a2a"/>
                ))}
            </g>
        </svg>
    </div>
  );
}
