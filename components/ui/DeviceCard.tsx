import React, { useState, useMemo, useRef, useLayoutEffect, useEffect } from 'react';
import { Layers, CornerDownRight, ChevronDown } from 'lucide-react';
import { prepare, layout } from '../../utils/pretext';
import { DeviceConfig } from '../../types';

interface DeviceCardProps {
  device: DeviceConfig;
  onSelect: (id: string) => void;
  getIconWidthClass: (id: string) => string;
}

const FONT_FAMILY = 'ui-sans-serif, system-ui, -apple-system, sans-serif';
const FONT_SIZE_PX = 13;
const FONT_SPEC = `${FONT_SIZE_PX}px ${FONT_FAMILY}`;
const LINE_HEIGHT_PX = 18;
const PADDING_OFFSET = 48; // p-6 (24px left + 24px right)
const WORKFLOW_ICON_OFFSET = 18; // 10px icon + 8px gap-2

export const DeviceCard: React.FC<DeviceCardProps> = ({
  device,
  onSelect,
  getIconWidthClass,
}) => {
  const [isWorkflowsOpen, setIsWorkflowsOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardWidth, setCardWidth] = useState(0);

  // Measure synchronously on mount to prevent initial height jump
  useLayoutEffect(() => {
    if (cardRef.current) {
      const initialWidth = Math.round(cardRef.current.getBoundingClientRect().width);
      if (initialWidth > 0) setCardWidth(initialWidth);
    }
  }, []);

  // Track stable card width via ResizeObserver (AGENTS.md Rule 4)
  useEffect(() => {
    if (!cardRef.current) return;

    const observer = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const nextWidth = Math.round(entries[0].contentRect.width);
      setCardWidth((prev) => (prev !== nextWidth ? nextWidth : prev));
    });

    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  // 1. Prepare Description once (OffscreenCanvas glyph measuring cache)
  const preparedDescription = useMemo(() => {
    return prepare(device.description, FONT_SPEC, { whiteSpace: 'normal' });
  }, [device.description]);

  // 2. Perform Pretext layout calculations based on current resize width
  const descLayout = useMemo(() => {
    const usableWidth = Math.max(0, cardWidth - PADDING_OFFSET);
    if (usableWidth <= 0) {
      return { lineCount: 2, height: LINE_HEIGHT_PX * 2 };
    }
    return layout(preparedDescription, usableWidth, LINE_HEIGHT_PX);
  }, [preparedDescription, cardWidth]);

  const workflowsList = device.workflows || [];

  // Prepare each workflow item individually for exact per-item height summation
  const preparedWorkflowItems = useMemo(() => {
    return workflowsList.map((wf) =>
      prepare(wf, FONT_SPEC, { whiteSpace: 'normal' })
    );
  }, [workflowsList]);

  const workflowsDrawerHeight = useMemo(() => {
    if (preparedWorkflowItems.length === 0) return 0;
    const usableWidth = Math.max(
      0,
      cardWidth - PADDING_OFFSET - WORKFLOW_ICON_OFFSET
    );
    if (usableWidth <= 0) return preparedWorkflowItems.length * 36 + 24;

    const textHeight = preparedWorkflowItems.reduce((sum, item) => {
      return sum + layout(item, usableWidth, LINE_HEIGHT_PX).height;
    }, 0);

    const verticalGaps = Math.max(0, preparedWorkflowItems.length - 1) * 10; // space-y-2.5 = 10px
    const verticalPadding = 24; // py-3 = 24px
    return textHeight + verticalGaps + verticalPadding;
  }, [preparedWorkflowItems, cardWidth]);

  return (
    <div
      ref={cardRef}
      onClick={() => onSelect(device.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(device.id);
        }
      }}
      className="group relative flex flex-col bg-[#111318] hover:bg-[#151821] border border-gray-800/80 hover:border-gray-700 rounded-2xl transition-colors duration-150 cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
    >
      {/* Main Asset Header Area */}
      <div className="p-6">
        <div className="relative w-full aspect-[16/10] bg-[#0b0d11] border border-gray-800/60 rounded-xl flex items-center justify-center p-4 overflow-hidden mb-5">
          <div
            className={`relative transition-transform duration-200 ease-out group-hover:scale-[1.03] will-change-transform ${getIconWidthClass(
              device.id
            )}`}
          >
            {device.icon ? (
              device.icon
            ) : (
              <div className="w-16 h-16 bg-gray-900/50 rounded-xl flex items-center justify-center border border-gray-800 text-gray-600">
                <Layers size={32} />
              </div>
            )}
          </div>
        </div>

        {/* Text Title & Clean Unboxed Metadata */}
        <div className="mb-2.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-gray-500 mb-1">
            <span>{device.manufacturer}</span>
            <span aria-hidden="true">·</span>
            <span>{device.category}</span>
            {device.version && device.version !== 'N/A' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-gray-400">
                  v{device.version}
                </span>
              </>
            )}
          </div>
          <h3 className="text-lg font-bold text-gray-100 group-hover:text-blue-400 transition-colors tracking-tight">
            {device.name}
          </h3>
        </div>

        {/* Dynamic Pretext Measured Description Display (AGENTS.md Rule 3) */}
        <div
          className="text-gray-400 select-none overflow-hidden"
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: `${FONT_SIZE_PX}px`,
            lineHeight: `${LINE_HEIGHT_PX}px`,
            minHeight: `${descLayout.height}px`,
          }}
        >
          {device.description}
        </div>
      </div>

      {/* Expandable Key Workflows & Shortcuts List */}
      {workflowsList.length > 0 && (
        <div className="border-t border-gray-800/60 bg-[#0d0f14] px-6 py-2.5 mt-auto">
          <button
            type="button"
            aria-expanded={isWorkflowsOpen}
            onClick={(e) => {
              e.stopPropagation();
              setIsWorkflowsOpen((prev) => !prev);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.stopPropagation();
              }
            }}
            className="w-full flex items-center justify-between py-1 text-xs text-gray-400 hover:text-white transition-colors"
          >
            <span className="font-semibold text-[11px] tracking-wide">
              Shortcuts & Key Workflows ({workflowsList.length})
            </span>
            <ChevronDown
              size={14}
              className="text-gray-500 transition-transform duration-200"
              style={{
                transform: isWorkflowsOpen ? 'rotate(180deg)' : 'rotate(0)',
              }}
            />
          </button>

          {/* Interactive Pretext Collapsible Drawer */}
          <div
            style={{
              maxHeight: isWorkflowsOpen ? `${workflowsDrawerHeight}px` : '0px',
              opacity: isWorkflowsOpen ? 1 : 0,
            }}
            className="transition-all duration-200 ease-out overflow-hidden"
          >
            <div className="py-3 space-y-2.5">
              {workflowsList.map((wf, idx) => {
                const parts = wf.split(':');
                const title = parts[0];
                const content = parts.slice(1).join(':');
                return (
                  <div
                    key={idx}
                    className="flex gap-2"
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontSize: `${FONT_SIZE_PX}px`,
                      lineHeight: `${LINE_HEIGHT_PX}px`,
                    }}
                  >
                    <div className="text-blue-400 shrink-0 mt-1">
                      <CornerDownRight size={10} />
                    </div>
                    <div className="text-gray-400">
                      <strong className="text-gray-200 font-semibold">
                        {title}:
                      </strong>
                      {content}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
