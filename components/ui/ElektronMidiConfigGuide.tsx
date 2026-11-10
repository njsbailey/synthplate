import React, { useState } from 'react';
import { ArrowRight, Settings, Check, X } from 'lucide-react';

interface ElektronMidiConfigGuideProps {
  deviceName: string;
  trackCount: number;
  defaultFxChannel: number;
}

export const ElektronMidiConfigGuide: React.FC<ElektronMidiConfigGuideProps> = ({
  deviceName,
  trackCount,
  defaultFxChannel,
}) => {
  const [activeTab, setActiveTab] = useState<'channels' | 'filters' | 'sync'>('channels');

  return (
    <div className="bg-[#1a1b1d] border border-gray-700 rounded-lg p-4 font-mono text-gray-200 max-w-full">
      <div className="flex items-center gap-2 mb-4 border-b border-gray-700 pb-2">
        <Settings size={16} className="text-orange-400" />
        <h3 className="text-sm font-bold uppercase tracking-wider text-white">MIDI CONFIGURATION</h3>
      </div>

      <div className="flex gap-1 mb-4">
        <button
          onClick={() => setActiveTab('channels')}
          className={`px-3 py-1 text-[10px] uppercase font-bold border rounded-sm transition-colors ${
            activeTab === 'channels'
              ? 'bg-gray-700 border-gray-500 text-white'
              : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          Channels
        </button>
        <button
          onClick={() => setActiveTab('filters')}
          className={`px-3 py-1 text-[10px] uppercase font-bold border rounded-sm transition-colors ${
            activeTab === 'filters'
              ? 'bg-gray-700 border-gray-500 text-white'
              : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          Port Config
        </button>
        <button
          onClick={() => setActiveTab('sync')}
          className={`px-3 py-1 text-[10px] uppercase font-bold border rounded-sm transition-colors ${
            activeTab === 'sync'
              ? 'bg-gray-700 border-gray-500 text-white'
              : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          Sync
        </button>
      </div>

      <div className="min-h-[200px]">
        {activeTab === 'channels' && (
          <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-[10px] text-gray-400 mb-2">
              MENU &gt; MIDI CONFIG &gt; CHANNELS
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="border border-gray-800 p-2 rounded bg-black/20">
                <div className="font-bold text-orange-400 mb-1">TRACK CHANNELS</div>
                <p className="text-gray-500 leading-relaxed">
                  Default: Tracks 1-{trackCount} correspond to Channels 1-{trackCount}.
                </p>
                <div className="mt-2 flex items-center gap-1">
                  <span className="bg-gray-800 px-1 rounded">TRK 1</span> <ArrowRight size={8} />{' '}
                  <span className="text-white">CH 1</span>
                </div>
                <div className="mt-1 flex items-center gap-1">
                  <span className="bg-gray-800 px-1 rounded">TRK 9</span> <ArrowRight size={8} />{' '}
                  <span className="text-white">CH 9</span>
                </div>
              </div>

              <div className="border border-gray-800 p-2 rounded bg-black/20">
                <div className="font-bold text-blue-400 mb-1">FX CHANNEL</div>
                <p className="text-gray-500 leading-relaxed">
                  Dedicated channel for controlling global FX parameters.
                </p>
                <div className="mt-2 flex items-center gap-1">
                  <span className="bg-gray-800 px-1 rounded">FX CH</span> <ArrowRight size={8} />{' '}
                  <span className="text-white">CH {defaultFxChannel} (Default)</span>
                </div>
              </div>
            </div>

            <div className="bg-orange-900/10 border border-orange-900/30 p-2 rounded text-[10px] text-orange-200/80 mt-2">
              <strong>Note:</strong> Set a channel to 'OFF' to disable incoming MIDI for that track. This prevents conflicts when using an external keyboard on the Auto Channel.
            </div>
          </div>
        )}

        {activeTab === 'filters' && (
          <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-[10px] text-gray-400 mb-2">
              MENU &gt; MIDI CONFIG &gt; PORT CONFIG
            </div>

            <div className="border border-gray-800 rounded overflow-hidden">
              <table className="w-full text-[10px] text-left">
                <thead className="bg-gray-800 text-gray-300">
                  <tr>
                    <th className="p-2">Parameter</th>
                    <th className="p-2">Options</th>
                    <th className="p-2">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  <tr>
                    <td className="p-2 font-bold text-white">INPUT FROM</td>
                    <td className="p-2 text-cyan-400">USB / MIDI / USB+MIDI</td>
                    <td className="p-2 text-gray-500">Select physical ports for incoming data.</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-bold text-white">OUTPUT TO</td>
                    <td className="p-2 text-cyan-400">USB / MIDI / USB+MIDI</td>
                    <td className="p-2 text-gray-500">Select ports for outgoing data.</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-bold text-white">RECEIVE NOTES</td>
                    <td className="p-2">
                      <Check size={10} className="inline text-green-500" /> /{' '}
                      <X size={10} className="inline text-red-500" />
                    </td>
                    <td className="p-2 text-gray-500">Filter incoming Note On/Off messages.</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-bold text-white">RECEIVE CC/NRPN</td>
                    <td className="p-2">
                      <Check size={10} className="inline text-green-500" /> /{' '}
                      <X size={10} className="inline text-red-500" />
                    </td>
                    <td className="p-2 text-gray-500">Filter incoming Control Change automation.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'sync' && (
          <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-[10px] text-gray-400 mb-2">
              MENU &gt; MIDI CONFIG &gt; SYNC
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between border border-gray-800 p-2 rounded hover:bg-white/5 cursor-help transition-colors">
                <div>
                  <div className="text-[10px] font-bold text-white">CLOCK RECEIVE</div>
                  <div className="text-[9px] text-gray-500">Sync to external tempo (DAW/Hardware)</div>
                </div>
                <div className="w-8 h-4 bg-green-900 rounded-full relative">
                  <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-green-500 rounded-full shadow"></div>
                </div>
              </div>

              <div className="flex items-center justify-between border border-gray-800 p-2 rounded hover:bg-white/5 cursor-help transition-colors">
                <div>
                  <div className="text-[10px] font-bold text-white">CLOCK SEND</div>
                  <div className="text-[9px] text-gray-500">Send {deviceName} tempo to other gear</div>
                </div>
                <div className="w-8 h-4 bg-gray-800 rounded-full relative">
                  <div className="absolute left-0.5 top-0.5 w-3 h-3 bg-gray-500 rounded-full"></div>
                </div>
              </div>

              <div className="flex items-center justify-between border border-gray-800 p-2 rounded hover:bg-white/5 cursor-help transition-colors">
                <div>
                  <div className="text-[10px] font-bold text-white">PROG CH RECEIVE</div>
                  <div className="text-[9px] text-gray-500">Switch patterns via MIDI PC messages</div>
                </div>
                <div className="w-8 h-4 bg-green-900 rounded-full relative">
                  <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-green-500 rounded-full shadow"></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
