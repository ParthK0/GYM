import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, Info, Zap, Utensils, Droplets, Target, Plus } from 'lucide-react';
import { weeklyPlan, USER_PROFILE } from '../data/planData';
import RadialProgress from '../components/ui/RadialProgress';

/* ─── Macro Donut Chart ─── */
function MacroDonut({ protein, carbs, fats }: { protein: number; carbs: number; fats: number }) {
  const total = protein + carbs + fats;
  const pPct = total > 0 ? (protein / total) * 100 : 0;
  const cPct = total > 0 ? (carbs / total) * 100 : 0;
  const fPct = total > 0 ? (fats / total) * 100 : 0;

  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        {/* Fats (Pink) */}
        <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--color-secondary)" strokeWidth="12" strokeDasharray={`${fPct} ${100 - fPct}`} strokeDashoffset="-0" strokeLinecap="round" />
        {/* Carbs (Cyan) */}
        <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--color-tertiary)" strokeWidth="12" strokeDasharray={`${cPct} ${100 - cPct}`} strokeDashoffset={`-${fPct}`} strokeLinecap="round" />
        {/* Protein (Purple) */}
        <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--color-primary)" strokeWidth="12" strokeDasharray={`${pPct} ${100 - pPct}`} strokeDashoffset={`-${fPct + cPct}`} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
         <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest leading-none mb-1">Total</span>
         <span className="font-headline text-3xl font-black text-on-surface leading-none">{Math.round(total)}</span>
         <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">kcal consumed</span>
      </div>
    </div>
  );
}

/* ─── Meal Emoji Map ─── */
const mealEmoji: Record<string, string> = {
  'Breakfast': '🌅',
  'Mid-Morning': '☀️',
  'Lunch': '🍽️',
  'Pre-Gym Snack': '⚡',
  'Dinner': '🌙',
};

const mealColor: Record<string, string> = {
  'Breakfast': 'bg-primary/20 text-primary',
  'Mid-Morning': 'bg-tertiary/20 text-tertiary',
  'Lunch': 'bg-secondary/20 text-secondary',
  'Pre-Gym Snack': 'bg-primary/20 text-primary',
  'Dinner': 'bg-outline/20 text-outline',
};

