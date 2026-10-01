import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, ChevronUp, Check, Timer, Play, Pause, RotateCcw, 
  Zap, Dumbbell, Clock, Maximize2, Minimize2, ChevronLeft, ChevronRight,
  BookOpen, Moon, Trophy} from 'lucide-react';
import { getTodayPlan, weeklyPlan } from '../data/planData';
import { useNavigation } from '../components/layout/AppLayout';
import { usePersistence } from '../hooks/usePersistence';
import { useWorkoutHistory } from '../hooks/useWorkoutHistory';
import { fireConfetti, fireSetConfetti, firePRConfetti } from '../lib/confetti';
import { playSetComplete, playWorkoutComplete, playPRSound } from '../lib/sounds';
import type { WorkoutExercise, CompletedSetLog, PersonalRecord } from '../types';

/* ─────────── PR Toast Component ─────────── */
function PRToast({ pr, onDismiss }: { pr: PersonalRecord; onDismiss: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 5000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <motion.div
      initial={{ y: -100, opacity: 0, scale: 0.8 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: -100, opacity: 0, scale: 0.8 }}
      className="fixed top-24 md:top-8 left-1/2 -translate-x-1/2 z-[200] pr-toast"
      onClick={onDismiss}
    >
      <div className="bg-[#fbbf24]/10 border border-[#fbbf24]/30 backdrop-blur-xl rounded-3xl px-8 py-5 flex items-center gap-4 cursor-pointer">
        <div className="w-12 h-12 rounded-2xl bg-[#fbbf24]/20 flex items-center justify-center">
          <Trophy size={24} className="text-[#fbbf24]" />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#fbbf24]">New Personal Record!</p>
          <p className="font-headline font-black text-lg text-white">{pr.exerciseName} — {pr.weight} kg</p>
          {pr.previousBest && (
            <p className="text-xs text-[#fbbf24]/70 font-bold">Previous: {pr.previousBest} kg (+{(pr.weight - pr.previousBest).toFixed(1)} kg)</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────── Workout Complete Celebration ─────────── */
function WorkoutCompleteOverlay({ onDismiss }: { onDismiss: () => void }) {
  useEffect(() => {
    fireConfetti();
    playWorkoutComplete();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
      onClick={onDismiss}
    >
      <motion.div
        initial={{ scale: 0.5, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 15, stiffness: 200 }}
        className="text-center space-y-8"
        onClick={e => e.stopPropagation()}
      >
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-8xl"
        >
          🏆
        </motion.div>
        <div className="space-y-3">
          <h2 className="font-headline text-5xl md:text-7xl font-black text-white tracking-tighter">
            WORKOUT <span className="text-primary italic">CRUSHED</span>
          </h2>
          <p className="text-on-surface-variant font-bold text-lg">Every set. Every rep. You showed up.</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onDismiss}
          className="kinetic-gradient text-on-primary font-headline font-black px-12 py-5 rounded-3xl shadow-[0_20px_40px_-10px_var(--color-primary)] text-lg"
        >
          ACKNOWLEDGE GREATNESS
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

/* ─────────── Rest Timer Component ─────────── */
function RestTimer({ seconds, onComplete }: { seconds: number; onComplete: () => void }) {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [isRunning, setIsRunning] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      onComplete();
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft, onComplete]);

  const progress = ((seconds - timeLeft) / seconds) * 100;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-sm"
    >
      <div className="solid-card-elevated rounded-3xl p-6 border-primary/20 bg-background/80 backdrop-blur-3xl shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-primary">
            <Timer size={20} className="animate-pulse" />
            <span className="font-headline font-black text-xs uppercase tracking-[0.2em]">Rest Phase</span>
          </div>
          <span className="font-headline text-4xl font-black text-on-surface tabular-nums tracking-tighter">
            {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
          </span>
        </div>
        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mb-5">
          <motion.div
            className="h-full bg-gradient-to-r from-primary-container to-primary rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="flex items-center justify-center gap-4">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsRunning(!isRunning)}
            className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary border border-primary/20"
          >
            {isRunning ? <Pause size={20} /> : <Play size={20} />}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => { setTimeLeft(seconds); setIsRunning(true); }}
            className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-on-surface-variant hover:bg-white/10 transition-colors"
          >
            <RotateCcw size={18} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onComplete}
            className="px-6 py-2.5 rounded-2xl bg-white/5 text-on-surface font-bold text-sm hover:bg-white/10 transition-colors"
          >
            Skip
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────── Standalone Timer / Stopwatch ─────────── */
function StandaloneTimer() {
  const [mode, setMode] = useState<'timer' | 'stopwatch'>('stopwatch');
  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timerDuration, setTimerDuration] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        if (mode === 'stopwatch') {
          setElapsed(prev => prev + 1);
        } else {
          setTimeLeft(prev => {
            if (prev <= 1) {
              setIsRunning(false);
              playWorkoutComplete();
              return 0;
            }
            return prev - 1;
          });
        }
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, mode]);

  const reset = () => {
    setIsRunning(false);
    if (mode === 'stopwatch') setElapsed(0);
    else setTimeLeft(timerDuration);
  };

  const displayTime = mode === 'stopwatch' ? elapsed : timeLeft;
  const mins = Math.floor(displayTime / 60);
  const secs = displayTime % 60;

  return (
    <div className="solid-card rounded-[2rem] p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Timer size={18} className="text-tertiary" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant">
            {mode === 'stopwatch' ? 'Stopwatch' : 'Timer'}
          </span>
        </div>
        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl">
          <button
            onClick={() => { setMode('stopwatch'); reset(); }}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${mode === 'stopwatch' ? 'bg-tertiary/20 text-tertiary' : 'text-on-surface-variant'}`}
          >
            Stopwatch
          </button>
          <button
            onClick={() => { setMode('timer'); setTimeLeft(timerDuration); setIsRunning(false); }}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${mode === 'timer' ? 'bg-tertiary/20 text-tertiary' : 'text-on-surface-variant'}`}
          >
            Timer
          </button>
        </div>
      </div>

      <div className="text-center py-4">
        <p className="font-headline text-6xl font-black tabular-nums tracking-tighter text-on-surface">
          {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
        </p>
      </div>

      {mode === 'timer' && !isRunning && timeLeft === timerDuration && (
        <div className="flex items-center justify-center gap-3">
          {[30, 45, 60, 90, 120].map(d => (
            <button
              key={d}
              onClick={() => { setTimerDuration(d); setTimeLeft(d); }}
              className={`px-3 py-2 rounded-xl text-xs font-black transition-all ${
                timerDuration === d ? 'bg-tertiary/20 text-tertiary border border-tertiary/20' : 'bg-white/5 text-on-surface-variant'
              }`}
            >
              {d}s
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center justify-center gap-3">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsRunning(!isRunning)}
          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${
            isRunning ? 'bg-secondary/20 text-secondary border border-secondary/20' : 'bg-tertiary/20 text-tertiary border border-tertiary/20'
          }`}
        >
          {isRunning ? <Pause size={24} /> : <Play size={24} />}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={reset}
          className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-on-surface-variant hover:bg-white/10 transition-all"
        >
          <RotateCcw size={20} />
        </motion.button>
      </div>
    </div>
  );
}

/* ─────────── Workout Focus Overlay ─────────── */
function FocusWorkoutOverlay({ 
  exercise, 
  onClose, 
  onSetComplete,
  onPrevExercise,
  onNextExercise,
  currentIndex,
  totalExercises
}: { 
  exercise: WorkoutExercise, 
  onClose: () => void,
  onSetComplete: (id: string, s: number, w: number, r: number) => void,
  onPrevExercise: () => void,
  onNextExercise: () => void,
  currentIndex: number,
  totalExercises: number
}) {
  const activeSet = (() => {
    if (!exercise.sets || exercise.sets.length === 0) return null;
    const currentSetIndex = exercise.sets.findIndex(s => !s.completed);
    return currentSetIndex !== -1 ? exercise.sets[currentSetIndex] : exercise.sets[exercise.sets.length - 1];
  })();

  const currentSetIndex = exercise.sets ? exercise.sets.findIndex(s => !s.completed) : -1;
  const [weight, setWeight] = useState<string>('');
  const [reps, setReps] = useState<string>(activeSet ? activeSet.targetReps.toString() : '0');

  const getEmbedUrl = (url: string) => {
    if (!url) return null;
    if (url.includes('youtube.com/watch?v=')) return url.replace('watch?v=', 'embed/');
    if (url.includes('youtu.be/')) return `https://www.youtube.com/embed/${url.split('/').pop()}`;
    if (url.includes('instagram.com/p/')) return `https://www.instagram.com/p/${url.split('/p/')[1].split('/')[0]}/embed`;
    return url;
  };

  const embedUrl = getEmbedUrl(exercise.youtubeUrl || '');

  useEffect(() => {
    if (activeSet) {
      setWeight(activeSet.weightUsed?.toString() || '');
      setReps(activeSet.actualReps?.toString() || activeSet.targetReps.toString());
    }
  }, [activeSet]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-6 md:p-12 overflow-y-auto"
    >
      {/* Header */}
      <div className="absolute top-8 left-8 right-8 flex justify-between items-center text-white/60">
        <div className="flex items-center gap-4">
           <button onClick={onClose} className="p-2 -ml-2 hover:text-white transition-colors">
            <ChevronLeft size={32} />
          </button>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em]">Exercise {currentIndex + 1} of {totalExercises}</p>
            <h2 className="font-headline text-2xl font-black text-white">{exercise.name}</h2>
          </div>
        </div>
        <button onClick={onClose} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
          <Minimize2 size={24} />
        </button>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-12">
        {/* Visual Phase */}
        <div className="space-y-6">
          <div className="aspect-video image-card shadow-2xl relative group/img overflow-hidden">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : exercise.aiImageUrl || exercise.imageUrl ? (
              <img src={exercise.aiImageUrl || exercise.imageUrl} alt={exercise.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-primary/20">
                <Dumbbell size={120} />
              </div>
            )}
            
            {/* User execution photo overlay in focus mode */}
            {exercise.imageUrl && exercise.aiImageUrl && (
               <div className="absolute top-4 right-4 z-20">
                  <div className="glass p-2 rounded-xl border-white/10 text-[10px] font-black text-white/40 uppercase tracking-widest">
                    Reference Image
                  </div>
               </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 flex items-center gap-3">
               <Zap size={18} className="text-secondary" />
               <p className="text-sm font-bold text-white/90">{exercise.proTip}</p>
            </div>
          </div>
          
          <div className="solid-card p-6 rounded-3xl space-y-4">
             <div className="flex items-center justify-between">
                <h4 className="text-[10px] font-black text-tertiary uppercase tracking-widest">Technique Roadmap</h4>
             </div>
             
             {exercise.detailedSteps ? (
               <div className="space-y-3">
                 {exercise.detailedSteps.map((step, i) => (
                   <div key={i} className="flex gap-3">
                     <span className="text-primary font-black text-xs shrink-0">{i + 1}.</span>
                     <p className="text-xs text-white/60 font-medium leading-relaxed">{step}</p>
                   </div>
                 ))}
               </div>
             ) : (
               <p className="text-sm text-white/70 leading-relaxed font-medium">{exercise.instructions}</p>
             )}
          </div>
        </div>

        {/* Input Phase */}
        <div className="flex flex-col items-center text-center space-y-10">
          <div className="space-y-2">
            <p className="font-headline text-primary font-black text-base uppercase tracking-[0.2em]">Target: {exercise.targetRepsString} Reps</p>
            <h3 className="font-headline text-7xl md:text-9xl font-black text-white tracking-tighter">
              SET {currentSetIndex !== -1 ? currentSetIndex + 1 : exercise.sets.length}
            </h3>
          </div>

          <div className="flex items-center gap-4 md:gap-8 w-full max-w-sm">
            <div className="flex-1 space-y-3 text-left">
              <label className="text-[10px] font-black uppercase text-white/40 tracking-widest ml-1">Weight (kg)</label>
              <input 
                type="number" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="0"
                className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-4xl md:text-5xl font-black text-white focus:outline-none focus:border-primary/40 focus:bg-white/10 transition-all text-center"
              />
            </div>
            <div className="flex-1 space-y-3 text-left">
              <label className="text-[10px] font-black uppercase text-white/40 tracking-widest ml-1">Reps</label>
              <input 
                type="number" 
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                placeholder="0"
                className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-4xl md:text-5xl font-black text-white focus:outline-none focus:border-primary/40 focus:bg-white/10 transition-all text-center"
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const si = currentSetIndex !== -1 ? currentSetIndex : exercise.sets.length - 1;
              onSetComplete(exercise.id, si, parseFloat(weight || '0'), parseInt(reps || '0'));
            }}
            className="w-full max-w-sm kinetic-gradient text-on-primary font-headline font-black py-6 rounded-3xl shadow-[0_20px_40px_-10px_var(--color-primary)] flex items-center justify-center gap-3 text-xl"
          >
            LOG PERFORMANCE <Check size={28} strokeWidth={3} />
          </motion.button>
          
          <div className="flex items-center gap-12 text-white/20 pt-4">
             <button onClick={onPrevExercise} className="hover:text-primary transition-colors flex flex-col items-center gap-1">
               <ChevronLeft size={32} />
               <span className="text-[8px] font-black uppercase tracking-widest">PREV</span>
             </button>
             <button onClick={onNextExercise} className="hover:text-primary transition-colors flex flex-col items-center gap-1">
               <ChevronRight size={32} />
               <span className="text-[8px] font-black uppercase tracking-widest">NEXT</span>
             </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────── Exercise Card ─── */
function ExerciseCard({
  exercise,
  index,
  onSetComplete,
  onFocus,
}: {
  exercise: WorkoutExercise;
  index: number;
  onSetComplete: (exerciseId: string, setIndex: number, weight: number, reps: number) => void;
  onFocus: () => void;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [weights, setWeights] = useState<Record<number, string>>({});
  const [reps, setReps] = useState<Record<number, string>>({});
  const completedSets = exercise.sets.filter((s) => s.completed).length;
  const allDone = completedSets === exercise.sets.length;

  return (
    <motion.div
      layout
      className={`rounded-[2rem] overflow-hidden transition-all duration-300 border ${
        allDone 
          ? 'bg-primary/10 border-primary/20 shadow-[0_10px_30px_-5px_rgba(183,109,255,0.1)]' 
          : 'solid-card hover:border-white/15'
      }`}
    >
      {/* Header */}
      <div className="flex items-stretch group">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex-1 p-5 flex items-center gap-5 text-left"
        >
          <div className="relative shrink-0">
             <div className={`w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden font-headline font-black text-sm relative z-10 transition-all ${
              allDone ? 'bg-primary text-white scale-110 shadow-lg' : 'bg-surface-container-high text-on-surface-variant'
            }`}>
              {exercise.aiImageUrl ? (
                <img src={exercise.aiImageUrl} alt="" className={`w-full h-full object-cover transition-all ${allDone ? 'blur-sm opacity-50' : ''}`} />
              ) : exercise.imageUrl ? (
                <img src={exercise.imageUrl} alt="" className={`w-full h-full object-cover transition-all ${allDone ? 'blur-sm opacity-50' : ''}`} />
              ) : (
                <Dumbbell size={24} className="opacity-20" />
              )}
              <div className="absolute inset-0 bg-black/10" />
              <span className="absolute inset-0 flex items-center justify-center shadow-black">
                {allDone ? <Check size={28} strokeWidth={3} /> : (index + 1)}
              </span>
            </div>
            {!allDone && (
               <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10 rounded-full scale-x-50 translate-y-1 opacity-0 group-hover:opacity-100 transition-all" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className={`font-headline font-black text-lg tracking-tight ${allDone ? 'text-primary' : 'text-on-surface'}`}>
              {exercise.name}
            </h3>
            <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-widest mt-0.5">{exercise.targetMuscle} · {exercise.sets.length} Sets</p>
          </div>
        </button>
        
        <div className="flex items-center gap-2 pr-4">
           {!allDone && (
              <button 
                onClick={(e) => { e.stopPropagation(); onFocus(); }}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all flex items-center justify-center text-on-surface-variant"
                title="Focus Mode"
              >
                <Maximize2 size={18} />
              </button>
           )}
           <button 
             onClick={() => setIsExpanded(!isExpanded)}
             className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/5 transition-colors"
           >
             {isExpanded ? <ChevronUp size={20} className="text-primary" /> : <ChevronDown size={20} className="text-on-surface-variant" />}
           </button>
        </div>
      </div>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-8 space-y-6">
              {/* Instructions Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-surface-container-low rounded-[1.5rem] p-5 space-y-3 relative overflow-hidden group/instr">
                  <div className="flex justify-between items-start relative z-10">
                    <p className="text-[10px] uppercase tracking-widest font-black text-tertiary">Protocol</p>
                    {exercise.youtubeUrl && (
                      <a 
                        href={exercise.youtubeUrl} 
                        target="_blank" rel="noopener noreferrer"
                        className="text-primary text-[10px] font-black flex items-center gap-1 hover:brightness-125 bg-primary/10 px-2 py-1 rounded-md"
                      >
                        YOUTUBE ANALYTICS
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed relative z-10">{exercise.instructions}</p>
                  <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover/instr:opacity-[0.05] transition-opacity">
                    <BookOpen size={80} />
                  </div>
                </div>
                
                <div className="bg-secondary/5 border border-secondary/10 rounded-[1.5rem] p-5 flex flex-col justify-center gap-3">
                   <div className="flex items-center gap-2 text-secondary">
                      <Zap size={16} fill="currentColor" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Technique Tip</span>
                   </div>
                   <p className="text-sm text-secondary leading-snug font-medium italic">"{exercise.proTip}"</p>
                </div>
              </div>

              {/* Set Details */}
              <div className="space-y-3">
                <div className="grid grid-cols-[1fr_80px_70px_60px] gap-3 px-3 text-[10px] uppercase tracking-widest font-black text-on-surface-variant opacity-50">
                  <span>Configuration</span>
                  <span>Load (kg)</span>
                  <span>Reps</span>
                  <span></span>
                </div>
                {exercise.sets.map((set, si) => (
                  <motion.div
                    key={set.id}
                    className={`grid grid-cols-[1fr_80px_70px_60px] gap-3 items-center px-4 py-3 rounded-2xl transition-all ${
                      set.completed ? 'bg-primary/20' : 'solid-card bg-white/[0.01]'
                    }`}
                  >
                    <div className="flex flex-col">
                       <span className={`text-sm font-black ${set.completed ? 'text-primary' : 'text-on-surface'}`}>
                        Round {si + 1}
                      </span>
                      <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest">
                        Target: {exercise.targetRepsString}
                      </span>
                    </div>
                    <input
                      type="number"
                      disabled={set.completed}
                      value={set.completed ? (set.weightUsed ?? '') : (weights[si] ?? '')}
                      onChange={(e) => setWeights({ ...weights, [si]: e.target.value })}
                      placeholder="—"
                      className="bg-surface-container-lowest border border-white/10 rounded-xl px-2 py-2 text-sm text-on-surface font-black text-center focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 disabled:opacity-50"
                    />
                    <input
                      type="number"
                      disabled={set.completed}
                      value={set.completed ? (set.actualReps ?? '') : (reps[si] ?? '')}
                      onChange={(e) => setReps({ ...reps, [si]: e.target.value })}
                      placeholder="—"
                      className="bg-surface-container-lowest border border-white/10 rounded-xl px-2 py-2 text-sm text-on-surface font-black text-center focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 disabled:opacity-50"
                    />
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      disabled={set.completed}
                      onClick={() => {
                        const w = parseFloat(weights[si] || '0');
                        const r = parseInt(reps[si] || String(set.targetReps));
                        onSetComplete(exercise.id, si, w, r);
                      }}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                        set.completed
                          ? 'bg-primary text-white shadow-lg'
                          : 'bg-primary/20 text-primary hover:bg-primary/30'
                      }`}
                    >
                      <Check size={20} strokeWidth={3} />
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ═════════════ MAIN VIEW ═════════════ */
export default function TrainingView() {
  const { isFocusMode, setIsFocusMode } = useNavigation();
  const [viewMode, setViewMode] = useState<'today' | 'week'>('today');
  const [expandedDays, setExpandedDays] = useState<string[]>([]);
  const plan = getTodayPlan();
  const [exercises, setExercises] = usePersistence<WorkoutExercise[]>('elevate-workout-progress', plan.exercises);

  const toggleDayExpansion = (dayId: string) => {
    setExpandedDays(prev => 
      prev.includes(dayId) ? prev.filter(id => id !== dayId) : [...prev, dayId]
    );
  };

  const isAllExpanded = expandedDays.length === weeklyPlan.length;
  const toggleExpandAll = () => {
    if (isAllExpanded) {
      setExpandedDays([]);
    } else {
      setExpandedDays(weeklyPlan.map(d => d.id));
    }
  };
  const [showRestTimer, setShowRestTimer] = useState(false);
  const [restSeconds, setRestSeconds] = useState(60);
  const [activeFocusExId, setActiveFocusExId] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [prToast, setPrToast] = useState<PersonalRecord | null>(null);
  const celebratedRef = useRef(false);

  const { logWorkout, checkAndUpdatePRs } = useWorkoutHistory();

  // Sync state if the workout plan changes (e.g. new day or updated routine)
  useEffect(() => {
    const isNewWorkout = exercises.length > 0 && exercises[0].id.split('-')[0] !== plan.exercises[0]?.id.split('-')[0];
    const isPlanStructureChanged = exercises.length > 0 && plan.exercises.length > 0 && (
      exercises.length !== plan.exercises.length ||
      exercises.some((ex, idx) => ex.id !== plan.exercises[idx]?.id || ex.name !== plan.exercises[idx]?.name)
    );
    
    if (isNewWorkout || isPlanStructureChanged || (exercises.length === 0 && plan.exercises.length > 0)) {
      setExercises(plan.exercises);
      celebratedRef.current = false;
    }
  }, [plan.exercises, exercises, setExercises]);

  const handleSetComplete = useCallback((exerciseId: string, setIndex: number, weight: number, reps: number) => {
    // Sound effect
    playSetComplete();
    fireSetConfetti();

    setExercises((prev) =>
      prev.map((ex) => {
        if (ex.id !== exerciseId) return ex;
        return {
          ...ex,
          sets: ex.sets.map((s, i) =>
            i === setIndex ? { ...s, completed: true, weightUsed: weight, actualReps: reps } : s
          ),
        };
      })
    );

    // Check for PRs
    const ex = exercises.find((e) => e.id === exerciseId);
    if (ex && weight > 0) {
      const setLog: CompletedSetLog = {
        exerciseName: ex.name,
        exerciseId: ex.id,
        setIndex,
        weight,
        reps,
        targetMuscle: ex.targetMuscle,
      };
      const newPRs = checkAndUpdatePRs([setLog]);
      if (newPRs.length > 0) {
        firePRConfetti();
        playPRSound();
        setPrToast(newPRs[0]);
      }
    }

    if (ex) {
      setRestSeconds(ex.restTimerSeconds);
      setShowRestTimer(true);
    }
  }, [exercises, checkAndUpdatePRs]);

  const totalSets = useMemo(() => exercises.reduce((acc, ex) => acc + ex.sets.length, 0), [exercises]);
  const completedSets = useMemo(() => exercises.reduce((acc, ex) => acc + ex.sets.filter((s) => s.completed).length, 0), [exercises]);
  const progress = totalSets > 0 ? (completedSets / totalSets) * 100 : 0;
  const isWorkoutDone = progress === 100 && totalSets > 0;
  const isRestDay = exercises.length === 0;

  // Workout complete celebration
  useEffect(() => {
    if (isWorkoutDone && !celebratedRef.current) {
      celebratedRef.current = true;
      setShowCelebration(true);

      // Log to workout history
      const completedSetLogs: CompletedSetLog[] = [];
      exercises.forEach(ex => {
        ex.sets.forEach((s, i) => {
          if (s.completed) {
            completedSetLogs.push({
              exerciseName: ex.name,
              exerciseId: ex.id,
              setIndex: i,
              weight: s.weightUsed || 0,
              reps: s.actualReps || 0,
              targetMuscle: ex.targetMuscle,
            });
          }
        });
      });

      const totalVolume = completedSetLogs.reduce((sum, log) => sum + (log.weight * log.reps), 0);

      logWorkout({
        id: `workout-${Date.now()}`,
        date: new Date().toISOString(),
        dayName: plan.dayName,
        workoutTitle: plan.workoutTitle,
        duration: plan.workoutDuration,
        primaryFocus: plan.primaryFocus,
        totalSets,
        completedSets,
        completedSetLogs,
        totalVolume,
      });
    }
  }, [isWorkoutDone, exercises, plan, totalSets, completedSets, logWorkout]);

  const activeFocusEx = useMemo(() => exercises.find(e => e.id === activeFocusExId), [exercises, activeFocusExId]);
  const currentExIndex = useMemo(() => exercises.findIndex(e => e.id === activeFocusExId), [exercises, activeFocusExId]);

  return (
    <div className={`space-y-8 ${isFocusMode ? 'p-0' : ''}`}>

      {/* PR Toast */}
      <AnimatePresence>
        {prToast && <PRToast pr={prToast} onDismiss={() => setPrToast(null)} />}
      </AnimatePresence>

      {/* Workout Complete Celebration */}
      <AnimatePresence>
        {showCelebration && <WorkoutCompleteOverlay onDismiss={() => setShowCelebration(false)} />}
      </AnimatePresence>

      {/* Header */}
      {!isFocusMode && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="font-headline text-4xl font-black tracking-tighter text-on-surface flex items-center gap-3">
              {plan.workoutTitle}
              {isWorkoutDone && <Check className="text-primary" size={32} strokeWidth={3} />}
            </h1>
            <p className="text-on-surface-variant font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {plan.dayName} · {plan.primaryFocus} · Protocol Week 1
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {viewMode === 'week' && (
              <button
                onClick={toggleExpandAll}
                className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest bg-white/5 hover:bg-white/10 text-on-surface-variant hover:text-on-surface transition-all flex items-center gap-2 border border-white/10"
              >
                {isAllExpanded ? 'Collapse All' : 'Expand All'}
              </button>
            )}
             {/* View Toggle */}
            <div className="flex items-center glass p-1.5 rounded-2xl">
              <button
                onClick={() => setViewMode('today')}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                  viewMode === 'today' ? 'bg-primary/20 text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Today
              </button>
              <button
                onClick={() => setViewMode('week')}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                  viewMode === 'week' ? 'bg-primary/20 text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Full Week
              </button>
            </div>
          </div>
        </div>
      )}

      {viewMode === 'today' ? (
        <>
          {/* Dashboard Phase Progress */}
          {!isRestDay && !isFocusMode && (
            <motion.div 
              layout 
              className="solid-card p-6 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-6"
            >
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                 <svg className="w-full h-full transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="text-white/5" />
                    <motion.circle 
                      cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" 
                      className="text-primary" 
                      strokeDasharray={176} 
                      animate={{ strokeDashoffset: 176 - (176 * progress) / 100 }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                 </svg>
                 <span className="absolute font-headline font-black text-sm">{Math.round(progress)}%</span>
              </div>
              <div className="flex-1 text-center md:text-left space-y-1">
                 <h3 className="font-headline font-black text-lg">Workout Saturation</h3>
                 <p className="text-xs text-on-surface-variant font-medium">You have completed {completedSets} of {totalSets} sets in today's protocol.</p>
              </div>
              <button 
                onClick={() => {
                  const firstUnfinished = exercises.find(e => e.sets.some(s => !s.completed)) || exercises[0];
                  setActiveFocusExId(firstUnfinished.id);
                  setIsFocusMode(true);
                }}
                className="w-full md:w-auto kinetic-gradient text-on-primary-fixed font-headline font-black px-8 py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg"
              >
                LOG FOCUS MODE <Maximize2 size={18} />
              </button>
            </motion.div>
          )}

          {/* Standalone Timer */}
          {!isRestDay && !isFocusMode && (
            <StandaloneTimer />
          )}

          {/* Cardio View */}
          {plan.cardio && plan.cardio.length > 0 && !isFocusMode && (
            <div className="space-y-4">
              {plan.cardio.map((session, idx) => (
                <motion.div
                  key={`${session.name}-${idx}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="solid-card rounded-[2rem] p-6 border-tertiary/20 bg-background/40 relative overflow-hidden"
                >
                  <div className="flex items-center gap-5 relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-tertiary/20 flex items-center justify-center shrink-0 shadow-inner">
                      <span className="material-symbols-outlined text-tertiary text-3xl">directions_run</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-tertiary/70 mb-0.5">Metabolic Finish</p>
                      <h3 className="font-headline font-black text-on-surface text-lg">{session.name}</h3>
                      <p className="text-xs text-on-surface-variant font-medium mt-0.5">{session.detail} · Active</p>
                    </div>
                    <div className="text-right">
                       <p className="font-headline font-black text-2xl text-tertiary">{session.duration}</p>
                       <p className="text-[9px] font-bold text-tertiary/60 uppercase tracking-widest">Target T</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Rest Day */}
          {isRestDay && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="solid-card-elevated rounded-[3rem] p-12 text-center space-y-6 relative overflow-hidden">
              <div className="w-24 h-24 rounded-[2rem] kinetic-gradient flex items-center justify-center mx-auto shadow-2xl">
                <Moon size={48} className="text-on-primary-fixed" />
              </div>
              <div className="space-y-2">
                <h3 className="font-headline text-3xl font-black text-on-surface tracking-tighter">Regeneration Protocol</h3>
                <p className="text-on-surface-variant font-medium max-w-sm mx-auto">Today is dedicated to neural and muscular recovery. Follow the guidelines below to maximize results.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto pt-4">
                {[
                  { icon: '🌙', text: 'Prioritize 8-9 hours of deep sleep' },
                  { icon: '🚶', text: '20-30 min outdoors active walk' },
                  { icon: '🧘', text: 'Light decompression stretching' },
                  { icon: '💧', text: 'Hydrate: 3.5L+ distilled/filtered water' }
                ].map(item => (
                  <div key={item.text} className="bg-white/5 p-4 rounded-2xl flex items-center gap-3 border border-white/5">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-sm font-bold text-on-surface-variant">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Exercise Cards */}
          <div className="space-y-4">
            {exercises.map((ex, i) => (
              <ExerciseCard 
                key={ex.id} 
                exercise={ex} 
                index={i} 
                onSetComplete={handleSetComplete} 
                onFocus={() => {
                  setActiveFocusExId(ex.id);
                  setIsFocusMode(true);
                }}
              />
            ))}
          </div>
        </>
      ) : (
        /* Week Preview */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {weeklyPlan.map((day) => (
            <motion.div
              key={day.id}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleDayExpansion(day.id)}
              className={`solid-card rounded-[2rem] p-6 transition-all cursor-pointer ${day.id === plan.id ? 'border-primary bg-primary/5 shadow-xl shadow-primary/5' : 'border-outline'}`}
            >
              <div className="flex flex-col h-full justify-between gap-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      day.id === plan.id ? 'kinetic-gradient text-on-primary-fixed shadow-lg' : 'bg-white/5 text-on-surface-variant'
                    }`}>
                      <Dumbbell size={24} />
                    </div>
                    <div className="min-w-0">
                       <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">
                          {day.dayName.toUpperCase()}
                       </p>
                      <h3 className={`font-headline font-black text-lg truncate ${day.id === plan.id ? 'text-primary' : 'text-on-surface'}`}>
                        {day.workoutTitle}
                      </h3>
                    </div>
                  </div>
                  <ChevronDown 
                    size={20} 
                    className={`text-on-surface-variant transition-transform duration-300 ${expandedDays.includes(day.id) ? 'rotate-180 text-primary' : ''}`} 
                  />
                </div>
                
                <div className="flex items-center justify-between pt-2">
                   <div className="flex items-center gap-4">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest">Target</span>
                        <span className="text-xs font-bold">{day.primaryFocus}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest">Vol</span>
                        <span className="text-xs font-bold">{day.exercises.length} Movements</span>
                      </div>
                   </div>
                   <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
                      <Clock size={12} className="text-primary" />
                      <span className="text-[11px] font-bold">{day.workoutDuration}</span>
                   </div>
                </div>

                <AnimatePresence>
                  {expandedDays.includes(day.id) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pt-4 border-t border-white/10 mt-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="space-y-2">
                        {day.exercises.map((ex) => (
                          <div key={ex.id} className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-3 rounded-xl hover:bg-white/[0.05] transition-colors">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0">
                                <Dumbbell size={16} className="text-on-surface-variant opacity-50" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-on-surface truncate">{ex.name}</p>
                                <p className="text-[8px] text-on-surface-variant font-black uppercase tracking-widest truncate">{ex.targetMuscle}</p>
                              </div>
                            </div>
                            <div className="text-right shrink-0 ml-2">
                              <span className="text-[9px] font-black text-primary uppercase tracking-widest bg-primary/10 px-2 py-1 rounded-md">
                                {ex.targetSets}x{ex.targetRepsString}
                              </span>
                            </div>
                          </div>
                        ))}
                        {day.cardio && day.cardio.length > 0 && (
                          <div className="pt-2 space-y-2">
                            <p className="text-[9px] font-black text-tertiary uppercase tracking-widest ml-1">Cardio Protocol</p>
                            {day.cardio.map((c, ci) => (
                              <div key={ci} className="flex items-center justify-between bg-tertiary/5 border border-tertiary/10 p-2 rounded-xl">
                                <div className="flex items-center gap-2">
                                  <span className="material-symbols-outlined text-tertiary text-lg">directions_run</span>
                                  <span className="text-[10px] font-bold text-on-surface">{c.name}</span>
                                </div>
                                <span className="text-[10px] font-black text-tertiary">{c.duration}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        {day.exercises.length === 0 && (
                          <p className="text-xs text-on-surface-variant italic text-center py-2">Rest Day Guidelines Apply</p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Focus Mode Overlay */}
      <AnimatePresence>
        {isFocusMode && activeFocusEx && (
          <FocusWorkoutOverlay 
            exercise={activeFocusEx}
            currentIndex={currentExIndex}
            totalExercises={exercises.length}
            onClose={() => setIsFocusMode(false)}
            onSetComplete={handleSetComplete}
            onPrevExercise={() => {
              const prev = exercises[currentExIndex - 1] || exercises[exercises.length - 1];
              setActiveFocusExId(prev.id);
            }}
            onNextExercise={() => {
              const next = exercises[currentExIndex + 1] || exercises[0];
              setActiveFocusExId(next.id);
            }}
          />
        )}
      </AnimatePresence>

      {/* Floating Rest Timer */}
      <AnimatePresence>
        {showRestTimer && (
          <RestTimer seconds={restSeconds} onComplete={() => setShowRestTimer(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
