import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Calendar, TrendingUp, Flame, Zap, ChevronLeft, ChevronRight, Dumbbell, X } from 'lucide-react';
import { useWorkoutHistory } from '../hooks/useWorkoutHistory';
import type { WorkoutHistoryEntry } from '../types';

/* ─── Calendar Heatmap Component ─── */
function CalendarHeatmap({ data, year, month }: { data: Record<string, number>; year: number; month: number }) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startPad = firstDay.getDay(); // 0=Sun
  const totalDays = lastDay.getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const cells = [];

  // Pad start
  for (let i = 0; i < startPad; i++) {
    cells.push(<div key={`pad-${i}`} className="w-8 h-8" />);
  }

  for (let d = 1; d <= totalDays; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const count = data[dateStr] || 0;
    const cellDate = new Date(year, month, d);
    const isToday = cellDate.getTime() === today.getTime();
    const isFuture = cellDate > today;

    let intensity = 'bg-white/[0.03]';
    if (count > 0 && count <= 5) intensity = 'bg-primary/20';
    if (count > 5 && count <= 15) intensity = 'bg-primary/40';
    if (count > 15 && count <= 25) intensity = 'bg-primary/60';
    if (count > 25) intensity = 'bg-primary/80';

    cells.push(
      <motion.div
        key={dateStr}
        whileHover={{ scale: 1.3 }}
        title={count > 0 ? `${dateStr}: ${count} sets completed` : dateStr}
        className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black transition-all cursor-default ${
          isFuture ? 'opacity-20' : ''
        } ${isToday ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''} ${intensity} ${
          count > 0 ? 'text-white' : 'text-on-surface-variant/40'
        }`}
      >
        {d}
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-7 gap-2 text-center">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <span key={day} className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant/40">{day}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">{cells}</div>
    </div>
  );
}

/* ─── Workout Entry Card ─── */
function HistoryCard({ entry, onClick }: { entry: WorkoutHistoryEntry; onClick: () => void }) {
  const pct = entry.totalSets > 0 ? Math.round((entry.completedSets / entry.totalSets) * 100) : 0;
  const dateObj = new Date(entry.date);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`solid-card rounded-[2rem] p-6 cursor-pointer transition-all group ${
        pct === 100 ? 'border-primary/30 bg-primary/5' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
            pct === 100 ? 'kinetic-gradient text-white shadow-lg' : 'bg-white/5 text-on-surface-variant'
          }`}>
            <Dumbbell size={22} />
          </div>
          <div>
            <h3 className="font-headline font-black text-lg tracking-tight">{entry.workoutTitle}</h3>
            <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
              {dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className={`font-headline text-2xl font-black ${pct === 100 ? 'text-primary' : 'text-on-surface'}`}>{pct}%</p>
          <p className="text-[9px] font-black uppercase text-on-surface-variant/60">{entry.completedSets}/{entry.totalSets} SETS</p>
        </div>
      </div>

      <div className="flex items-center gap-4 text-[10px] font-bold text-on-surface-variant">
        <span className="flex items-center gap-1"><Flame size={12} className="text-secondary" /> {entry.totalVolume.toLocaleString()} kg vol</span>
        <span className="flex items-center gap-1"><Zap size={12} className="text-primary" /> {entry.primaryFocus}</span>
      </div>

      {/* Progress bar */}
      <div className="mt-4 h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          className="h-full kinetic-gradient rounded-full"
        />
      </div>
    </motion.div>
  );
}

/* ═════════════ MAIN VIEW ═════════════ */
export default function HistoryView() {
  const { history, personalRecords, heatmapData, currentStreak, weeklyVolume } = useWorkoutHistory();
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());
  const [selectedEntry, setSelectedEntry] = useState<WorkoutHistoryEntry | null>(null);

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const prevMonth = () => {
    if (calendarMonth === 0) { setCalendarMonth(11); setCalendarYear(y => y - 1); }
    else setCalendarMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (calendarMonth === 11) { setCalendarMonth(0); setCalendarYear(y => y + 1); }
    else setCalendarMonth(m => m + 1);
  };

  const totalWorkouts = history.filter(e => e.completedSets > 0).length;
  const topPRs = useMemo(() => [...personalRecords].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 6), [personalRecords]);

  return (
    <div className="space-y-10 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-[10px]">
            <Trophy size={14} /> Workout Journal
          </div>
          <h1 className="font-headline text-4xl font-black tracking-tighter text-on-surface">Training History</h1>
          <p className="text-on-surface-variant font-medium">Your complete workout log, PRs, and consistency data.</p>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Workouts', value: totalWorkouts, icon: <Dumbbell size={20} />, color: 'text-primary' },
          { label: 'Current Streak', value: `${currentStreak}d`, icon: <Flame size={20} />, color: 'text-secondary' },
          { label: 'Weekly Volume', value: `${(weeklyVolume / 1000).toFixed(1)}k`, icon: <TrendingUp size={20} />, color: 'text-tertiary' },
          { label: 'Personal Records', value: personalRecords.length, icon: <Trophy size={20} />, color: 'text-[#fbbf24]' },
        ].map(stat => (
          <div key={stat.label} className="solid-card rounded-[2rem] p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant/60">{stat.label}</span>
              <span className={stat.color}>{stat.icon}</span>
            </div>
            <p className="font-headline text-4xl font-black">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Main Grid: Calendar + PRs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Heatmap */}
        <div className="lg:col-span-2 solid-card-elevated rounded-[2.5rem] p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calendar size={20} className="text-primary" />
              <h3 className="font-headline font-black text-xl">Consistency Heatmap</h3>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={prevMonth} className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all">
                <ChevronLeft size={16} />
              </button>
              <span className="font-headline font-black text-sm px-3">{monthNames[calendarMonth]} {calendarYear}</span>
              <button onClick={nextMonth} className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <CalendarHeatmap data={heatmapData} year={calendarYear} month={calendarMonth} />

          {/* Legend */}
          <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-widest text-on-surface-variant/50">
            <span>Less</span>
            <div className="flex gap-1">
              {['bg-white/[0.03]', 'bg-primary/20', 'bg-primary/40', 'bg-primary/60', 'bg-primary/80'].map(c => (
                <div key={c} className={`w-4 h-4 rounded ${c}`} />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>

        {/* Personal Records */}
        <div className="solid-card rounded-[2.5rem] p-8 space-y-6">
          <div className="flex items-center gap-3">
            <Trophy size={20} className="text-[#fbbf24]" />
            <h3 className="font-headline font-black text-xl">Personal Records</h3>
          </div>

          {topPRs.length === 0 ? (
            <div className="text-center py-8">
              <Trophy size={48} className="text-white/10 mx-auto mb-4" />
              <p className="text-on-surface-variant text-sm font-medium">Complete your first workout to start tracking PRs!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {topPRs.map((pr, i) => (
                <motion.div
                  key={pr.exerciseName}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] transition-all group"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#fbbf24]/20 text-[#fbbf24] flex items-center justify-center text-xs font-black">
                    🏆
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-black truncate">{pr.exerciseName}</p>
                    <p className="text-[10px] text-on-surface-variant font-bold">{new Date(pr.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-headline font-black text-[#fbbf24]">{pr.weight} kg</p>
                    <p className="text-[9px] text-on-surface-variant font-bold">{pr.reps} reps</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Workout History List */}
      <div className="space-y-6">
        <h2 className="font-headline text-2xl font-black tracking-tighter text-on-surface flex items-center gap-3">
          <Flame className="text-secondary" /> Recent Sessions
        </h2>

        {history.length === 0 ? (
          <div className="solid-card rounded-[3rem] p-12 text-center space-y-4">
            <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mx-auto text-on-surface-variant/20">
              <Dumbbell size={48} />
            </div>
            <h3 className="font-headline font-black text-2xl">No Workouts Yet</h3>
            <p className="text-on-surface-variant max-w-xs mx-auto">Complete your first training session and it will appear here automatically.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {history.slice(0, 10).map(entry => (
              <HistoryCard key={entry.id} entry={entry} onClick={() => setSelectedEntry(entry)} />
            ))}
          </div>
        )}
      </div>

      {/* Workout Detail Modal */}
      <AnimatePresence>
        {selectedEntry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setSelectedEntry(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-lg solid-card-elevated rounded-[3rem] p-8 space-y-6 max-h-[80vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-headline font-black text-2xl">{selectedEntry.workoutTitle}</h3>
                  <p className="text-on-surface-variant text-sm font-medium">
                    {new Date(selectedEntry.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <button onClick={() => setSelectedEntry(null)} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10">
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/5 rounded-2xl p-4 text-center">
                  <p className="text-[9px] font-black uppercase text-on-surface-variant/60">Sets</p>
                  <p className="font-headline text-2xl font-black text-primary">{selectedEntry.completedSets}/{selectedEntry.totalSets}</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 text-center">
                  <p className="text-[9px] font-black uppercase text-on-surface-variant/60">Volume</p>
                  <p className="font-headline text-2xl font-black text-secondary">{selectedEntry.totalVolume.toLocaleString()}</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 text-center">
                  <p className="text-[9px] font-black uppercase text-on-surface-variant/60">Duration</p>
                  <p className="font-headline text-2xl font-black text-tertiary">{selectedEntry.duration}</p>
                </div>
              </div>

              {selectedEntry.completedSetLogs.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Set Breakdown</h4>
                  {selectedEntry.completedSetLogs.map((log, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03]">
                      <div>
                        <p className="text-sm font-black">{log.exerciseName}</p>
                        <p className="text-[10px] text-on-surface-variant">Set {log.setIndex + 1}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-primary">{log.weight} kg × {log.reps}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
