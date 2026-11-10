import React from 'react';

export const InteractiveZone = ({
  isActive,
  isDimmed,
  onClick,
  onMouseEnter,
  onMouseLeave,
  children,
  r = 25,
  className = '',
}: {
  isActive: boolean;
  isDimmed: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  children?: React.ReactNode;
  r?: number;
  className?: string;
}) => {
  return (
    <g
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`cursor-pointer group transition-opacity duration-150 ${
        isDimmed ? 'opacity-25' : 'opacity-100'
      } ${className}`}
    >
      <circle
        cx="0"
        cy="0"
        r={r}
        className={`transition-opacity duration-150 pointer-events-none ${
          isActive
            ? 'fill-blue-500/15 stroke-blue-400/60 stroke-[1.5px] opacity-100'
            : 'fill-white/10 stroke-transparent opacity-0 group-hover:opacity-100'
        }`}
      />
      {children}
    </g>
  );
};

export const SvgKnob = ({
  cx,
  cy,
  r,
  color,
  label,
  subLabel,
  rotation = -45,
  isActive,
  isDimmed,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: any) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <InteractiveZone
      isActive={isActive}
      isDimmed={isDimmed}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      r={r + 14}
    >
      <circle cx="0" cy="0" r={r + 10} fill="transparent" />
      <circle
        cx="0"
        cy="0"
        r={r}
        fill={color}
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <line
        x1="0"
        y1="0"
        x2="0"
        y2={-(r * 0.7)}
        stroke={['#E6E6E6', '#EBCB2E'].includes(color) ? '#1a1a1a' : 'white'}
        strokeWidth="3"
        strokeLinecap="round"
        transform={`rotate(${rotation})`}
      />
      <text
        y={r + 16}
        className="text-[10px] font-bold fill-[#222] text-center pointer-events-none"
        textAnchor="middle"
      >
        {label}
      </text>
      <text
        y={r + 26}
        className="text-[7px] font-bold fill-[#666] text-center tracking-wider pointer-events-none"
        textAnchor="middle"
      >
        {subLabel}
      </text>
    </InteractiveZone>
  </g>
);

export const SvgButton = ({
  cx,
  cy,
  color,
  label,
  isActive,
  isDimmed,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: any) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <InteractiveZone
      isActive={isActive}
      isDimmed={isDimmed}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      r={22}
    >
      <circle cx="0" cy="0" r={16} fill="transparent" />
      <circle
        cx="0"
        cy="0"
        r={10}
        fill={color}
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <text
        y={25}
        className="text-[9px] font-bold fill-[#222] text-center pointer-events-none"
        textAnchor="middle"
      >
        {label}
      </text>
    </InteractiveZone>
  </g>
);

export const SvgFootswitch = ({
  cx,
  cy,
  label1,
  label2,
  gradientId = 'footswitch-grad',
  isActive,
  isDimmed,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: any) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <InteractiveZone
      isActive={isActive}
      isDimmed={isDimmed}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      r={45}
    >
      <circle
        cx="0"
        cy="0"
        r={35}
        fill={`url(#${gradientId})`}
        stroke="#999"
        strokeWidth="2"
      />
      <circle cx="0" cy="0" r={15} fill="#ccc" stroke="#666" strokeWidth="1" />
      {label1 && (
        <text
          x={0}
          y={-50}
          className="text-[10px] font-bold fill-[#222]"
          textAnchor="middle"
        >
          {label1}
        </text>
      )}
      {label2 && (
        <text
          x={0}
          y={55}
          className="text-[10px] font-bold fill-[#D03030]"
          textAnchor="middle"
        >
          {label2}
        </text>
      )}
    </InteractiveZone>
  </g>
);
