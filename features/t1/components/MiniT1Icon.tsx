
import React from 'react';

export const MiniT1Icon = () => {
  return (
    <div className="w-full h-auto">
      <svg viewBox="0 0 680 265" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
         <rect x="0" y="0" width="680" height="265" rx="12" fill="#252525" stroke="#111" strokeWidth="2"/>
         
         {/* Row 1 Knobs */}
         {[0,1,2,3,4,5,6,7,8].map(i => (
             <circle key={`k1-${i}`} cx={34 + (i * 70)} cy={38} r={12} fill="#1a1a1a" stroke="#000" strokeWidth="1" />
         ))}

         {/* Row 2 Knobs */}
         {[0,1,2,3,4,5,6,7,8].map(i => (
             <circle key={`k2-${i}`} cx={34 + (i * 70)} cy={100} r={12} fill="#1a1a1a" stroke="#000" strokeWidth="1" />
         ))}

         {/* Pads */}
         {[0,1,2,3,4,5,6,7].map(i => (
             <rect key={`p1-${i}`} x={34 + (i * 52) - 16} y={175 - 16} width={32} height={32} fill="#333" rx="1" />
         ))}
         {[0,1,2,3,4,5,6,7].map(i => (
             <rect key={`p2-${i}`} x={34 + (i * 52) - 16} y={225 - 16} width={32} height={32} fill="#333" rx="1" />
         ))}

         {/* Buttons Row 1 (Gap at index 1) */}
         {[0,2,3].map(i => (
             <rect key={`b1-${i}`} x={438 + (i * 52) - 16} y={175 - 16} width={32} height={32} fill="#222" rx="1" />
         ))}

         {/* Buttons Row 2 (Full) */}
         {[0,1,2,3].map(i => (
             <rect key={`b2-${i}`} x={438 + (i * 52) - 16} y={225 - 16} width={32} height={32} fill="#222" rx="1" />
         ))}
      </svg>
    </div>
  );
}