/* ═════════════ MAIN VIEW ═════════════ */
export default function FuelView() {
  const todayIndex = new Date().getDay();
  const initialDayIndex = todayIndex === 0 ? 6 : todayIndex - 1; // 0=Mon, 6=Sun
  
  const [selectedDayIndex, setSelectedDayIndex] = useState(initialDayIndex);
  const plan = weeklyPlan[selectedDayIndex];

  // Track meal completion per day in local state
  const [completionMap, setCompletionMap] = useState<Record<string, boolean>>({});

  const toggleMeal = (id: string) => {
    setCompletionMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const currentMeals = useMemo(() => {
    if (!plan || !plan.meals) return [];
    return plan.meals.map((m: any) => ({
      ...m,
      completed: !!completionMap[m.id]
    }));
  }, [plan, completionMap]);

  const consumed = useMemo(() => ({
    calories: currentMeals.filter((m: any) => m.completed).length * 450,
    protein: currentMeals.filter((m: any) => m.completed).length * 40,
    carbs: currentMeals.filter((m: any) => m.completed).length * 55,
    fats: currentMeals.filter((m: any) => m.completed).length * 12,
  }), [currentMeals]);

  return (
    <div className="space-y-8 pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="font-headline text-4xl font-black tracking-tighter text-on-surface">Precision Fueling</h1>
          <p className="text-on-surface-variant font-medium flex items-center gap-2">
            <Target size={16} className="text-primary" />
            Targets Optimized for Week 1 Protocol · {USER_PROFILE.dailyCalories} kcal
          </p>
        </div>

        {/* Day Selection Bento Row */}
        <div className="flex items-center gap-2 solid-card p-2 rounded-[2rem] overflow-x-auto scrollbar-hide shrink-0 shadow-xl shadow-black/20">
          {weeklyPlan.map((day: any, idx: number) => (
            <motion.button
              key={day.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedDayIndex(idx)}
              className={`px-6 py-3 rounded-2xl text-[10px] font-black tracking-widest transition-all whitespace-nowrap uppercase ${
                selectedDayIndex === idx
                  ? 'bg-primary text-on-primary shadow-lg shadow-primary/20'
                  : 'text-on-surface-variant hover:bg-white/5'
              }`}
            >
              {day.dayName.substring(0, 3)}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Macro Overview Card (Spans 2) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 solid-card-elevated rounded-[2.5rem] p-8 flex flex-col md:flex-row items-center gap-10"
        >
          <div className="shrink-0 relative">
             <MacroDonut 
               protein={consumed.protein * 4} 
               carbs={consumed.carbs * 4} 
               fats={consumed.fats * 9} 
             />
             <div className="absolute -top-4 -right-4 bg-primary/20 p-2 rounded-2xl border border-primary/20 backdrop-blur-md">
                <Zap size={20} className="text-primary" fill="currentColor" />
             </div>
          </div>

          <div className="flex-1 w-full space-y-6">
             <div className="flex justify-between items-end border-b border-white/5 pb-4">
                <div>
                   <h3 className="font-headline font-black text-xl">Metabolic Snapshot</h3>
                   <p className="text-xs text-on-surface-variant font-medium">Daily nutrient saturation status</p>
                </div>
                <div className="text-right">
                   <p className="font-headline font-black text-2xl text-primary">{USER_PROFILE.dailyCalories - consumed.calories}</p>
                   <p className="text-[10px] font-black uppercase text-on-surface-variant opacity-60">REMAINING</p>
                </div>
             </div>

             <div className="grid grid-cols-1 gap-4">
                {[
                  { label: 'Protien Synthesis', val: consumed.protein, goal: USER_PROFILE.proteinGoalG, color: '#b76dff', icon: '🥚' },
                  { label: 'Glycogen Storage', val: consumed.carbs, goal: USER_PROFILE.carbGoalG, color: '#2fd9f4', icon: '🍚' },
                  { label: 'Hormonal Support', val: consumed.fats, goal: USER_PROFILE.fatGoalG, color: '#ffb0cd', icon: '🥑' }
                ].map(m => (
                  <div key={m.label} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg shadow-inner group-hover:scale-110 transition-transform">
                      {m.icon}
                    </div>
                    <div className="flex-1 space-y-1.5">
                       <div className="flex justify-between items-end">
                          <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{m.label}</span>
                          <span className="text-xs font-black" style={{ color: m.color }}>{m.val}g <span className="text-[9px] opacity-40">/ {m.goal}g</span></span>
                       </div>
                       <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min((m.val / m.goal) * 100, 100)}%` }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: m.color, boxShadow: `0 0 10px ${m.color}66` }}
                          />
                       </div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </motion.div>

        {/* Hydration & Tips Card (Vertical) */}
        <div className="space-y-6">
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="solid-card rounded-[2.5rem] p-8 flex flex-col items-center justify-between text-center min-h-[220px]"
           >
              <div className="w-full flex justify-between items-start mb-2">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant">Intake Status</h4>
                 <Droplets size={16} className="text-tertiary" />
              </div>
              <RadialProgress 
                progress={65} 
                size={130} 
                color="#2fd9f4"
                label="2.4"
                sublabel="LITRES"
              />
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="mt-4 px-6 py-2 bg-tertiary/10 text-tertiary border border-tertiary/20 rounded-full text-xs font-black uppercase tracking-widest hover:bg-tertiary/20 transition-all flex items-center gap-2"
              >
                LOG HYDRATION <Plus size={14} />
              </motion.button>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="solid-card rounded-[2rem] p-6 bg-primary/5 border-primary/10 relative overflow-hidden"
           >
              <div className="flex items-start gap-4 relative z-10">
                <div className="p-3 rounded-2xl bg-primary/20 text-primary">
                   <Info size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-on-surface">Smart Eating</h4>
                  <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                    Consume leafy greens before starch to blunt insulin response and stay in the "Optimal Zone."
                  </p>
                </div>
              </div>
              <div className="absolute -right-6 -bottom-6 opacity-5 rotate-12">
                 <Utensils size={80} />
              </div>
           </motion.div>
        </div>
      </div>

      {/* Meals Protocol Timeline */}
      <div className="space-y-6 pt-4">
        <div className="flex justify-between items-end">
           <h2 className="font-headline text-2xl font-black tracking-tighter text-on-surface">Meal Execution Protocol</h2>
           <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">{plan.dayName} STATUS</span>
        </div>
        
        <div className="relative">
          {/* Central Connector Line */}
          <div className="absolute left-[31px] top-6 bottom-6 w-px bg-gradient-to-b from-primary/50 via-tertiary/50 to-secondary/50 hidden md:block opacity-20" />

          <div className="space-y-4">
            {currentMeals.map((meal: any, idx: number) => (
              <motion.div
                key={meal.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`relative group flex gap-6 items-start rounded-[2.5rem] p-6 transition-all border ${
                  meal.completed 
                    ? 'bg-primary/5 border-primary/20 opacity-70' 
                    : 'solid-card border-outline hover:border-white/10'
                }`}
              >
                {/* Visual Connector / Number */}
                <div className="relative z-10 shrink-0">
                   <button 
                     onClick={() => toggleMeal(meal.id)}
                     className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-2xl shadow-xl transition-all ${
                       meal.completed 
                         ? 'bg-primary text-white scale-110' 
                         : `${mealColor[meal.type] || 'bg-white/5'} hover:scale-105 active:scale-95`
                     }`}
                   >
                     {meal.completed ? <Check size={32} strokeWidth={3} /> : mealEmoji[meal.type] || '🍴'}
                   </button>
                </div>

                {/* Content */}
                <div className="flex-1 pt-1">
                   <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                       <div className="flex items-center gap-3">
                          <h4 className={`font-headline text-xl font-black transition-all ${meal.completed ? 'text-primary' : 'text-on-surface'}`}>
                            {meal.type}
                          </h4>
                          <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest ${
                             meal.completed ? 'bg-primary/20 text-primary' : 'bg-white/5 text-on-surface-variant'
                          }`}>
                             {meal.timeLabel}
                          </span>
                       </div>
                       {!meal.completed && (
                          <div className="flex items-center gap-1 text-[10px] font-black text-tertiary tracking-widest opacity-60">
                             <Target size={12} /> PROTOCOL COMPLIANCE
                          </div>
                       )}
                   </div>
                   
                   <p className={`text-sm leading-relaxed font-medium transition-all ${meal.completed ? 'text-on-surface-variant/50 line-through' : 'text-on-surface-variant'}`}>
                     {meal.description}
                   </p>

                   {meal.notes && !meal.completed && (
                      <div className="mt-4 flex items-center gap-2 bg-black/20 p-3 rounded-2xl w-fit border border-white/5">
                        <Zap size={14} className="text-secondary" fill="currentColor" />
                        <span className="text-xs font-bold text-secondary">{meal.notes}</span>
                      </div>
                   )}
                </div>

                <div className="hidden lg:flex flex-col items-center justify-center px-4">
                   {!meal.completed && (
                      <button 
                        onClick={() => toggleMeal(meal.id)}
                        className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 transition-all shadow-inner"
                      >
                         <Check size={20} />
                      </button>
                   )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


/* Need to import Zap for the tips */

