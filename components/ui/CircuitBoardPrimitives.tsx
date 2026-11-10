import React, { useRef, useMemo } from 'react';

interface CircuitLabelProps {
  activeId: string | null;
  origin: { x: number; y: number } | null;
  color?: string;
  canvasWidth?: number;
  canvasHeight?: number;
  children: React.ReactNode;
  onDismiss: () => void;
  offsetY?: number;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const CARD_WIDTH = 320;
const STAGE_MARGIN = 12;

const calculateCircuitPath = (
  startX: number,
  startY: number,
  endX: number,
  endY: number
) => {
  const r = 12;
  const dx = endX - startX;
  const dy = endY - startY;
  const xDir = dx >= 0 ? 1 : -1;
  const yDir = dy >= 0 ? 1 : -1;

  if (Math.abs(dy) < r * 2.2) {
    return `M ${startX},${startY} L ${endX},${endY}`;
  }

  const elbowX =
    startX + xDir * Math.min(64, Math.max(28, Math.abs(dx) * 0.45));

  return `
    M ${startX},${startY}
    L ${elbowX - r * xDir},${startY}
    Q ${elbowX},${startY} ${elbowX},${startY + r * yDir}
    L ${elbowX},${endY - r * yDir}
    Q ${elbowX},${endY} ${elbowX + r * xDir},${endY}
    L ${endX},${endY}
  `;
};

export const CircuitLabelEngine: React.FC<CircuitLabelProps> = ({
  activeId,
  origin,
  color = '#60A5FA',
  canvasWidth = 600,
  canvasHeight = 520,
  children,
  offsetY = -40,
  onMouseEnter,
  onMouseLeave,
}) => {
  const lastActiveRef = useRef<{
    origin: { x: number; y: number };
    color: string;
    children: React.ReactNode;
  } | null>(null);

  const isActive = !!activeId && !!origin;

  if (isActive && origin) {
    lastActiveRef.current = { origin, color, children };
  }

  const currentData =
    isActive && origin ? { origin, color, children } : lastActiveRef.current;

  const geometry = useMemo(() => {
    if (!currentData) return null;
    const { origin: o } = currentData;

    // Place the inspection card on the opposite horizontal half of the faceplate
    // while clamping strictly within the canvas bounds so it never clips horizontally.
    const isOriginOnLeftHalf = o.x < canvasWidth / 2;

    let cardLeft: number;
    let endX: number;

    const minLeft = STAGE_MARGIN;
    const maxLeft = Math.max(STAGE_MARGIN, canvasWidth - CARD_WIDTH - STAGE_MARGIN);

    if (isOriginOnLeftHalf) {
      cardLeft = Math.min(
        Math.max(o.x + 56, canvasWidth * 0.48),
        maxLeft
      );
      endX = cardLeft;
    } else {
      const desiredRight = Math.min(o.x - 56, canvasWidth * 0.52);
      cardLeft = Math.max(minLeft, desiredRight - CARD_WIDTH);
      endX = cardLeft + CARD_WIDTH;
    }

    // Clamp vertical position so the card stays comfortably within the stage height
    const estimatedCardHeight = 230;
    const maxCardTop = Math.max(
      STAGE_MARGIN,
      canvasHeight - estimatedCardHeight - STAGE_MARGIN
    );
    const desiredCardTop = o.y + offsetY - 28;
    const cardTop = Math.max(STAGE_MARGIN, Math.min(maxCardTop, desiredCardTop));

    // Anchor the trace endpoint directly to the card's side terminal connector
    const connectorOffsetY = 28;
    const endY = cardTop + connectorOffsetY;

    const pathData = calculateCircuitPath(o.x, o.y, endX, endY);

    return {
      o,
      endX,
      endY,
      cardLeft,
      cardTop,
      connectorOffsetY,
      isOriginOnLeftHalf,
      pathData,
    };
  }, [currentData, canvasWidth, canvasHeight, offsetY]);

  if (!currentData || !geometry) return null;

  const { color: c, children: content } = currentData;
  const {
    o,
    cardLeft,
    cardTop,
    connectorOffsetY,
    isOriginOnLeftHalf,
    pathData,
  } = geometry;

  const cardStyle: React.CSSProperties = {
    position: 'absolute',
    top: `${cardTop}px`,
    left: `${cardLeft}px`,
    width: `${CARD_WIDTH}px`,
    zIndex: 50,
  };

  return (
    <>
      <svg className="hidden md:block absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible z-30">
        <path
          d={pathData}
          fill="none"
          stroke={c}
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="round"
          style={{
            strokeDasharray: 1200,
            strokeDashoffset: isActive ? 0 : 1200,
            transition: isActive
              ? 'stroke-dashoffset 0.28s cubic-bezier(0.23, 1, 0.32, 1)'
              : 'stroke-dashoffset 0.15s ease-in',
          }}
        />

        <rect
          x={o.x - 14}
          y={o.y - 14}
          width="28"
          height="28"
          rx="4"
          fill="none"
          stroke={c}
          strokeWidth="1.5"
          className={`transition-opacity duration-200 ${
            isActive ? 'opacity-90' : 'opacity-0'
          }`}
        />

        <rect
          x={o.x - 3.5}
          y={o.y - 3.5}
          width="7"
          height="7"
          fill={c}
          className={`transition-transform duration-150 ease-out ${
            isActive ? 'scale-100' : 'scale-0'
          }`}
          style={{ transformOrigin: 'center' }}
        />
      </svg>

      {/* Mobile target reticle when a control is selected */}
      <svg className="md:hidden absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible z-30">
        <rect
          x={o.x - 16}
          y={o.y - 16}
          width="32"
          height="32"
          rx="6"
          fill="none"
          stroke={c}
          strokeWidth="2.5"
          className={`transition-opacity duration-200 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </svg>

      <div
        style={cardStyle}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className={`hidden md:block transition-all duration-150 ease-out ${
          isActive
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-1 pointer-events-none'
        }`}
      >
        <div
          className={`absolute w-2 h-2 z-50 transition-opacity duration-150 ${
            isActive ? 'opacity-100' : 'opacity-0'
          } ${isOriginOnLeftHalf ? '-left-[5px]' : '-right-[5px]'}`}
          style={{
            top: `${connectorOffsetY - 4}px`,
            backgroundColor: c,
          }}
        />
        {content}
      </div>
    </>
  );
};
