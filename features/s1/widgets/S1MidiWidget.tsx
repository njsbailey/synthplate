
import React from 'react';
import { ArrowRight, Settings, Radio } from 'lucide-react';

export const S1MidiWidget = () => {
  return (
    <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-3 font-mono text-xs w-full">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-700 text-yellow-500">
        <Settings size={14} />
        <h3 className="font-bold tracking-wider">MIDI MENU NAVIGATION</h3>
      </div>

      <div className="space-y-4">
        
        {/* Step 1: Entry */}
        <div className="flex items-center gap-2 text-[10px] text-gray-400">
           <span className="bg-red-900/30 text-red-400 px-1.5 py-0.5 rounded border border-red-900/50">SHIFT</span>
           <span>+</span>
           <span className="bg-yellow-900/30 text-yellow-400 px-1.5 py-0.5 rounded border border-yellow-900/50">PAD 15 (MENU)</span>
           <ArrowRight size={12} />
           <span className="text-white font-bold bg-black px-2 py-0.5 rounded font-mono text-red-500 border border-red-900/30">mid</span>
        </div>

        {/* Step 2: Channel Config */}
        <div className="bg-white/5 p-3 rounded border border-white/10">
            <div className="flex justify-between items-center mb-2">
                <span className="text-white font-bold">CHANNEL FILTER</span>
                <span className="text-[9px] text-gray-500">ENTER [PAD 2]</span>
            </div>
            
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <span className="text-red-400 font-mono bg-black px-1.5 rounded">rCh</span>
                    <span className="text-gray-400 text-[10px]">Receive Channel</span>
                    <div className="flex gap-1">
                        <span className="bg-green-900/30 text-green-400 px-1 rounded border border-green-900/50">1-16</span>
                        <span className="bg-gray-800 text-gray-400 px-1 rounded">OFF</span>
                    </div>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-red-400 font-mono bg-black px-1.5 rounded">tCh</span>
                    <span className="text-gray-400 text-[10px]">Transmit Channel</span>
                    <div className="flex gap-1">
                        <span className="bg-green-900/30 text-green-400 px-1 rounded border border-green-900/50">1-16</span>
                        <span className="bg-gray-800 text-gray-400 px-1 rounded">OFF</span>
                    </div>
                </div>
            </div>
            <p className="mt-2 text-[9px] text-gray-500 leading-tight">
                * Setting a specific channel filters all others. Set to 'OFF' to disable.
            </p>
        </div>

        {/* Step 3: Sync & Thru */}
        <div className="grid grid-cols-2 gap-2">
            <div className="bg-white/5 p-2 rounded border border-white/10">
                <div className="text-red-400 font-mono bg-black px-1.5 rounded w-min mb-1">SyC</div>
                <div className="text-[9px] text-gray-400 mb-1">CLOCK SYNC</div>
                <div className="text-[10px] text-white font-bold">
                    Aut / Int / Mid / USB
                </div>
            </div>
            <div className="bg-white/5 p-2 rounded border border-white/10">
                <div className="text-red-400 font-mono bg-black px-1.5 rounded w-min mb-1">Thr</div>
                <div className="text-[9px] text-gray-400 mb-1">SOFT THRU</div>
                <div className="text-[10px] text-white font-bold">
                    On / Off
                </div>
            </div>
        </div>

        {/* Legend */}
        <div className="flex justify-between text-[9px] text-gray-500 pt-2 border-t border-gray-800">
            <span>[TEMPO]: Select</span>
            <span>[PAD 2]: Enter</span>
            <span>[PAD 1]: Exit</span>
        </div>

      </div>
    </div>
  );
};
