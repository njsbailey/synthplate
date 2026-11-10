
import React from 'react';

export const MiniChromaIcon = () => {
  return (
    <div className="w-full h-auto">
      <svg viewBox="0 0 600 740" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
         <rect x="0" y="0" width="600" height="740" rx="30" fill="#EBE5D5" stroke="#111" strokeWidth="2"/>
         
         {/* Dividers */}
         <line x1="150" y1="20" x2="150" y2="460" stroke="#d4cebe" strokeWidth="8"/>
         <line x1="300" y1="20" x2="300" y2="460" stroke="#d4cebe" strokeWidth="8"/>
         <line x1="450" y1="20" x2="450" y2="460" stroke="#d4cebe" strokeWidth="8"/>

         {/* Knobs Row 1 */}
         <circle cx="75" cy="70" r="28" fill="#E04F2F" stroke="#1a1a1a" strokeWidth="2"/>
         <circle cx="225" cy="70" r="28" fill="#EBCB2E" stroke="#1a1a1a" strokeWidth="2"/>
         <circle cx="375" cy="70" r="28" fill="#56BD5B" stroke="#1a1a1a" strokeWidth="2"/>
         <circle cx="525" cy="70" r="28" fill="#E6E6E6" stroke="#1a1a1a" strokeWidth="2"/>
         {/* Indicator lines */}
         <line x1="75" y1="70" x2="75" y2="50" stroke="#1a1a1a" strokeWidth="4" strokeLinecap="round" transform="rotate(-45 75 70)"/>
         <line x1="225" y1="70" x2="225" y2="50" stroke="#1a1a1a" strokeWidth="4" strokeLinecap="round" transform="rotate(-20 225 70)"/>
         <line x1="375" y1="70" x2="375" y2="50" stroke="#1a1a1a" strokeWidth="4" strokeLinecap="round" transform="rotate(10 375 70)"/>
         <line x1="525" y1="70" x2="525" y2="50" stroke="#1a1a1a" strokeWidth="4" strokeLinecap="round" transform="rotate(80 525 70)"/>

         {/* Knobs Row 2 */}
         <circle cx="75" cy="190" r="28" fill="#E04F2F" stroke="#1a1a1a" strokeWidth="2"/>
         <circle cx="225" cy="190" r="28" fill="#EBCB2E" stroke="#1a1a1a" strokeWidth="2"/>
         <circle cx="375" cy="190" r="28" fill="#56BD5B" stroke="#1a1a1a" strokeWidth="2"/>
         <circle cx="525" cy="190" r="28" fill="#7ACDF2" stroke="#1a1a1a" strokeWidth="2"/>
         {/* Indicator lines */}
         <line x1="75" y1="190" x2="75" y2="170" stroke="#1a1a1a" strokeWidth="4" strokeLinecap="round" transform="rotate(-45 75 190)"/>
         <line x1="225" y1="190" x2="225" y2="170" stroke="#1a1a1a" strokeWidth="4" strokeLinecap="round" transform="rotate(-45 225 190)"/>
         <line x1="375" y1="190" x2="375" y2="170" stroke="#1a1a1a" strokeWidth="4" strokeLinecap="round" transform="rotate(-45 375 190)"/>
         <line x1="525" y1="190" x2="525" y2="170" stroke="#1a1a1a" strokeWidth="4" strokeLinecap="round" transform="rotate(-45 525 190)"/>

         {/* Buttons */}
         <circle cx="75" cy="335" r="20" fill="#E04F2F" stroke="#1a1a1a" strokeWidth="1" />
         <circle cx="225" cy="335" r="20" fill="#EBCB2E" stroke="#1a1a1a" strokeWidth="1" />
         <circle cx="375" cy="335" r="20" fill="#56BD5B" stroke="#1a1a1a" strokeWidth="1" />
         <circle cx="525" cy="335" r="20" fill="#4DBCE9" stroke="#1a1a1a" strokeWidth="1" />

         {/* Branding Strip */}
         <rect x="20" y="500" width="560" height="80" rx="8" fill="#151515"/>
         <g transform="translate(35, 500)">
            <path d="M10 50 A 20 20 0 0 1 50 50 L 50 70 L 10 70 Z" fill="none" stroke="#4DBCE9" strokeWidth="8"/>
            <path d="M15 50 A 15 15 0 0 1 45 50" fill="none" stroke="#E04F2F" strokeWidth="8"/>
            <path d="M20 50 A 10 10 0 0 1 40 50" fill="none" stroke="#EBCB2E" strokeWidth="8"/>
         </g>

         {/* Footswitches */}
         <circle cx="80" cy="650" r="35" fill="url(#mini-fs-grad)" stroke="#999" strokeWidth="2"/>
         <circle cx="520" cy="650" r="35" fill="url(#mini-fs-grad)" stroke="#999" strokeWidth="2"/>

         <defs>
            <radialGradient id="mini-fs-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e0e0e0" />
              <stop offset="100%" stopColor="#888" />
            </radialGradient>
         </defs>
      </svg>
    </div>
  );
}
