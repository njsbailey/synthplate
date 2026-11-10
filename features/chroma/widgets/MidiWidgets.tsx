
import React, { useState } from 'react';
import { Filter, ArrowRight, ArrowLeftRight, Activity, Radio, Clock } from 'lucide-react';

export const MidiChannelGuide = () => {
  const [knobVal, setKnobVal] = useState(1);
  const groupIndex = Math.floor((knobVal - 1) / 4); // 0, 1, 2, 3
  const ledIndex = (knobVal - 1) % 4; // 0, 1, 2, 3

  return (
    <div className="font-mono text-[10px]">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-bold text-white uppercase tracking-widest flex items-center gap-2">
            MIDI_CHANNEL_CFG
        </h4>
        <span className="text-[9px] text-orange-500 border border-orange-500/50 px-1 py-0.5">SRC: TILT_KNOB</span>
      </div>

      <p className="text-[10px] text-gray-400 mb-4 leading-relaxed">
        // GLOBAL INPUT CHANNEL (1-16) <br/>
        // APPLIES TO DIN & USB PORTS <br/>
        // REJECTS ALL OTHER TRAFFIC
      </p>

      <div className="space-y-6">
        {/* Interactive Knob */}
        <div className="border border-gray-800 p-2">
           <div className="flex items-center justify-between mb-1 text-gray-500 text-[9px]">
               <span>SELECTOR</span>
               <span className="text-base font-bold text-white">CH_{knobVal.toString().padStart(2, '0')}</span>
           </div>
           <input 
              type="range" 
              min="1" max="16" 
              value={knobVal} 
              onChange={(e) => setKnobVal(Number(e.target.value))}
              className="w-full h-1 bg-gray-800 appearance-none cursor-pointer accent-orange-500"
           />
           <div className="flex justify-between text-[8px] text-gray-600 mt-1 font-mono">
               <span>1</span><span>16</span>
           </div>
        </div>

        {/* Visual Feedback of Pedal LEDs */}
        <div className="grid grid-cols-4 gap-1 text-center">
            {['A', 'B', 'C', 'D'].map((g, i) => {
               const isActiveGroup = i === groupIndex;
               const color = ['#E04F2F', '#EBCB2E', '#56BD5B', '#4DBCE9'][i];
               
               return (
                 <div key={g} className={`p-1 border flex flex-col items-center ${isActiveGroup ? 'border-gray-500 bg-white/5' : 'border-transparent opacity-30'}`}>
                    <div className="w-4 h-4 mb-1 flex items-center justify-center text-[8px] font-bold text-black" style={{ backgroundColor: isActiveGroup ? color : '#333' }}>
                        {g}
                    </div>
                    <div className="flex flex-col gap-0.5 w-2">
                        {[0, 1, 2, 3].map((l) => (
                           <div 
                              key={l} 
                              className={`w-full h-0.5 ${isActiveGroup && l === ledIndex ? 'bg-white' : 'bg-gray-800'}`}
                           />
                        ))}
                    </div>
                 </div>
               )
            })}
        </div>

        {/* Filter Visualization Diagram */}
        <div className="border-l border-dashed border-gray-700 pl-3">
             <div className="text-[9px] uppercase text-gray-500 mb-2">
                 &gt; LOGIC_GATE_STATUS
             </div>
             
             <div className="space-y-1">
                {[
                   { ch: knobVal === 1 ? 16 : knobVal - 1, label: 'ignore' },
                   { ch: knobVal, label: 'pass' },
                   { ch: knobVal === 16 ? 1 : knobVal + 1, label: 'ignore' }
                ].map((item, idx) => {
                    const isPass = item.label === 'pass';
                    return (
                        <div key={idx} className={`flex items-center gap-2 ${isPass ? 'opacity-100' : 'opacity-40'}`}>
                            <div className="w-8 text-[8px] text-gray-500 text-right">{item.ch}</div>
                            <div className="flex-1 flex items-center gap-2">
                                <div className={`w-1 h-1 ${isPass ? 'bg-green-500' : 'bg-red-900'}`}></div>
                                <div className={`h-px flex-1 ${isPass ? 'bg-green-500' : 'bg-gray-800'}`}></div>
                                <span className={`text-[8px] uppercase ${isPass ? 'text-green-500' : 'text-red-900'}`}>
                                    {isPass ? 'PASS' : 'DROP'}
                                </span>
                            </div>
                        </div>
                    )
                })}
             </div>
        </div>
      </div>
    </div>
  )
};

