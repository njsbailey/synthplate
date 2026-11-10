import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

export interface GuideModeOption<T extends string = string> {
  id: T;
  label: string;
  icon: React.ReactNode;
  activeColor: string;
  instruction: React.ReactNode;
  sub?: string;
}

interface GuideHeaderProps<T extends string> {
  deviceName: string;
  manufacturer?: string;
  version?: string;
  modes: GuideModeOption<T>[];
  currentMode: T;
  onModeChange: (mode: T) => void;
  activeControlLabel?: string | null;
  onClearSelection: () => void;
  onBack?: () => void;
}

export function GuideHeader<T extends string>({
  deviceName,
  manufacturer,
  version,
  modes,
  currentMode,
  onModeChange,
  activeControlLabel,
  onClearSelection,
  onBack,
}: GuideHeaderProps<T>) {
  const activeMode = modes.find((m) => m.id === currentMode) || modes[0];

  // Global Escape key listener to dismiss active control selection
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClearSelection();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClearSelection]);

  return (
    <div className="sticky top-0 z-40 w-full bg-[#0f1115]/95 backdrop-blur-md border-b border-gray-800/80 mb-3 md:mb-5 py-2.5 md:py-3 px-3 md:px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-2">
        {/* Top Row: Back Button + Device Title + Mode Switcher Tabs + Clear Action */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-800 hover:bg-gray-700 border border-gray-700 transition-colors text-xs font-semibold text-white whitespace-nowrap shrink-0"
              >
                <ArrowLeft size={13} />
                <span>All Gear</span>
              </button>
            )}
            <div className="flex items-center gap-2 text-xs text-gray-400 min-w-0">
              {manufacturer && (
                <span className="font-medium text-gray-500 hidden sm:inline">
                  {manufacturer}
                </span>
              )}
              {manufacturer && (
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
              )}
              <span className="font-bold text-gray-200 truncate">
                {deviceName}
              </span>
              {version && version !== 'N/A' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-[11px] text-gray-500 tabular-nums shrink-0">
                    v{version}
                  </span>
                </>
              )}
            </div>
          </div>

          {modes.length > 1 && (
            <div className="flex items-center gap-1 p-1 bg-[#14171f] border border-gray-800/90 rounded-lg overflow-x-auto max-w-full">
              {modes.map((m) => {
                const isActive = m.id === currentMode;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onModeChange(m.id);
                      onClearSelection();
                    }}
                    className={`flex items-center gap-1.5 px-2.5 md:px-3 py-1 md:py-1.5 text-[11px] font-semibold rounded-md transition-all whitespace-nowrap shrink-0 ${
                      isActive
                        ? `${m.activeColor} shadow-sm`
                        : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/60'
                    }`}
                  >
                    {m.icon}
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="hidden lg:flex items-center justify-end min-w-[140px]">
            {activeControlLabel ? (
              <button
                type="button"
                onClick={onClearSelection}
                className="text-[11px] font-medium text-gray-300 hover:text-white px-2.5 py-1 rounded-md bg-gray-800/80 hover:bg-gray-700 border border-gray-700/80 transition-colors whitespace-nowrap shrink-0"
              >
                Clear ({activeControlLabel})
              </button>
            ) : (
              <span className="text-[11px] text-gray-500 whitespace-nowrap">
                Select any control to inspect
              </span>
            )}
          </div>
        </div>

        {/* Bottom Row: Physical Hardware Entry & Workflow Instruction */}
        {activeMode && (
          <div className="w-full flex items-center justify-between gap-3 px-3 py-1.5 bg-[#13161e] rounded-lg border border-gray-800/70 text-xs">
            <div className="flex flex-wrap items-center gap-1.5 text-gray-300">
              <span className="font-semibold text-gray-400">
                {activeMode.label}:
              </span>
              <span className="font-medium text-gray-100">
                {activeMode.instruction}
              </span>
            </div>
            {activeMode.sub && (
              <span className="text-[11px] text-gray-400 hidden md:inline-block whitespace-nowrap shrink-0">
                {activeMode.sub}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
