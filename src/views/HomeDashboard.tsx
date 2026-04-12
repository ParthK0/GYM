import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Droplets, Footprints, Flame, Moon, ChevronRight, Rocket, Zap, Clock, UtensilsCrossed } from 'lucide-react';
import { getTodayPlan, USER_PROFILE } from '../data/planData';
import { useNavigation } from '../components/layout/AppLayout';
import RadialProgress from '../components/ui/RadialProgress';

/* ─────────── Helpers ─────────── */
function getWeekDates() {
  const today = new Date();
  const curr = today.getDay(); // 0=Sun
  const mon = new Date(today);
  mon.setDate(today.getDate() - (curr === 0 ? 6 : curr - 1));

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(mon);
    d.setDate(mon.getDate() + i);
    return {
      day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
      date: d.getDate(),
      fullDate: d.toDateString(),
      isToday: d.toDateString() === today.toDateString(),
      isPast: d < today && d.toDateString() !== today.toDateString(),
    };
  });
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/* ─────────── Stagger Animation ─────────── */
const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, ease: 'easeOut' },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] } },
};

/* ═════════════ COMPONENT ═════════════ */
export default function HomeDashboard() {
  const { setActiveView } = useNavigation();
  const plan = getTodayPlan();
  const weekDates = getWeekDates();
  const isRestDay = plan.exercises.length === 0;

  /* Streak State */
  const [streakStart, setStreakStart] = useState<string | null>(() => localStorage.getItem('elevate-streak-start'));
  const [streakCount, setStreakCount] = useState<number>(0);

  useEffect(() => {
    if (streakStart) {
      const start = new Date(streakStart);
      if (!isNaN(start.getTime())) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        start.setHours(0, 0, 0, 0);
        
        const diffTime = Math.abs(today.getTime() - start.getTime());
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
        
        if (!isNaN(diffDays)) {
          setStreakCount(diffDays);
        }
      }
    }
  }, [streakStart]);

  const startJourney = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateStr = tomorrow.toISOString();
    localStorage.setItem('elevate-streak-start', dateStr);
    setStreakStart(dateStr);
  };

  /* Hydration state */
  const [waterCount, setWaterCount] = useState<number>(() => {
    try {
      const stored = localStorage.getItem('elevate-water-today');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed.count === 'number' && parsed.date === new Date().toDateString()) {
          return parsed.count;
        }
      }
    } catch (e) {
      console.error('Failed to parse water count', e);
    }
    return 0;
  });

  useEffect(() => {
    localStorage.setItem('elevate-water-today', JSON.stringify({ date: new Date().toDateString(), count: waterCount }));
  }, [waterCount]);

  const totalGlasses = 8;
  const waterProgress = (waterCount / totalGlasses) * 100;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8 pb-10">
      {/* ─── Header ─── */}
      <motion.div variants={item} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline text-4xl md:text-5xl font-black tracking-tighter text-on-surface">
            {getGreeting()}, <span className="text-primary">{USER_PROFILE.name}</span>
          </h1>
          <p className="text-on-surface-variant font-medium mt-1 flex items-center gap-2">
            <Clock size={16} className="text-secondary" />
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        
        {streakStart ? (
          <div className="flex items-center gap-3 glass px-5 py-3 rounded-2xl border-primary/20 bg-primary/5">
            <Zap size={20} className="text-primary animate-pulse" fill="currentColor" />
            <div className="leading-tight">
              <p className="text-[10px] uppercase font-bold tracking-widest text-primary/70">Current Streak</p>
              <p className="font-headline font-black text-xl">{streakCount} Days</p>
            </div>
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startJourney}
            className="kinetic-gradient text-on-primary-fixed font-headline font-black px-6 py-4 rounded-2xl neon-glow-primary flex items-center gap-3 group"
          >
            <Rocket size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            START YOUR JOURNEY
          </motion.button>
        )}
      </motion.div>

      {/* ─── Bento Grid ─── */}
      <div className="bento-grid">
        
        {/* Main Focus / Hero (Spans 2x2) */}
        <motion.div 
          variants={item} 
          className="md:col-span-2 md:row-span-2 glass-premium rounded-[2.5rem] p-8 relative overflow-hidden flex flex-col justify-between min-h-[320px]"
        >
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                isRestDay ? 'border-tertiary/30 text-tertiary bg-tertiary/5' : 'border-primary/30 text-primary bg-primary/5'
              }`}>
                {isRestDay ? 'RECOVERY PHASE' : 'ACTIVE PHASE'}
              </span>
              <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Protocol Week 1</span>
            </div>
            
            <h2 className="font-headline text-5xl md:text-6xl font-black tracking-tighter leading-[0.9] max-w-md">
              {plan.workoutTitle}
            </h2>
            
            <p className="text-on-surface-variant font-medium flex items-center gap-4 flex-wrap text-sm pt-2">
              {!isRestDay ? (
                <>
                  <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
                    <Clock size={14} className="text-primary" /> {plan.workoutDuration}
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
                    <Zap size={14} className="text-primary" /> {plan.primaryFocus}
                  </span>
                </>
              ) : (
                <span className="flex items-center gap-2 bg-tertiary/5 text-tertiary px-4 py-2 rounded-full border border-tertiary/10">
                  <Moon size={16} /> Rest deeply & log 5k steps
                </span>
              )}
            </p>
          </div>

          <div className="relative z-10 pt-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveView('training')}
              className="w-full md:w-auto kinetic-gradient text-on-primary-fixed font-headline font-black px-10 py-5 rounded-3xl flex items-center justify-center gap-3 shadow-xl transition-all"
            >
              {isRestDay ? 'VIEW RECOVERY TASKS' : 'INITIALIZE WORKOUT'}
              <ChevronRight size={24} />
            </motion.button>
          </div>

          {/* Decorative Gradients */}
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-primary/20 blur-[100px] rounded-full" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-secondary/15 blur-[100px] rounded-full" />
        </motion.div>

        {/* Weekly Progress Card (Vertical Rectangle) */}
        <motion.div variants={item} className="md:row-span-2 glass-premium rounded-[2.5rem] p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-headline font-bold text-on-surface">Weekly Flow</h4>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
              <ChevronRight size={14} className="text-on-surface-variant" />
            </div>
          </div>
          
          <div className="space-y-2 flex-1 outline-none">
            {weekDates.map((d) => (
              <div 
                key={d.day} 
                className={`flex items-center justify-between p-3 rounded-2xl transition-all ${
                  d.isToday ? 'bg-primary/20 border border-primary/20 shadow-lg' : d.isPast ? 'bg-white/5' : 'opacity-40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-black w-8 text-center ${d.isToday ? 'text-primary' : 'text-outline'}`}>
                    {d.day.toUpperCase()}
                  </span>
                  <span className="font-headline font-bold text-sm">{d.date}</span>
                </div>
                {d.isToday && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
                {d.isPast && <Zap size={12} className="text-secondary" fill="currentColor" />}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hydration (Square) */}
        <motion.div variants={item} className="glass rounded-[2rem] p-6 flex flex-col items-center justify-between group">
          <div className="w-full flex justify-between items-start">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Hydration</h4>
            <Droplets size={16} className="text-tertiary" />
          </div>
          <RadialProgress 
            progress={waterProgress} 
            size={110} 
            color="#2fd9f4"
            label={waterCount.toString()}
            sublabel="Glasses"
          />
          <div className="flex gap-2">
            <button 
              onClick={() => setWaterCount(Math.max(0, waterCount - 1))}
              className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">remove</span>
            </button>
            <button 
              onClick={() => setWaterCount(waterCount + 1)}
              className="w-8 h-8 rounded-full bg-tertiary/20 text-tertiary flex items-center justify-center hover:bg-tertiary/30 transition-colors"
            >
              <span className="material-symbols-outlined text-sm font-bold">add</span>
            </button>
          </div>
        </motion.div>

        {/* Steps (Square) */}
        <motion.div variants={item} className="glass rounded-[2rem] p-6 flex flex-col items-center justify-between">
          <div className="w-full flex justify-between items-start">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Activity</h4>
            <Footprints size={16} className="text-primary" />
          </div>
          <RadialProgress 
            progress={84} 
            size={110} 
            color="#ddb7ff"
            label="8.4k"
            sublabel="Steps"
          />
          <p className="text-[9px] font-bold text-primary/60 uppercase tracking-tighter">Goal: 10,000</p>
        </motion.div>

        {/* Calories (Square) */}
        <motion.div variants={item} className="glass rounded-[2rem] p-6 flex flex-col items-center justify-between">
          <div className="w-full flex justify-between items-start">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Metabolic</h4>
            <Flame size={16} className="text-secondary" />
          </div>
          <RadialProgress 
            progress={65} 
            size={110} 
            color="#ffb0cd"
            label="642"
            sublabel="kCal"
          />
          <p className="text-[9px] font-bold text-secondary/60 uppercase tracking-tighter">Active Burn</p>
        </motion.div>

        {/* Nutrition Preview (Spans 3 cols on desktop) */}
        <motion.div 
          variants={item} 
          onClick={() => setActiveView('fuel')}
          className="md:col-span-3 glass-premium rounded-[2.5rem] p-7 flex flex-col md:flex-row items-center gap-8 cursor-pointer hover:bg-white/[0.04] transition-all group"
        >
          <div className="shrink-0">
             <RadialProgress 
              progress={78} 
              size={120} 
              color="#b76dff"
              label="1.4k"
              sublabel="kCal Left"
              icon={<UtensilsCrossed size={14} className="text-primary/60 mb-1" />}
            />
          </div>
          <div className="flex-1 w-full space-y-5">
            <div className="flex items-center justify-between">
              <h4 className="font-headline font-bold text-on-surface">Daily Fuel Status</h4>
              <span className="text-xs font-bold text-primary group-hover:translate-x-1 transition-transform flex items-center gap-1">
                ADJUST MACROS <ChevronRight size={14} />
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Protien', val: '142g', color: 'bg-primary' },
                { label: 'Carbs', val: '210g', color: 'bg-tertiary' },
                { label: 'Fats', val: '45g', color: 'bg-secondary' }
              ].map(m => (
                <div key={m.label} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
                    <span>{m.label}</span>
                    <span>{m.val}</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '70%' }}
                      className={`h-full ${m.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}

