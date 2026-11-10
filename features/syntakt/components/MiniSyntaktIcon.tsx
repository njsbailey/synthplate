
import React from 'react';

export const MiniSyntaktIcon = () => {
  return (
    <div className="w-full h-auto">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 934 740" className="w-full h-full">
            <rect x="10" y="10" width="914" height="720" rx="30" fill="#1a1b1d" stroke="#000" strokeWidth="2"/>
            
            {/* Screen */}
            <rect x="150" y="90" width="340" height="200" rx="4" fill="#080809"/>
            <rect x="170" y="110" width="300" height="130" fill="#000"/>
            <text x="180" y="270" fill="#eef0f2" fontWeight="bold" fontSize="24">Syntakt</text>

            {/* Encoders */}
            <g fill="#151617" stroke="#000">
                <circle cx="90" cy="110" r="26"/>
                <circle cx="90" cy="220" r="26"/>
                
                <circle cx="530" cy="116" r="26"/>
                <circle cx="640" cy="116" r="26"/>
                <circle cx="750" cy="116" r="26"/>
                <circle cx="860" cy="116" r="26"/>

                <circle cx="530" cy="226" r="26"/>
                <circle cx="640" cy="226" r="26"/>
                <circle cx="750" cy="226" r="26"/>
                <circle cx="860" cy="226" r="26"/>
            </g>

            {/* Trigs - Shifted down approx 30px (from 600/680 to 630/710 roughly, keeping within bounds) */}
            <g>
                {[0,1,2,3,4,5,6,7].map(i => <rect key={i} x={190 + (i*85) - 30} y={630-25} width={60} height={50} rx="5" fill="#151618" stroke="#000" />)}
                {[0,1,2,3,4,5,6,7].map(i => <rect key={i+8} x={190 + (i*85) - 30} y={710-25} width={60} height={50} rx="5" fill="#151618" stroke="#000" />)}
            </g>

            {/* Parameter Buttons - Shifted down to 320/356 + 30 ~= 386 in icon terms? Actually icon uses same viewBox usually. Let's just shift visually */}
            <g fill="#222325" stroke="#000">
                <rect x="530-20" y="386-17" width="41" height="34" rx="3"/>
                <rect x="596-20" y="386-17" width="41" height="34" rx="3"/>
                <rect x="662-20" y="386-17" width="41" height="34" rx="3"/>
                <rect x="728-20" y="386-17" width="41" height="34" rx="3"/>
                <rect x="794-20" y="386-17" width="41" height="34" rx="3"/>
                <rect x="860-20" y="386-17" width="41" height="34" rx="3"/>
            </g>

            {/* Func Button - Red - Shifted down */}
            <rect x="90-30" y="386-18" width="60" height="36" rx="4" fill="#d12e2e" stroke="#8a1c1c"/>
        </svg>
    </div>
  );
}
