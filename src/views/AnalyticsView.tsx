import { useState, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, TrendingDown, Ruler, ImagePlus, Shield, ChevronRight, Activity, Plus, X, Download, Share2 } from 'lucide-react';
import { USER_PROFILE, LATEST_MEASUREMENTS } from '../data/planData';
import { usePersistence } from '../hooks/usePersistence';
import type { WeightLogEntry, ProgressPhoto } from '../types';

/* ─── Premium Bezier Weight Chart ─── */
function WeightChart({ data }: { data: WeightLogEntry[] }) {
  const chartData = data.length >= 2 ? data.slice(-14) : [
    { date: 'Mon', weight: 103.2 },
    { date: 'Tue', weight: 102.8 },
    { date: 'Wed', weight: 103.0 },
    { date: 'Thu', weight: 102.5 },
    { date: 'Fri', weight: 102.3 },
    { date: 'Sat', weight: 102.0 },
    { date: 'Sun', weight: 101.8 },
  ];

  const minW = Math.min(...chartData.map((d) => d.weight)) - 0.5;
  const maxW = Math.max(...chartData.map((d) => d.weight)) + 0.5;
  const range = maxW - minW;
  const chartW = 800;
  const chartH = 300;
  const padding = 60;

  const points = useMemo(() => chartData.map((d, i) => {
    const x = padding + (i / (chartData.length - 1)) * (chartW - padding * 2);
    const y = chartH - padding - ((d.weight - minW) / range) * (chartH - padding * 2);
    const label = typeof d.date === 'string' && d.date.length > 5
      ? new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      : d.date;
    return { x, y, weight: d.weight, label };
  }), [chartData, range, minW]);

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
             <text x={p.x} y={chartH - padding + 25} textAnchor="middle" className="fill-on-surface-variant font-black" style={{ fontSize: '12px' }}>{p.label}</text>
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

  // Real weight logging
  const [weightLogs, setWeightLogs] = usePersistence<WeightLogEntry[]>('elevate-weight-logs', []);
  const [showWeightInput, setShowWeightInput] = useState(false);
  const [newWeight, setNewWeight] = useState('');

  // Photo upload
  const [photos, setPhotos] = usePersistence<ProgressPhoto[]>('elevate-progress-photos', []);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);

  const logWeight = useCallback(() => {
    const w = parseFloat(newWeight);
    if (isNaN(w) || w <= 0) return;
    
    const today = new Date().toISOString().split('T')[0];
    setWeightLogs(prev => {
      const existing = prev.findIndex(e => e.date === today);
      if (existing !== -1) {
        const updated = [...prev];
        updated[existing] = { date: today, weight: w };
        return updated;
      }
      return [...prev, { date: today, weight: w }];
    });
    setNewWeight('');
    setShowWeightInput(false);
  }, [newWeight, setWeightLogs]);

  const handlePhotoUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      const weekNum = photos.length + 1;
      setPhotos(prev => [...prev, {
        id: `photo-${Date.now()}`,
        date: new Date().toISOString(),
        week: weekNum,
        dataUrl,
        label: `Week ${weekNum}`,
      }]);
    };
    reader.readAsDataURL(file);
    
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, [photos, setPhotos]);

  const deletePhoto = useCallback((id: string) => {
    setPhotos(prev => prev.filter(p => p.id !== id));
    setSelectedPhotoIdx(null);
  }, [setPhotos]);

  const currentWeight = weightLogs.length > 0 ? weightLogs[weightLogs.length - 1].weight : USER_PROFILE.currentWeight;
  const progressPct = ((USER_PROFILE.startWeight - currentWeight) / (USER_PROFILE.startWeight - USER_PROFILE.goalWeight)) * 100;

  // Export workout summary as image
  const exportSummary = useCallback(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    const gradient = ctx.createLinearGradient(0, 0, 1080, 1350);
    gradient.addColorStop(0, '#0a0a0c');
    gradient.addColorStop(1, '#1a1a2e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1080, 1350);

    // Brand bar
    const brandGrad = ctx.createLinearGradient(0, 0, 1080, 0);
    brandGrad.addColorStop(0, '#8b5cf6');
    brandGrad.addColorStop(1, '#ec4899');
    ctx.fillStyle = brandGrad;
    ctx.fillRect(0, 0, 1080, 8);

    // Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 64px Space Grotesk, sans-serif';
    ctx.fillText('ELEVATE', 80, 120);
    
    ctx.fillStyle = '#8b5cf6';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText('PROGRESS REPORT', 80, 170);

    // Stats
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 48px Space Grotesk, sans-serif';
    ctx.fillText(`${currentWeight} kg`, 80, 300);
    
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '20px Inter, sans-serif';
    ctx.fillText(`Started: ${USER_PROFILE.startWeight} kg → Goal: ${USER_PROFILE.goalWeight} kg`, 80, 340);
    ctx.fillText(`Progress: ${Math.round(progressPct)}%`, 80, 380);
    ctx.fillText(`Total Lost: ${(USER_PROFILE.startWeight - currentWeight).toFixed(1)} kg`, 80, 420);

    // Weight history
    if (weightLogs.length > 0) {
      ctx.fillStyle = '#8b5cf6';
      ctx.font = 'bold 24px Inter, sans-serif';
      ctx.fillText('WEIGHT HISTORY', 80, 520);

      weightLogs.slice(-7).forEach((log, i) => {
        ctx.fillStyle = '#a1a1aa';
        ctx.font = '18px Inter, sans-serif';
        ctx.fillText(`${log.date}: ${log.weight} kg`, 80, 570 + i * 40);
      });
    }

    // Measurements
    ctx.fillStyle = '#ec4899';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText('MEASUREMENTS', 80, 900);

    measurementFields.forEach((field, i) => {
      const val = measurements[field.key] || '—';
      ctx.fillStyle = '#a1a1aa';
      ctx.font = '18px Inter, sans-serif';
      ctx.fillText(`${field.label}: ${val} ${field.unit}`, 80, 950 + i * 40);
    });

    // Footer
    ctx.fillStyle = '#27272a';
    ctx.fillRect(0, 1270, 1080, 80);
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '16px Inter, sans-serif';
    ctx.fillText(`Generated on ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`, 80, 1320);

    // Download
    const link = document.createElement('a');
    link.download = `elevate-progress-${new Date().toISOString().split('T')[0]}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, [currentWeight, progressPct, weightLogs, measurements]);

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
        
        <div className="flex items-center gap-3">
          <div className="bg-surface-container-low p-2 rounded-2xl border border-outline flex items-center gap-2">
             <div className="px-4 py-2 bg-black/40 rounded-xl">
                <p className="text-[8px] font-black uppercase text-on-surface-variant mb-1">Total Loss</p>
                <p className="text-xl font-black text-primary">-{ (USER_PROFILE.startWeight - currentWeight).toFixed(1) } <span className="text-xs">KG</span></p>
             </div>
             <div className="px-4 py-2">
                <p className="text-[8px] font-black uppercase text-on-surface-variant mb-1">To Goal</p>
                <p className="text-xl font-black text-on-surface">{ (currentWeight - USER_PROFILE.goalWeight).toFixed(1) } <span className="text-xs">KG</span></p>
             </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={exportSummary}
            className="p-3 rounded-2xl bg-primary/10 text-primary hover:bg-primary/20 transition-all border border-primary/20"
            title="Export Progress Report"
          >
            <Download size={20} />
          </motion.button>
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
                    <p className="text-xs text-on-surface-variant font-medium">
                      {weightLogs.length > 0 ? `${weightLogs.length} logs tracked` : 'Weekly trend analysis (Bezier Smooth)'}
                    </p>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                   <p className="text-[10px] font-black uppercase text-on-surface-variant opacity-60">CURRENT LOAD</p>
                   <p className="font-headline text-3xl font-black text-on-surface">{currentWeight} <span className="text-sm">KG</span></p>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowWeightInput(!showWeightInput)}
                  className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center hover:bg-primary/30 transition-all"
                >
                  <Plus size={20} />
                </motion.button>
              </div>
           </div>

           {/* Weight Input */}
           <AnimatePresence>
             {showWeightInput && (
               <motion.div
                 initial={{ height: 0, opacity: 0 }}
                 animate={{ height: 'auto', opacity: 1 }}
                 exit={{ height: 0, opacity: 0 }}
                 className="overflow-hidden"
               >
                 <div className="flex items-center gap-3 pb-4">
                   <input
                     type="number"
                     step="0.1"
                     value={newWeight}
                     onChange={e => setNewWeight(e.target.value)}
                     placeholder="Enter today's weight (kg)"
                     className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-on-surface font-headline font-black focus:outline-none focus:border-primary/40 transition-all"
                     autoFocus
                     onKeyDown={e => e.key === 'Enter' && logWeight()}
                   />
                   <motion.button
                     whileTap={{ scale: 0.9 }}
                     onClick={logWeight}
                     className="px-6 py-3 rounded-2xl kinetic-gradient text-on-primary font-black text-sm"
                   >
                     LOG
                   </motion.button>
                 </div>
               </motion.div>
             )}
           </AnimatePresence>

           <WeightChart data={weightLogs} />
           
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
                      animate={{ width: `${Math.min(progressPct, 100)}%` }}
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
           
           <button 
             onClick={exportSummary}
             className="mt-10 w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all flex items-center justify-center gap-2"
           >
              EXPORT PROTOCOL DATA <Share2 size={14} />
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

      {/* Visual Progress Grid with Photo Upload */}
      <div className="space-y-6">
         <div className="flex justify-between items-end">
            <h2 className="font-headline text-2xl font-black tracking-tighter text-on-surface flex items-center gap-3">
               <Camera className="text-tertiary" /> Visual Comparison
            </h2>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="text-[10px] font-black text-tertiary uppercase tracking-widest flex items-center gap-2 hover:brightness-125 transition-all bg-tertiary/10 px-4 py-2 rounded-full border border-tertiary/20"
            >
               <Plus size={14} /> ADD PHOTO
            </button>
         </div>

         <input
           ref={fileInputRef}
           type="file"
           accept="image/*"
           capture="environment"
           onChange={handlePhotoUpload}
           className="hidden"
         />

         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }, (_, i) => {
              const photo = photos[i];
              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (photo) setSelectedPhotoIdx(i);
                    else fileInputRef.current?.click();
                  }}
                  className={`relative aspect-[3/4] rounded-[1.5rem] overflow-hidden group cursor-pointer border ${
                    photo 
                    ? 'border-primary/20 shadow-lg' 
                    : i === photos.length
                    ? 'bg-primary/5 border-primary/20 shadow-lg'
                    : 'glass border-white/5 opacity-40'
                  }`}
                >
                  {photo ? (
                    <>
                      <img src={photo.dataUrl} alt={photo.label} className="absolute inset-0 w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white">{photo.label}</p>
                        <p className="text-[8px] text-white/60 font-bold">
                          {new Date(photo.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                       <div className={`p-4 rounded-full ${i === photos.length ? 'bg-primary text-white shadow-xl scale-125' : 'bg-white/5 text-on-surface-variant'}`}>
                          <ImagePlus size={24} />
                       </div>
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant group-hover:text-on-surface transition-colors">
                          Week {i + 1}
                       </p>
                    </div>
                  )}
                  {/* Status Badge */}
                  <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md text-[8px] font-black uppercase tracking-widest">
                     { photo ? 'CAPTURED' : i === photos.length ? 'ACTIVE' : 'LOCKED' }
                  </div>
                </motion.div>
              );
            })}
         </div>
      </div>

      {/* Photo Viewer Modal */}
      <AnimatePresence>
        {selectedPhotoIdx !== null && photos[selectedPhotoIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setSelectedPhotoIdx(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-lg w-full"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={photos[selectedPhotoIdx].dataUrl}
                alt={photos[selectedPhotoIdx].label}
                className="w-full rounded-[2rem] shadow-2xl"
              />
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => deletePhoto(photos[selectedPhotoIdx!].id)}
                  className="w-10 h-10 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center hover:bg-red-500/30"
                >
                  <X size={20} />
                </button>
                <button
                  onClick={() => setSelectedPhotoIdx(null)}
                  className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="absolute bottom-6 left-6">
                <p className="text-white font-headline font-black text-xl">{photos[selectedPhotoIdx].label}</p>
                <p className="text-white/60 text-sm font-bold">
                  {new Date(photos[selectedPhotoIdx].date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>

              {/* Navigation: Before/After slider idea */}
              {photos.length > 1 && (
                <div className="flex items-center justify-center gap-4 mt-6">
                  <button
                    onClick={() => setSelectedPhotoIdx(Math.max(0, selectedPhotoIdx! - 1))}
                    className="px-4 py-2 rounded-xl bg-white/10 text-white font-black text-sm hover:bg-white/20"
                  >
                    ← Previous
                  </button>
                  <span className="text-white/40 text-sm font-bold">{selectedPhotoIdx! + 1} / {photos.length}</span>
                  <button
                    onClick={() => setSelectedPhotoIdx(Math.min(photos.length - 1, selectedPhotoIdx! + 1))}
                    className="px-4 py-2 rounded-xl bg-white/10 text-white font-black text-sm hover:bg-white/20"
                  >
                    Next →
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
