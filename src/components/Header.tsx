/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BarChart3 } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-20 shrink-0 flex items-center justify-between px-8 bg-white/5 backdrop-blur-xl border-b border-white/10 z-10">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <BarChart3 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight uppercase text-white">
            Sort<span className="text-indigo-400">Scape</span>
          </h1>
          <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-indigo-400/60 leading-none">
            Pro Visualizer
          </p>
        </div>
      </div>
      <div className="hidden md:flex gap-8 font-mono text-[10px] uppercase tracking-widest">
        <div className="flex flex-col items-end">
          <span className="text-slate-400/60 block mb-0.5">Status</span>
          <span className="text-indigo-400 font-bold">Executing</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-slate-400/60 block mb-0.5">Engine</span>
          <span className="text-indigo-400 font-bold">Step/Sync</span>
        </div>
      </div>
    </header>
  );
}
