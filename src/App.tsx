/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Dice5, 
  Type as TypeIcon,
  Info,
  Clock,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import { AlgorithmType, Step, ArrayElement } from './types';
import { ALGORITHMS, INITIAL_ARRAY_SIZE, MIN_VALUE, MAX_VALUE, DEFAULT_SPEED } from './constants';
import { bubbleSortSteps, selectionSortSteps, insertionSortSteps } from './lib/algorithms';

export default function App() {
  const [array, setArray] = useState<ArrayElement[]>([]);
  const [selectedAlgo, setSelectedAlgo] = useState<AlgorithmType>('bubble');
  const [steps, setSteps] = useState<Step[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(DEFAULT_SPEED);
  const [inputVal, setInputVal] = useState('');
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Generate random array
  const generateRandomArray = useCallback((size = INITIAL_ARRAY_SIZE) => {
    const newArray: ArrayElement[] = Array.from({ length: size }, (_, i) => ({
      id: i,
      value: Math.floor(Math.random() * (MAX_VALUE - MIN_VALUE + 1)) + MIN_VALUE
    }));
    setArray(newArray);
    setInputVal(newArray.map(item => item.value).join(', '));
    resetSteps(newArray, selectedAlgo);
  }, [selectedAlgo]);

  // Handle custom input
  const handleCustomInput = (val: string) => {
    setInputVal(val);
    const parsed = val.split(',')
      .map(v => parseInt(v.trim()))
      .filter(v => !isNaN(v))
      .map((v, i) => ({ id: i, value: v }));
    
    if (parsed.length > 0) {
      setArray(parsed);
      resetSteps(parsed, selectedAlgo);
    }
  };

  // Reset/Calculate steps
  const resetSteps = (arr: ArrayElement[], algo: AlgorithmType) => {
    let newSteps: Step[] = [];
    switch (algo) {
      case 'bubble': newSteps = bubbleSortSteps(arr); break;
      case 'selection': newSteps = selectionSortSteps(arr); break;
      case 'insertion': newSteps = insertionSortSteps(arr); break;
    }
    setSteps(newSteps);
    setCurrentStep(0);
    setIsPlaying(false);
  };

  useEffect(() => {
    generateRandomArray();
  }, []);

  useEffect(() => {
    if (array.length > 0) {
      resetSteps(array, selectedAlgo);
    }
  }, [selectedAlgo]);

  // Playback logic
  useEffect(() => {
    if (isPlaying && currentStep < steps.length - 1) {
      // Map speed (50 to 1000) to delay (3000ms down to 50ms)
      // Linear mapping: delay = 3000 - ((speed - 50) / 950) * (3000 - 50)
      const ratio = (speed - 50) / 950;
      const delay = 3000 - (ratio * 2950);
      
      timerRef.current = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, delay);
    } else {
      setIsPlaying(false);
      if (timerRef.current) clearTimeout(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, currentStep, steps, speed]);

  const togglePlay = () => {
    if (currentStep >= steps.length - 1) {
      setCurrentStep(0);
    }
    setIsPlaying(!isPlaying);
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetAll = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const currentStepData = steps[currentStep] || {
    array: array,
    highlights: [],
    swappedIndices: [],
    comparisonCount: 0,
    swapCount: 0,
    description: 'Initializing...'
  };

  return (
    <div className="min-h-screen flex flex-col font-sans relative overflow-hidden text-white">
      {/* Background Mesh Gradients */}
      <div className="bg-mesh">
        <div className="blob-1"></div>
        <div className="blob-2"></div>
      </div>

      <Header />
      
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden p-6 gap-6 z-10">
        {/* Left: Controls and Settings */}
        <section className="w-full lg:w-[380px] shrink-0 flex flex-col glass-panel overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Algorithm Selection */}
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-3 flex items-center gap-2">
                <Layers className="w-3 h-3 text-indigo-400" /> Select Algorithm
              </label>
              <div className="flex flex-col gap-2">
                {(Object.keys(ALGORITHMS) as AlgorithmType[]).map(key => (
                  <button
                    key={key}
                    onClick={() => setSelectedAlgo(key)}
                    className={`w-full text-left px-4 py-3 rounded-xl border font-mono text-xs uppercase transition-all duration-200 ${
                      selectedAlgo === key 
                        ? 'bg-indigo-600 border-indigo-400 shadow-lg shadow-indigo-600/20 text-white' 
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    {ALGORITHMS[key].name}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Controls */}
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-3 flex items-center gap-2">
                  <TypeIcon className="w-3 h-3 text-indigo-400" /> Array Input
                </label>
                <div className="flex gap-2">
                  <input 
                    type="text"
                    value={inputVal}
                    onChange={(e) => handleCustomInput(e.target.value)}
                    className="input-glass flex-1"
                    placeholder="10, 20, 30..."
                  />
                  <button onClick={() => generateRandomArray()} className="btn-glass px-3 flex items-center justify-center shrink-0" title="Generate Random">
                    <Dice5 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-3 flex items-center gap-2">
                  <Clock className="w-3 h-3 text-indigo-400" /> Speed Control
                </label>
                <input 
                  type="range" 
                  min="50" 
                  max="1000" 
                  step="50"
                  value={speed}
                  onChange={(e) => setSpeed(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 bg-white/10 rounded-lg appearance-none cursor-pointer h-1.5"
                />
                <div className="flex justify-between text-[8px] font-mono uppercase text-slate-500 mt-2">
                  <span>Slow</span>
                  <span>Fast</span>
                </div>
              </div>
            </div>

            {/* Playback Controls moved to sidebar in this theme */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <button onClick={togglePlay} className="w-full btn-indigo flex items-center justify-center gap-2 py-3.5 rounded-xl">
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
                {isPlaying ? 'Pause' : 'Initialize Cycle'}
              </button>
              
              <div className="grid grid-cols-2 gap-3">
                <button onClick={prevStep} disabled={currentStep === 0} className="btn-glass flex items-center justify-center gap-2 py-3 disabled:opacity-20 text-xs">
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <button onClick={nextStep} disabled={currentStep >= steps.length - 1} className="btn-glass flex items-center justify-center gap-2 py-3 disabled:opacity-20 text-xs">
                  Next <ChevronRight className="w-4 h-4" />
                </button>
                <button onClick={resetAll} className="btn-glass col-span-2 flex items-center justify-center gap-2 py-3 text-xs">
                  <RotateCcw className="w-3 h-3" /> Reset Session
                </button>
              </div>
            </div>

            {/* Algorithm Info */}
            <div className="pt-6 border-t border-white/10">
               <label className="text-[10px] font-mono uppercase tracking-widest text-indigo-400 font-bold block mb-4 flex items-center gap-2">
                <Info className="w-3 h-3" /> Core Complexity
              </label>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="glass-card p-3">
                    <span className="text-[8px] uppercase text-slate-500 block mb-1">Worst</span>
                    <span className="text-xs font-mono font-bold text-rose-400">{ALGORITHMS[selectedAlgo].worstCase}</span>
                  </div>
                  <div className="glass-card p-3">
                    <span className="text-[8px] uppercase text-slate-500 block mb-1">Average</span>
                    <span className="text-xs font-mono font-bold text-amber-400">{ALGORITHMS[selectedAlgo].averageCase}</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed font-mono bg-white/5 p-3 rounded-lg border border-white/5">
                  {ALGORITHMS[selectedAlgo].description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Right: Visualizer Display */}
        <section className="flex-1 flex flex-col gap-6 overflow-hidden">
          {/* Status Bar */}
          <div className="glass-panel p-5 flex flex-wrap gap-6 items-center justify-between font-mono">
            <div className="flex items-center gap-8">
              <div>
                <span className="text-[9px] uppercase text-slate-400 block mb-1">Cycle Step</span>
                <span className="text-xl font-bold text-white">
                  {currentStep} <span className="text-xs font-medium text-slate-500">/ {Math.max(0, steps.length - 1)}</span>
                </span>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div>
                <span className="text-[9px] uppercase text-slate-400 block mb-1">Comparisons</span>
                <span className="text-xl font-bold text-yellow-500 tabular-nums">{currentStepData.comparisonCount}</span>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div>
                <span className="text-[9px] uppercase text-slate-400 block mb-1">Memory Swaps</span>
                <span className="text-xl font-bold text-rose-500 tabular-nums">{currentStepData.swapCount}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-indigo-500/10 px-4 py-2 rounded-full border border-indigo-500/20 group">
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse group-hover:bg-green-400 transition-colors" />
              <span className="text-[10px] text-indigo-200 uppercase font-bold tracking-wider">
                {currentStepData.description}
              </span>
            </div>
          </div>

          {/* Visualization Area */}
          <div className="flex-1 glass-panel relative p-12 flex items-end justify-center gap-1.5 sm:gap-3 overflow-hidden">
            <AnimatePresence>
              {currentStepData.array.map((item, idx) => {
                const isHighlighted = currentStepData.highlights.includes(idx);
                const isSwapped = currentStepData.swappedIndices.includes(idx);
                
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: `${(item.value / MAX_VALUE) * 100}%`,
                      opacity: 1,
                      backgroundColor: isSwapped 
                        ? '#F43F5E' 
                        : isHighlighted 
                          ? '#FACC15' 
                          : 'rgba(99, 102, 241, 0.3)',
                      border: isSwapped 
                        ? '2px solid rgba(251, 113, 133, 0.5)' 
                        : isHighlighted 
                          ? '2px solid rgba(254, 240, 138, 0.5)' 
                          : '1px solid rgba(129, 140, 248, 0.15)',
                      boxShadow: isSwapped 
                        ? '0 0 20px rgba(244, 63, 94, 0.3)' 
                        : isHighlighted 
                          ? '0 0 20px rgba(250, 204, 21, 0.3)' 
                          : 'none'
                    }}
                    transition={{ 
                      type: 'spring',
                      stiffness: 400,
                      damping: 35,
                      // Scale transition duration based on the current interval
                      // At 3000ms (speed 50), duration should be around 0.8s
                      // At 50ms (speed 1000), duration should be around 0.1s
                      duration: speed < 200 ? 0.8 : speed < 500 ? 0.4 : 0.1
                    }}
                    className="flex-1 max-w-[48px] rounded-t-lg relative group"
                    style={{ minHeight: '12px' }}
                  >
                    {/* Permanent Value Label */}
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
                       <span className="text-[10px] font-bold font-mono text-indigo-300/80">
                        {item.value}
                      </span>
                    </div>

                    {/* Role Tag for Active elements shifted higher to avoid overlap */}
                    {(isHighlighted || isSwapped) && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`absolute -top-12 left-1/2 -translate-x-1/2 text-[8px] font-bold font-mono uppercase tracking-tighter ${
                          isSwapped ? 'text-rose-400 bg-rose-500/10' : 'text-yellow-400 bg-yellow-500/10'
                        } px-2 py-0.5 rounded backdrop-blur-md border ${
                          isSwapped ? 'border-rose-500/30' : 'border-yellow-500/30'
                        }`}
                      >
                        {isSwapped ? 'Swap' : 'Comp'}
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </section>
      </main>

      {/* Modern Compact Footer */}
      <footer className="h-10 bg-black/40 backdrop-blur-md border-t border-white/5 px-8 flex items-center justify-between text-[9px] text-slate-500 uppercase tracking-[0.3em] z-20">
        <div className="flex gap-6">
          <span>Array Size: {array.length}</span>
          <span>Engine: WebGL/CSS3</span>
        </div>
        <div className="flex gap-4">
          <span className={selectedAlgo === 'bubble' ? 'text-indigo-400 font-bold' : ''}>Bubble</span>
          <span className={selectedAlgo === 'selection' ? 'text-indigo-400 font-bold' : ''}>Selection</span>
          <span className={selectedAlgo === 'insertion' ? 'text-indigo-400 font-bold' : ''}>Insertion</span>
        </div>
      </footer>
    </div>
  );
}
