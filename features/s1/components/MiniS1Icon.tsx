import React from 'react';

export const MiniS1Icon = () => {
  const W = 361;
  const H = 199;

  // Render 16 step keys identically spaced as on the faceplate
  const renderPads = () => {
    const pads = [];
    for (let i = 0; i < 16; i++) {
      const cx = 26.5 + i * 20.5;
      const cy = 168;
      // Some keys are lit to simulate a pattern status
      const isLit = [0, 1, 2, 4, 6, 8, 9, 10, 11, 12, 13, 15].includes(i);
      
      pads.push(
        <g key={i} transform={`translate(${cx}, ${cy})`}>
          {/* Pad cutout */}
          <rect x="-5" y="-9" width="10" height="18" rx="1.5" fill="#000" opacity="0.6" />
          
          {/* Pad cap */}
          <rect 
            x="-4.2" 
            y="-8.2" 
            width="8.4" 
            height="16.4" 
            rx="1" 
            fill="#1e2128" 
            stroke="#3b404c" 
            strokeWidth="0.6" 
          />
          
          {/* Glowing central strand (orange) */}
          <rect 
            x="-0.5" 
            y="-6" 
            width="1" 
            height="12" 
            rx="0.2" 
            fill={isLit ? "#ff5e00" : "#301305"} 
            opacity={isLit ? 1 : 0.4} 
          />
          
          {/* Key numeral */}
          <text 
            x="0" 
            y="5" 
            fill={isLit ? "#ffaa55" : "#656d7c"} 
            fontSize="3.2" 
            fontFamily="monospace" 
            textAnchor="middle" 
            fontWeight="bold"
          >
            {i + 1}
          </text>
        </g>
      );
    }
    return pads;
  };

  return (
    <div className="w-full h-auto shadow-2xl rounded-xl">
      <svg viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg" className="w-full h-full rounded-xl bg-[#090b0e] overflow-hidden select-none">
        <defs>
          <linearGradient id="miniBtnGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#434956" />
            <stop offset="100%" stopColor="#1c1f26" />
          </linearGradient>
          <radialGradient id="miniKnobCap" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3a3f4c" />
            <stop offset="100%" stopColor="#111317" />
          </radialGradient>
        </defs>

        {/* Chassis Outer Bevel */}
        <rect x="1" y="1" width="359" height="197" rx="10" fill="none" stroke="#252a35" strokeWidth="2.5" />
        
        {/* Border / Bevel on the inner section */}
        <rect x="7" y="7" width="347" height="185" rx="5" fill="#0d0f12" stroke="#161920" strokeWidth="1.2" />

        {/* Roland Logo & S-1 Branding Top Left */}
        <text x="16" y="24" fill="#ffffff" fontSize="11" fontFamily="sans-serif" fontWeight="950" letterSpacing="0.4">Roland</text>
        <text x="16" y="34" fill="#ffffff" fontSize="7" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.2">S-1</text>
        
        {/* Audio Jacks & Charge Indicator Top Right */}
        <circle cx="158" cy="20" r="1.5" fill="#ff5d02" />
        <text x="165" y="22.2" fill="#9ca3af" fontSize="4.2" fontFamily="sans-serif" fontWeight="bold">CHARGE</text>

        <g fill="none" stroke="#3b404c" strokeWidth="1">
          <circle cx="206" cy="20" r="4" />
          <circle cx="230" cy="20" r="4" />
          <circle cx="262" cy="20" r="4" />
          <circle cx="286" cy="20" r="4" />
        </g>
        <path d="M 298 17 L 301 17 C 303 17 304 18 304 20 L 304 23" fill="none" stroke="#9ca3af" strokeWidth="0.8" />
        <circle cx="304" cy="23" r="1.2" fill="none" stroke="#9ca3af" strokeWidth="0.8" />

        {/* Volume Knob */}
        <circle cx="334" cy="20" r="4" fill="url(#miniKnobCap)" stroke="#30353f" strokeWidth="0.5" />
        <line x1="334" y1="20" x2="334" y2="16.5" stroke="#ffffff" strokeWidth="0.8" strokeLinecap="round" />
        <text x="334" y="29.5" fill="#9ca3af" fontSize="3.8" fontFamily="sans-serif" textAnchor="middle" fontWeight="black">VOLUME</text>

        {/* Red LED 7-Segment Screen at Top Left */}
        <rect x="16" y="44" fill="#180303" stroke="#2a0606" strokeWidth="0.8" rx="2" width="69" height="29" />
        <text x="50.5" y="64" fill="#ff2020" fontSize="18.5" fontFamily="monospace" fontWeight="900" textAnchor="middle" letterSpacing="1.2">128.0</text>

        {/* Large Tempo Knob below display */}
        <circle cx="51" cy="91" r="9.5" fill="url(#miniKnobCap)" stroke="#222" strokeWidth="0.8" />
        <line x1="51" y1="91" x2="44.3" y2="97.7" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
        <text x="51" y="80.2" fill="#9ca3af" fontSize="4.2" fontFamily="sans-serif" textAnchor="middle" fontWeight="black" letterSpacing="0.05">TEMPO/VALUE</text>

        {/* Vertical panel separator line splitting display area from syntax engine */}
        <line x1="91" y1="36" x2="91" y2="135" stroke="#2b313d" strokeWidth="0.75" />
        
        {/* Horizontal dividing line spanning exactly in-between control rows */}
        <line x1="91" y1="104" x2="310" y2="104" stroke="#2b313d" strokeWidth="0.75" />

        {/* = SECTION 1: LFO (Row 1 at cy=52, Row 2 at cy=83) = */}
        <text x="112" y="44.2" fill="#e1a22b" fontSize="4.5" fontFamily="sans-serif" textAnchor="middle" fontWeight="black" letterSpacing="0.1">LFO</text>
        {/* Rate knob */}
        <circle cx="112" cy="52" r="5" fill="none" stroke="#e1a22b" strokeWidth="0.5" opacity="0.6" />
        <circle cx="112" cy="52" r="4.2" fill="url(#miniKnobCap)" />
        <line x1="112" y1="52" x2="112" y2="48.5" stroke="#ffffff" strokeWidth="0.7" />
        
        {/* Waveform knob */}
        <circle cx="112" cy="83" r="4.2" fill="url(#miniKnobCap)" />
        <line x1="112" y1="83" x2="109" y2="80" stroke="#ffffff" strokeWidth="0.7" />

        {/* = SECTION 2: OSCILLATOR = */}
        <text x="184" y="44.2" fill="#4DBCE9" fontSize="4.5" fontFamily="sans-serif" textAnchor="middle" fontWeight="black" letterSpacing="0.1">OSCILLATOR</text>
        {/* Range knob */}
        <circle cx="148" cy="52" r="4.2" fill="url(#miniKnobCap)" />
        <line x1="148" y1="52" x2="151" y2="49" stroke="#ffffff" strokeWidth="0.7" />
        
        {/* Sub level knob */}
        <circle cx="148" cy="83" r="5" fill="none" stroke="#46ff68" strokeWidth="0.5" opacity="0.6" />
        <circle cx="148" cy="83" r="4.2" fill="url(#miniKnobCap)" />
        <line x1="148" y1="83" x2="148" y2="79.5" stroke="#ffffff" strokeWidth="0.7" />

        {/* PulseWidth knob */}
        <circle cx="184" cy="52" r="5" fill="none" stroke="#46ff68" strokeWidth="0.5" opacity="0.6" />
        <circle cx="184" cy="52" r="4.2" fill="url(#miniKnobCap)" />
        <line x1="184" y1="52" x2="181.5" y2="48.5" stroke="#ffffff" strokeWidth="0.7" />

        {/* Noise knob */}
        <circle cx="220" cy="83" r="5" fill="none" stroke="#46ff68" strokeWidth="0.5" opacity="0.6" />
        <circle cx="220" cy="83" r="4.2" fill="url(#miniKnobCap)" />
        <line x1="220" y1="83" x2="223.5" y2="80.5" stroke="#ffffff" strokeWidth="0.7" />

        {/* = SECTION 3: FILTER (Top Right, cy=52, 83) = */}
        <text x="280" y="44.2" fill="#46ff68" fontSize="4.5" fontFamily="sans-serif" textAnchor="middle" fontWeight="black" letterSpacing="0.1">FILTER</text>
        {/* Cutoff knob (with orange accent ring) */}
        <circle cx="262" cy="52" r="5.2" fill="none" stroke="#ff7c24" strokeWidth="0.6" opacity="0.95" />
        <circle cx="262" cy="52" r="4.2" fill="url(#miniKnobCap)" />
        <line x1="262" y1="52" x2="265" y2="49" stroke="#ffffff" strokeWidth="0.7" />
        
        {/* Resonance knob (with orange accent ring) */}
        <circle cx="298" cy="52" r="5.2" fill="none" stroke="#ff7c24" strokeWidth="0.6" opacity="0.95" />
        <circle cx="298" cy="52" r="4.2" fill="url(#miniKnobCap)" />
        <line x1="298" y1="52" x2="301" y2="49.2" stroke="#ffffff" strokeWidth="0.7" />

        {/* LFO Cutoff Mod */}
        <circle cx="262" cy="83" r="4.2" fill="url(#miniKnobCap)" />
        <line x1="262" y1="83" x2="258.5" y2="83" stroke="#ffffff" strokeWidth="0.7" />

        {/* Env Mod knob (with orange accent ring) */}
        <circle cx="298" cy="83" r="5.2" fill="none" stroke="#ff7c24" strokeWidth="0.6" opacity="0.95" />
        <circle cx="298" cy="83" r="4.2" fill="url(#miniKnobCap)" />
        <line x1="298" y1="83" x2="301" y2="85" stroke="#ffffff" strokeWidth="0.7" />

        {/* Vertical panel line dividing filter and effect columns */}
        <line x1="318" y1="36" x2="318" y2="135" stroke="#2b313d" strokeWidth="0.75" />

        {/* = SECTION 4: EFX (Far Right, cy=52, 83) = */}
        <text x="334" y="44.2" fill="#ff3d3d" fontSize="4.5" fontFamily="sans-serif" textAnchor="middle" fontWeight="black" letterSpacing="0.1">EFX</text>
        {/* Delay level */}
        <circle cx="334" cy="52" r="4.2" fill="url(#miniKnobCap)" />
        <line x1="334" y1="52" x2="331" y2="49" stroke="#ffffff" strokeWidth="0.7" />
        
        {/* Reverb level */}
        <circle cx="334" cy="83" r="4.2" fill="url(#miniKnobCap)" />
        <line x1="334" y1="83" x2="337" y2="80" stroke="#ffffff" strokeWidth="0.7" />

        {/* = BOTTOM PART OF FACEPLATE: MIDDLE CONTROLS ROW = */}
        {/* Shift Button (Left, shape identical to faceplate layout) */}
        <g transform="translate(31, 140)">
          <rect x="-8.5" y="-4.75" width="17" height="9.5" rx="1.5" fill="url(#miniBtnGrad)" stroke="#4b5563" strokeWidth="0.5" />
          <text x="0" y="1.2" fill="#ffffff" fontSize="3.5" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">SHIFT</text>
        </g>

        {/* Pattern button */}
        <g transform="translate(112, 112.5)">
          <rect x="-8.5" y="-4.75" width="17" height="9.5" rx="1.5" fill="url(#miniBtnGrad)" stroke="#525c6d" strokeWidth="0.5" />
          <text x="0" y="1.2" fill="#94a3b8" fontSize="3.3" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">PATTERN</text>
        </g>

        {/* STEP Button (Single orange-bordered step button) */}
        <g transform="translate(148, 112.5)">
          <rect x="-8.5" y="-4.75" width="17" height="9.5" rx="1.5" fill="url(#miniBtnGrad)" stroke="#f97316" strokeWidth="0.7" />
          <text x="0" y="1.2" fill="#f97316" fontSize="3.4" fontFamily="sans-serif" textAnchor="middle" fontWeight="950" letterSpacing="0.08">STEP</text>
        </g>

        {/* Envelope Knobs (Attack, Decay, Sustain, Release columns) */}
        <circle cx="184" cy="112.5" r="4" fill="url(#miniKnobCap)" />
        <circle cx="220" cy="112.5" r="4" fill="url(#miniKnobCap)" />
        <circle cx="262" cy="112.5" r="4" fill="url(#miniKnobCap)" />
        <circle cx="298" cy="112.5" r="4" fill="url(#miniKnobCap)" />

        {/* D-Motion Button */}
        <g transform="translate(334, 112.5)">
          <rect x="-8.5" y="-4.75" width="17" height="9.5" rx="1.5" fill="url(#miniBtnGrad)" stroke="#525c6d" strokeWidth="0.5" />
          <text x="0" y="1.3" fill="#94a3b8" fontSize="2.5" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">D-MOTION</text>
        </g>

        {/* Hold Button */}
        <g transform="translate(334, 140)">
          <rect x="-8.5" y="-4.75" width="17" height="9.5" rx="1.5" fill="url(#miniBtnGrad)" stroke="#4b5563" strokeWidth="0.5" />
          <text x="0" y="1.3" fill="#ffffff" fontSize="3.4" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">HOLD</text>
        </g>

        {/* Text descriptions matching exactly the neat vertically aligned middle labels */}
        <text x="112" y="123.5" fill="#9ea3af" fontSize="2.8" fontFamily="sans-serif" fontWeight="950" textAnchor="middle">STEP LOOP</text>
        <text x="148" y="123.5" fill="#9ea3af" fontSize="2.8" fontFamily="sans-serif" fontWeight="950" textAnchor="middle">KEY TRANSPOSE</text>
        <text x="184" y="123.5" fill="#9ea3af" fontSize="2.8" fontFamily="sans-serif" fontWeight="950" textAnchor="middle">ATTACK</text>
        <text x="220" y="123.5" fill="#9ea3af" fontSize="2.8" fontFamily="sans-serif" fontWeight="950" textAnchor="middle">DECAY</text>
        <text x="262" y="123.5" fill="#9ea3af" fontSize="2.8" fontFamily="sans-serif" fontWeight="950" textAnchor="middle">SUSTAIN</text>
        <text x="298" y="123.5" fill="#9ea3af" fontSize="2.8" fontFamily="sans-serif" fontWeight="950" textAnchor="middle">RELEASE</text>
        <text x="334" y="123.5" fill="#9ea3af" fontSize="2.8" fontFamily="sans-serif" fontWeight="950" textAnchor="middle">DESTINATION</text>

        {/* === STEP SEQUENCER KEYS STRIP === */}
        {renderPads()}

      </svg>
    </div>
  );
};
