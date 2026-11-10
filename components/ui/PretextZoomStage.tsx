import React, { useRef, useState, useLayoutEffect, useEffect } from 'react';

interface PretextZoomStageProps {
  children: React.ReactNode;
  targetWidth: number;
  targetHeight: number;
  className?: string;
}

const computeResponsiveScale = (parentWidth: number, targetWidth: number) => {
  if (parentWidth <= 0) return 1;
  const horizontalHeadroom =
    parentWidth < 640 ? 16 : parentWidth < 1024 ? 32 : 64;
  const requiredWidth = targetWidth + horizontalHeadroom;
  const rawScale = Math.min(1.02, parentWidth / requiredWidth);
  return Math.max(0.32, Number(rawScale.toFixed(4)));
};

export const PretextZoomStage: React.FC<PretextZoomStageProps> = ({
  children,
  targetWidth,
  targetHeight,
  className = '',
}) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // Measure synchronously before paint to eliminate initial scale jump
  useLayoutEffect(() => {
    if (outerRef.current) {
      const width = outerRef.current.getBoundingClientRect().width;
      setScale(computeResponsiveScale(width, targetWidth));
    }
  }, [targetWidth]);

  useEffect(() => {
    if (!outerRef.current) return;

    // Stable resize observer on parent container (AGENTS.md Rule 4 compliance)
    const observer = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const parentWidth = entries[0].contentRect.width;
      const nextScale = computeResponsiveScale(parentWidth, targetWidth);
      setScale((prev) => (prev !== nextScale ? nextScale : prev));
    });

    observer.observe(outerRef.current);
    return () => observer.disconnect();
  }, [targetWidth]);

  const scaledHeight = Math.ceil(targetHeight * scale);

  return (
    <div
      ref={outerRef}
      className={`w-full flex flex-col items-center justify-start overflow-x-clip pt-1 md:pt-2 pb-4 md:pb-6 ${className}`}
    >
      <div
        style={{
          height: `${scaledHeight}px`,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
        }}
        className="relative"
      >
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top center',
            width: `${targetWidth}px`,
            position: 'absolute',
            top: 0,
          }}
          className="shrink-0"
        >
          {children}
        </div>
      </div>
    </div>
  );
};
