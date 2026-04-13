import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Droplets, Flame, Moon, ChevronRight, Rocket, Zap, Clock, TrendingUp } from 'lucide-react';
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
    transition: { staggerChildren: 0.1, ease: [0.23, 1, 0.32, 1] },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } },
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
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-10 pb-10">
      {/* ─── Header ─── */}
      <motion.div variants={item} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter text-on-surface leading-none">
            {getGreeting()}, <span className="text-primary italic">{USER_PROFILE.name}</span>
          </h1>
          <p className="text-on-surface-variant font-bold mt-3 flex items-center gap-3 tracking-wide">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase()}
          </p>
        </div>
        
        {streakStart ? (
          <div className="flex items-center gap-4 solid-card px-6 py-4 rounded-3xl border-primary/20 bg-primary/5">
            <Zap size={24} className="text-primary" fill="currentColor" />
            <div className="leading-tight">
              <p className="text-[10px] uppercase font-black tracking-[0.2em] text-primary/70">Protocol Active</p>
              <p className="font-headline font-black text-2xl">{streakCount} DAY STREAK</p>
            </div>
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={startJourney}
            className="kinetic-gradient text-on-primary font-headline font-black px-8 py-5 rounded-3xl shadow-[0_20px_40px_-10px_var(--color-primary)] flex items-center gap-3 transition-shadow"
          >
            <Rocket size={20} />
            ACTIVATE PROTOCOL
          </motion.button>
        )}
      </motion.div>

      {/* ─── Bento Grid ─── */}
      <div className="bento-grid">
        
        {/* Main Focus / Hero (Spans 2x2) */}
        <motion.div 
          variants={item} 
          className="md:col-span-2 md:row-span-2 image-card min-h-[420px] group"
        >
          {/* Background Image */}
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
            src="/assets/images/hero.png" 
            className="absolute inset-0 w-full h-full object-cover grayscale-[0.2] transition-transform duration-700 group-hover:scale-105"
            alt="Training Hero"
          />
          <div className="absolute inset-0 image-overlay" />
          
          <div className="relative z-10 p-10 h-full flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border ${
                  isRestDay ? 'border-tertiary text-tertiary bg-tertiary/10' : 'border-primary text-primary bg-primary/10'
                }`}>
                  {isRestDay ? 'RECOVERY' : 'PERFORMANCE'}
                </span>
                <span className="text-white/60 text-[10px] font-bold uppercase tracking-[0.2em]">WK 01 / DAY 0{new Date().getDay() || 7}</span>
              </div>
              
              <h2 className="font-headline text-6xl md:text-7xl font-black tracking-tighter leading-[0.85] text-white">
                {plan.workoutTitle.toUpperCase()}
              </h2>
              
              <div className="flex items-center gap-6 flex-wrap pt-4">
                {!isRestDay ? (
                  <>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase text-white/40 tracking-widest">Duration</span>
                      <span className="font-headline font-bold text-xl text-white flex items-center gap-2">
                         {plan.workoutDuration} <Clock size={16} className="text-primary" />
                      </span>
                    </div>
                    <div className="flex flex-col border-l border-white/10 pl-6">
                      <span className="text-[10px] font-black uppercase text-white/40 tracking-widest">Focus Area</span>
                      <span className="font-headline font-bold text-xl text-white flex items-center gap-2">
                        {plan.primaryFocus} <Zap size={16} className="text-primary" />
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="bg-tertiary/20 text-tertiary px-6 py-3 rounded-2xl border border-tertiary/20 flex items-center gap-3">
                    <Moon size={20} />
                    <span className="font-headline font-bold">DEEP RECOVERY ACTIVE</span>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-8">
              <motion.button
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveView('training')}
                className="w-full md:w-auto bg-white text-black font-headline font-black px-12 py-5 rounded-full flex items-center justify-center gap-3 shadow-2xl transition-all"
              >
                {isRestDay ? 'RECOVERY PROTOCOL' : 'BEGIN TRAINING'}
                <ChevronRight size={24} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Weekly Progress Card */}
        <motion.div variants={item} className="md:row-span-2 solid-card-elevated rounded-[2.5rem] p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-8">
            <h4 className="font-headline text-xl font-black text-on-surface">FLOW</h4>
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
              <TrendingUp size={16} className="text-primary" />
            </div>
          </div>
          
          <div className="space-y-3 flex-1">
            {weekDates.map((d) => (
              <div 
                key={d.day} 
                className={`flex items-center justify-between p-4 rounded-2xl transition-all ${
                  d.isToday 
                    ? 'bg-primary text-on-primary shadow-[0_10px_20px_-5px_var(--color-primary)]' 
                    : d.isPast ? 'bg-white/[0.03] opacity-60' : 'border border-outline'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`text-[10px] font-black w-8 text-center ${d.isToday ? 'text-white' : 'text-on-surface-variant'}`}>
                    {d.day.toUpperCase()}
                  </span>
                  <span className="font-headline font-bold text-lg">{d.date}</span>
                </div>
                {d.isToday ? <Flame size={18} fill="currentColor" /> : d.isPast && <Zap size={14} className="text-secondary" fill="currentColor" />}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hydration */}
        <motion.div variants={item} className="solid-card rounded-[2.5rem] p-8 flex flex-col items-center justify-between group">
          <div className="w-full flex justify-between items-start mb-4">
            <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-on-surface-variant">Hydration</h4>
            <Droplets size={18} className="text-tertiary" />
          </div>
          <RadialProgress 
            progress={waterProgress} 
            size={130} 
            color="var(--color-tertiary)"
            label={waterCount.toString()}
            sublabel="Glasses"
          />
          <div className="flex gap-4 mt-6">
            <button 
              onClick={() => setWaterCount(Math.max(0, waterCount - 1))}
              className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all border border-white/5"
            >
              <span className="material-symbols-outlined text-xl">remove</span>
            </button>
            <button 
              onClick={() => setWaterCount(waterCount + 1)}
              className="w-10 h-10 rounded-xl bg-tertiary text-on-tertiary flex items-center justify-center hover:scale-110 transition-all shadow-lg"
            >
              <span className="material-symbols-outlined text-xl font-bold">add</span>
            </button>
          </div>
        </motion.div>

        {/* Metabolic */}
        <motion.div variants={item} className="solid-card rounded-[2.5rem] p-8 flex flex-col items-center justify-between">
          <div className="w-full flex justify-between items-start mb-4">
            <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-on-surface-variant">Metabolic</h4>
            <Flame size={18} className="text-secondary" />
          </div>
          <RadialProgress 
            progress={65} 
            size={130} 
            color="var(--color-secondary)"
            label="642"
            sublabel="kCal Burn"
          />
          <p className="text-[10px] font-black text-secondary uppercase tracking-widest mt-6">ACTIVE PHASE</p>
        </motion.div>

        {/* Nutrition Preview */}
        <motion.div 
          whileHover={{ scale: 0.99 }}
          variants={item} 
          onClick={() => setActiveView('fuel')}
          className="md:col-span-3 image-card min-h-[220px] cursor-pointer flex flex-col md:flex-row items-center gap-10 group"
        >
          <img 
            src="/assets/images/fuel.png" 
            className="absolute inset-0 w-full h-full object-cover grayscale-[0.3] opacity-40 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-60" 
            alt="Nutrition"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          
          <div className="relative z-10 p-10 flex flex-col md:flex-row items-center gap-10 w-full font-headline">
             <RadialProgress 
              progress={78} 
              size={140} 
              color="var(--color-primary)"
              label="1.4k"
              sublabel="Left"
            />
            <div className="flex-1 w-full space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-3xl font-black text-white tracking-tighter italic">NUTRITION STRATEGY</h4>
                  <p className="text-on-surface-variant font-bold tracking-wide uppercase text-xs mt-1">High Performance Diet - Week 1</p>
                </div>
                <div className="hidden md:flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/5">
                  <span className="text-[10px] font-black text-white">ADJUST PLAN</span>
                  <ChevronRight size={14} className="text-white" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { label: 'Protien', val: '142g', color: 'bg-primary' },
                  { label: 'Carbs', val: '210g', color: 'bg-tertiary' },
                  { label: 'Fats', val: '45g', color: 'bg-secondary' }
                ].map(m => (
                  <div key={m.label} className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-[9px] font-black uppercase tracking-[0.2em] text-on-surface-variant">{m.label}</span>
                      <span className="text-sm font-black text-white">{m.val}</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '70%' }}
                        className={`h-full ${m.color} shadow-[0_0_10px_currentColor]`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}