export const RoutingGuide = () => {
    const [mode, setMode] = useState(0);
    const modes = [
        { name: 'INTERFACE', sub: 'USB<->DIN', desc: 'BIDIRECTIONAL TRAFFIC', clock: true },
        { name: 'INT_NO_CLK', sub: 'USB<->DIN', desc: 'NO CLOCK SYNC', clock: false },
        { name: 'THRU_MODE', sub: 'DIN->DIN', desc: 'DIN PASSTHROUGH', clock: true },
        { name: 'THRU_NC', sub: 'DIN->DIN', desc: 'DIN PASS NO CLOCK', clock: false },
    ];
    const current = modes[mode];

    return (
        <div className="font-mono text-[10px]">
            <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-white uppercase tracking-widest flex items-center gap-2">
                   ROUTING_MATRIX
                </h4>
                <span className="text-[9px] text-yellow-500 border border-yellow-500/50 px-1 py-0.5">SRC: RATE_KNOB</span>
            </div>
            
            <div className="flex gap-px mb-4 border border-gray-700">
                {modes.map((m, i) => (
                    <button key={i} onClick={() => setMode(i)} className={`flex-1 py-1 flex items-center justify-center text-[9px] ${mode === i ? 'bg-yellow-600 text-black font-bold' : 'bg-transparent text-gray-500 hover:bg-white/5'}`}>
                        M{i+1}
                    </button>
                ))}
            </div>

            <div className="mb-4">
                 <div className="text-sm font-bold text-white">&gt; {current.name}</div>
                 <div className="text-[9px] text-yellow-500 mb-2">[{current.sub}]</div>
                 <p className="text-[10px] text-gray-400 border-l border-gray-700 pl-2">{current.desc}</p>
            </div>

            <div className="border border-gray-800 p-2 flex items-center justify-between">
                 <span className="text-[9px] text-gray-500">CLOCK_FILTER</span>
                 <span className={`text-[9px] font-bold ${current.clock ? "text-green-500" : "text-red-500"}`}>
                     {current.clock ? "ALLOWED" : "BLOCKED"}
                 </span>
            </div>
        </div>
    )
}

export const ClockGuide = () => {
    const [mode, setMode] = useState(0);
    const modes = [
        { name: 'AUTO', sub: 'USB_PRIO', desc: 'USB > DIN > INT' },
        { name: 'USB_ONLY', sub: 'FORCE_USB', desc: 'IGNORE DIN' },
        { name: 'DIN_ONLY', sub: 'FORCE_DIN', desc: 'IGNORE USB' },
        { name: 'INTERNAL', sub: 'TAP_TEMPO', desc: 'MANUAL ONLY' },
    ];
    const current = modes[mode];

    return (
        <div className="font-mono text-[10px]">
            <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-white uppercase tracking-widest flex items-center gap-2">
                   CLOCK_SOURCE
                </h4>
                <span className="text-[9px] text-green-500 border border-green-500/50 px-1 py-0.5">SRC: TIME_KNOB</span>
            </div>

            <div className="grid grid-cols-4 gap-1 mb-4">
                {modes.map((m, i) => (
                    <button 
                        key={i} 
                        onClick={() => setMode(i)} 
                        className={`py-2 border text-[8px] flex flex-col items-center justify-center gap-1 ${mode === i ? 'border-green-500 text-green-400 bg-green-900/10' : 'border-gray-800 text-gray-600 hover:border-gray-600'}`} 
                    >
                         <span>{['AUTO','USB','DIN','INT'][i]}</span>
                    </button>
                ))}
            </div>
            
            <div className="border-t border-b border-gray-800 py-3 relative">
                <div className="text-xs font-bold text-white mb-0.5">&gt; {current.name}</div>
                <div className="text-[9px] text-green-600 uppercase mb-1">[{current.sub}]</div>
                <p className="text-[10px] text-gray-400">{current.desc}</p>
            </div>
        </div>
    )
}
