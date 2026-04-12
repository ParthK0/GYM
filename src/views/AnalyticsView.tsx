import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Camera, TrendingDown, Ruler, ImagePlus, Shield, ChevronRight, Activity, Calendar, ArrowRight } from 'lucide-react';
import { USER_PROFILE, LATEST_MEASUREMENTS } from '../data/planData';

/* ─── Mock weight data ─── */
const weightData = [
  { day: 'Mon', weight: 103.2 },
  { day: 'Tue', weight: 102.8 },
  { day: 'Wed', weight: 103.0 },
  { day: 'Thu', weight: 102.5 },
  { day: 'Fri', weight: 102.3 },
  { day: 'Sat', weight: 102.0 },
  { day: 'Sun', weight: 101.8 },
];



/* ─── Premium Bezier Weight Chart ─── */
function WeightChart() {
  const minW = Math.min(...weightData.map((d) => d.weight)) - 0.5;
  const maxW = Math.max(...weightData.map((d) => d.weight)) + 0.5;
  const range = maxW - minW;
  const chartW = 800;
  const chartH = 300;
  const padding = 60;

  const points = useMemo(() => weightData.map((d, i) => {
    const x = padding + (i / (weightData.length - 1)) * (chartW - padding * 2);
    const y = chartH - padding - ((d.weight - minW) / range) * (chartH - padding * 2);
    return { x, y, ...d };
  }), [range, minW]);

  // Generate Bezier path for smooth curve
  const bezierPath = useMemo(() => {
    if (points.length < 2) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const curr = points[i];
      const next = points[i + 1];
      const cp1x = curr.x + (next.x - curr.x) / 2;
      const cp2x = curr.x + (next.x - curr.x) / 2;
      d += ` C ${cp1x} ${curr.y}, ${cp2x} ${next.y}, ${next.x} ${next.y}`;
    }
    return d;
  }, [points]);

  const areaPath = `${bezierPath} L ${points[points.length - 1].x} ${chartH - padding} L ${points[0].x} ${chartH - padding} Z`;

  return (
    <div className="relative w-full aspect-[16/6] min-h-[300px]">
      <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="chartGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#b76dff" />
            <stop offset="100%" stopColor="#2fd9f4" />
          </linearGradient>
          <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#b76dff" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* X-axis indicators */}
        {points.map((p, i) => (
           <g key={i}>
             <line x1={p.x} y1={padding} x2={p.x} y2={chartH - padding} stroke="white" strokeOpacity="0.03" strokeWidth="1" />
             <text x={p.x} y={chartH - padding + 25} textAnchor="middle" className="fill-on-surface-variant font-black" style={{ fontSize: '12px' }}>{p.day}</text>
           </g>
        ))}

        {/* Area segment */}
        <motion.path
          d={areaPath}
          fill="url(#areaGrad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />

        {/* The smooth line */}
        <motion.path
          d={bezierPath}
          fill="none"
          stroke="url(#chartGrad)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />

        {/* Data Nodes */}
        {points.map((p, i) => (
          <g key={i} className="group">
            <circle cx={p.x} cy={p.y} r="6" fill="#000" stroke="url(#chartGrad)" strokeWidth="3" />
            <motion.text 
              x={p.x} y={p.y - 20} textAnchor="middle" 
              className="fill-white font-black opacity-0 group-hover:opacity-100 transition-opacity" 
              style={{ fontSize: '14px' }}
            >
              {p.weight}
            </motion.text>
          </g>
        ))}
      </svg>
    </div>
  );
}

const measurementFields = [
  { label: 'Waist circumference', unit: 'cm', key: 'waist', icon: '📏' },
  { label: 'Chest width', unit: 'cm', key: 'chest', icon: '👕' },
  { label: 'Hip width', unit: 'cm', key: 'hips', icon: '👖' },
  { label: 'Midrange Belly', unit: 'cm', key: 'belly', icon: '📍' },
  { label: 'Thigh (Quads)', unit: 'cm', key: 'thigh', icon: '🍗' },
  { label: 'Peak Biceps', unit: 'cm', key: 'arms', icon: '💪' },
];

