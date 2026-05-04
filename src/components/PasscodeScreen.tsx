import React, { useState } from 'react';
import { Lock, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function PasscodeScreen({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().toUpperCase() === 'BAC2026ECO') {
      onAuthenticated();
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
      setCode('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] text-[#F5F5F5] selection:bg-[#E2FF3B] selection:text-black">
      <div className="max-w-md w-full px-6 border-l-4 border-[#E2FF3B] pl-8">
        <div className="mb-10 text-left">
          <span className="text-[#E2FF3B] text-xs font-mono tracking-widest uppercase mb-2 block">Baccalauréat 2026</span>
          <h1 className="text-5xl font-black uppercase tracking-tighter leading-none mb-4">
            Review <span className="text-[#E2FF3B]">Portal</span>
          </h1>
          <p className="text-[#666] font-mono text-sm uppercase tracking-wider">Authentication required</p>
        </div>

        <motion.form 
          animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit} 
          className="relative group mt-8"
        >
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="ACCESS CODE"
            className={cn(
              "w-full px-6 py-4 bg-[#1A1A1A] border text-lg uppercase tracking-wider font-mono placeholder:text-[#444] transition-all outline-none",
              error ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 text-red-500" : "border-[#333] focus:border-[#E2FF3B] focus:ring-1 focus:ring-[#E2FF3B] text-white"
            )}
          />
          <button 
            type="submit"
            className="absolute right-2 top-2 bottom-2 px-6 bg-[#E2FF3B] hover:bg-white text-black font-black uppercase text-sm tracking-tighter transition-colors flex items-center justify-center"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.form>
      </div>
    </div>
  );
}
