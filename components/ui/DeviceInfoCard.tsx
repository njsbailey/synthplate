import React from 'react';
import { X } from 'lucide-react';

export interface DeviceInfoCardProps {
  label: string;
  subLabel?: string;
  modeLabel?: string;
  description: string;
  secondaryText?: string;
  midiCc?: string;
  color: string;
  onDismiss: () => void;
  extraContent?: React.ReactNode;
}

export const DeviceInfoCard: React.FC<DeviceInfoCardProps> = ({
  label,
  subLabel,
  modeLabel,
  description,
  secondaryText,
  midiCc,
  color,
  onDismiss,
  extraContent,
}) => {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="bg-[#11141c]/95 backdrop-blur-xl border border-gray-700/80 p-5 rounded-xl text-left shadow-2xl w-[320px] z-50 transition-all duration-150"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3 pb-3 border-b border-gray-800">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-medium text-gray-400 mb-1">
            {modeLabel && <span>{modeLabel}</span>}
            {modeLabel && subLabel && <span aria-hidden="true">·</span>}
            {subLabel && <span className="font-mono text-gray-400">{subLabel}</span>}
            {midiCc && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-blue-400 tabular-nums">{midiCc}</span>
              </>
            )}
          </div>
          <h3
            className="text-base font-bold tracking-tight truncate"
            style={{ color }}
          >
            {label}
          </h3>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDismiss();
          }}
          className="text-gray-400 hover:text-white transition-colors p-1.5 hover:bg-gray-800 rounded-md shrink-0"
          aria-label="Close control details"
        >
          <X size={14} />
        </button>
      </div>

      {/* Primary Function Description */}
      <div className="bg-[#171b26] border border-gray-800/80 rounded-lg p-3.5 mb-3">
        <p className="text-xs text-gray-200 leading-relaxed font-normal">
          {description || 'No specific function assigned in this mode.'}
        </p>
      </div>

      {/* Optional Secondary / Shortcut Callout */}
      {secondaryText && secondaryText !== description && (
        <div className="bg-[#141720] border border-gray-800/60 rounded-lg p-3 mb-3">
          <div className="text-[10px] font-semibold text-gray-400 mb-1">
            Secondary / Shift Behavior
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            {secondaryText}
          </p>
        </div>
      )}

      {/* Optional Interactive Widget (MIDI Config, Routing, etc.) */}
      {extraContent && (
        <div className="mt-3 pt-3 border-t border-gray-800">
          {extraContent}
        </div>
      )}

      {/* Subtle Footer */}
      <div className="mt-3 pt-2.5 border-t border-gray-800/60 flex justify-between items-center text-[11px] text-gray-500">
        <span>Hardware Inspector</span>
        <span>Press Esc to close</span>
      </div>
    </div>
  );
};

export const MobileControlDrawer: React.FC<DeviceInfoCardProps & { isOpen: boolean }> = ({
  isOpen,
  label,
  subLabel,
  modeLabel,
  description,
  secondaryText,
  midiCc,
  color,
  onDismiss,
  extraContent,
}) => {
  if (!isOpen) return null;

  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-50 p-4 bg-[#0f1115]/98 backdrop-blur-xl border-t border-gray-800 shadow-2xl max-h-[65vh] overflow-y-auto animate-in slide-in-from-bottom-full duration-200">
      <div className="flex items-start justify-between gap-3 mb-3 pb-2.5 border-b border-gray-800">
        <div>
          <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-0.5">
            {modeLabel && <span>{modeLabel}</span>}
            {modeLabel && subLabel && <span aria-hidden="true">·</span>}
            {subLabel && <span className="font-mono">{subLabel}</span>}
            {midiCc && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-blue-400 tabular-nums">{midiCc}</span>
              </>
            )}
          </div>
          <h3 className="font-bold text-base" style={{ color }}>
            {label}
          </h3>
        </div>
        <button
          onClick={onDismiss}
          className="p-1.5 text-gray-400 hover:text-white bg-gray-800/70 rounded-md"
          aria-label="Close drawer"
        >
          <X size={16} />
        </button>
      </div>

      <p className="text-xs text-gray-200 leading-relaxed mb-3 bg-[#161922] p-3 rounded-lg border border-gray-800">
        {description || 'No specific function assigned in this mode.'}
      </p>

      {secondaryText && secondaryText !== description && (
        <div className="bg-[#141720] border border-gray-800/60 rounded-lg p-3 mb-3">
          <div className="text-[10px] font-semibold text-gray-400 mb-1">
            Secondary / Shift Behavior
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            {secondaryText}
          </p>
        </div>
      )}

      {extraContent && <div className="mt-3">{extraContent}</div>}
    </div>
  );
};
