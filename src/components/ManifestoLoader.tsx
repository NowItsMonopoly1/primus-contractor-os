import React, { useEffect, useState } from 'react';
import { Terminal, ShieldCheck, Lock } from 'lucide-react';

const ManifestoLoader = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sequence = [
      { t: 800, action: () => setStep(1) },  // System check
      { t: 1600, action: () => setStep(2) }, // Verifying Integrity
      { t: 2500, action: () => setStep(3) }, // The Creed
      { t: 4000, action: () => onComplete() } // Launch
    ];

    let timeouts: NodeJS.Timeout[] = [];

    sequence.forEach(({ t, action }) => {
      const timeout = setTimeout(action, t);
      timeouts.push(timeout);
    });

    return () => timeouts.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#050505] z-[9999] flex flex-col items-center justify-center font-mono select-none cursor-wait">
      
      {/* Central Identity */}
      <div className="flex items-center gap-3 mb-8 animate-in fade-in duration-700">
        <div className="w-10 h-10 bg-green-500/10 border border-green-500/50 rounded flex items-center justify-center text-green-400">
          <Terminal size={20} />
        </div>
        <span className="text-xl font-bold text-white tracking-widest">
          PRIMUS<span className="text-green-400">QUANT</span>™
        </span>
      </div>

      {/* The Sequence */}
      <div className="h-24 flex flex-col items-center justify-start space-y-3">
        
        {/* Step 1: Connection */}
        {step >= 0 && (
          <div className="text-xs text-gray-500 flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${step >= 1 ? 'bg-green-500' : 'bg-gray-700 animate-pulse'}`}></div>
            <span>ESTABLISHING SECURE RPC UPLINK...</span>
          </div>
        )}

        {/* Step 2: Integrity */}
        {step >= 1 && (
          <div className="text-xs text-gray-500 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className={`w-1.5 h-1.5 rounded-full ${step >= 2 ? 'bg-green-500' : 'bg-gray-700 animate-pulse'}`}></div>
            <span>VERIFYING CHAIN DATA INTEGRITY (LAYER 1)...</span>
          </div>
        )}

        {/* Step 3: The Creed (Plane 3: Culture) */}
        {step >= 2 && (
          <div className="mt-4 text-sm text-white font-light tracking-wide animate-in fade-in slide-in-from-bottom-2 duration-500 bg-gray-900/50 px-4 py-2 border border-gray-800 rounded flex items-center gap-3">
             <ShieldCheck size={14} className="text-green-400" />
             <span>"IN AN INDUSTRY OF TRUSTLESSNESS, WE VERIFY."</span>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="fixed bottom-10 w-64 h-1 bg-gray-900 rounded-full overflow-hidden">
        <div 
          className="h-full bg-green-500 transition-all duration-[3500ms] ease-out" 
          style={{ width: step === 3 ? '100%' : '10%' }}
        ></div>
      </div>

      <div className="fixed bottom-6 text-[9px] text-gray-600">
        INSTITUTIONAL GRADE INTELLIGENCE V1.0
      </div>

    </div>
  );
};

export default ManifestoLoader;