/* ═════════════ MAIN VIEW ═════════════ */
export default function AnalyticsView() {
  const [measurements, setMeasurements] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    Object.entries(LATEST_MEASUREMENTS).forEach(([k, v]) => {
      initial[k] = v.toString();
    });
    return initial;
  });

  const progressPct = ((USER_PROFILE.startWeight - USER_PROFILE.currentWeight) / (USER_PROFILE.startWeight - USER_PROFILE.goalWeight)) * 100;

  return (
    <div className="space-y-10 pb-20">
      {/* Vault Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-[10px]">
             <Shield size={14} /> Biometric Data Vault
          </div>
          <h1 className="font-headline text-4xl font-black tracking-tighter text-on-surface">Physique Analytics</h1>
          <p className="text-on-surface-variant font-medium max-w-md">Secure tracking of your body's molecular and physical transformation.</p>
        </div>
        
        <div className="flex items-center gap-3 bg-surface-container-low p-2 rounded-2xl border border-white/5">
           <div className="px-4 py-2 bg-black/40 rounded-xl">
              <p className="text-[8px] font-black uppercase text-on-surface-variant mb-1">Total Loss</p>
              <p className="text-xl font-black text-primary">-{ (USER_PROFILE.startWeight - USER_PROFILE.currentWeight).toFixed(1) } <span className="text-xs">KG</span></p>
           </div>
           <div className="px-4 py-2">
              <p className="text-[8px] font-black uppercase text-on-surface-variant mb-1">To Goal</p>
              <p className="text-xl font-black text-on-surface">{ (USER_PROFILE.currentWeight - USER_PROFILE.goalWeight).toFixed(1) } <span className="text-xs">KG</span></p>
           </div>
        </div>
      </div>

      {/* Main Stats Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Weight Trend Bento Card */}
        <div className="md:col-span-2 glass-premium rounded-[2.5rem] p-8 space-y-8 overflow-hidden relative">
           <div className="flex justify-between items-start pb-4 border-b border-white/10">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
                    <TrendingDown size={24} />
                 </div>
                 <div>
                    <h3 className="font-headline font-black text-xl">Weight Deviation</h3>
                    <p className="text-xs text-on-surface-variant font-medium">Weekly trend analysis (Bezier Smooth)</p>
                 </div>
              </div>
              <div className="text-right">
                 <p className="text-[10px] font-black uppercase text-on-surface-variant opacity-60">CURRENT LOAD</p>
                 <p className="font-headline text-3xl font-black text-on-surface">{USER_PROFILE.currentWeight} <span className="text-sm">KG</span></p>
              </div>
           </div>

           <WeightChart />
           
           <div className="absolute top-0 right-0 p-8 opacity-5">
              <Activity size={200} />
           </div>
        </div>

        {/* Phase Progress Card */}
        <div className="glass rounded-[2.5rem] p-8 flex flex-col justify-between relative overflow-hidden">
           <div className="space-y-6 relative z-10">
              <h3 className="font-headline font-black text-xl">Transformation Phase</h3>
              <div className="space-y-4">
                 <div className="flex justify-between items-end">
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Fat Loss Saturation</p>
                    <p className="text-xl font-black text-primary">{Math.round(progressPct)}%</p>
                 </div>
                 <div className="h-4 bg-white/5 rounded-full p-1 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      className="h-full kinetic-gradient rounded-full shadow-[0_0_15px_rgba(183,109,255,0.4)]"
                    />
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                 <div className="space-y-1">
                    <p className="text-[8px] font-black uppercase text-on-surface-variant">Baseline</p>
                    <p className="text-lg font-black">{USER_PROFILE.startWeight} kg</p>
                 </div>
                 <div className="space-y-1 text-right">
                    <p className="text-[8px] font-black uppercase text-on-surface-variant">Objective</p>
                    <p className="text-lg font-black text-secondary">{USER_PROFILE.goalWeight} kg</p>
                 </div>
              </div>
           </div>
           
           <button className="mt-10 w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              EXPORT PROTOCOL DATA <Calendar size={14} />
           </button>
        </div>
      </div>

      {/* Tape Measurements Protocol */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
           <h2 className="font-headline text-2xl font-black tracking-tighter text-on-surface flex items-center gap-3">
             <Ruler className="text-secondary" /> Dimension Log
           </h2>
           <span className="bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full border border-secondary/20">
              UPDATED 2 DAYS AGO
           </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
           {measurementFields.map((field) => (
             <div key={field.key} className="glass rounded-[1.5rem] p-5 flex items-center gap-6 group hover:border-white/10 transition-all border border-white/5 shadow-inner">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-2xl group-hover:bg-primary/10 group-hover:text-primary transition-all">
                   {field.icon}
                </div>
                <div className="flex-1 space-y-1">
                   <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{field.label}</p>
                   <div className="flex items-end gap-2">
                      <input 
                        type="number" 
                        value={measurements[field.key] || ''}
                        onChange={(e) => setMeasurements({ ...measurements, [field.key]: e.target.value })}
                        className="bg-transparent border-none p-0 text-3xl font-black text-on-surface focus:outline-none w-24"
                      />
                      <span className="text-xs font-black text-on-surface-variant mb-1.5">{field.unit}</span>
                   </div>
                </div>
                <div className="opacity-0 group-hover:opacity-30 transition-opacity">
                   <ChevronRight size={20} />
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* Visual Progress Grid */}
      <div className="space-y-6">
         <div className="flex justify-between items-end">
            <h2 className="font-headline text-2xl font-black tracking-tighter text-on-surface flex items-center gap-3">
               <Camera className="text-tertiary" /> Visual Comparison
            </h2>
            <button className="text-[10px] font-black text-tertiary uppercase tracking-widest flex items-center gap-2 hover:brightness-125 transition-all">
               OPEN FULL GALLERY <ArrowRight size={14} />
            </button>
         </div>

         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }, (_, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`relative aspect-[3/4] rounded-[1.5rem] overflow-hidden group cursor-pointer border ${
                  i === 0 
                  ? 'bg-primary/5 border-primary/20 shadow-lg' 
                  : 'glass border-white/5 opacity-40'
                }`}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                   <div className={`p-4 rounded-full ${i === 0 ? 'bg-primary text-white shadow-xl scale-125' : 'bg-white/5 text-on-surface-variant'}`}>
                      <ImagePlus size={24} />
                   </div>
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant group-hover:text-on-surface transition-colors">
                      Week {i + 1}
                   </p>
                </div>
                {/* Status Badge */}
                <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md text-[8px] font-black uppercase tracking-widest">
                   { i === 0 ? 'ACTIVE' : 'LOCKED' }
                </div>
              </motion.div>
            ))}
         </div>
      </div>
    </div>
  );
}
