import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Play, ChevronRight, Dumbbell, BookOpen, Target, Sparkles, Video, Zap } from 'lucide-react';
import { weeklyPlan } from '../data/planData';
import { cardioLibrary } from '../data/cardioLibrary';
import type { WorkoutExercise } from '../types';

// Extract all unique exercises from the weekly plan to populate the library
const allExercises: WorkoutExercise[] = (() => {
  const exercises: WorkoutExercise[] = [];
  const exerciseNames = new Set<string>();
  
  weeklyPlan.forEach(day => {
    day.exercises.forEach(ex => {
      if (!exerciseNames.has(ex.name)) {
        exercises.push(ex);
        exerciseNames.add(ex.name);
      }
    });
  });
  
  // Add cardio library exercises
  cardioLibrary.forEach(ex => {
    if (!exerciseNames.has(ex.name)) {
      exercises.push(ex);
      exerciseNames.add(ex.name);
    }
  });

  return exercises;
})();

const categories = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Cardio'];

export default function LibraryView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedExercise, setSelectedExercise] = useState<WorkoutExercise | null>(null);

  const filteredExercises = useMemo(() => {
    return allExercises.filter(ex => {
      const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            ex.targetMuscle.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || 
                              ex.targetMuscle.toLowerCase().includes(selectedCategory.toLowerCase());
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Helper to convert standard video links to embeddable ones
  const getEmbedUrl = (url: string) => {
    if (!url) return null;
    if (url.includes('youtube.com/watch?v=')) {
      return url.replace('watch?v=', 'embed/');
    }
    if (url.includes('youtu.be/')) {
      const id = url.split('/').pop();
      return `https://www.youtube.com/embed/${id}`;
    }
    if (url.includes('instagram.com/p/')) {
      const id = url.split('/p/')[1].split('/')[0];
      return `https://www.instagram.com/p/${id}/embed`;
    }
    return url;
  };

  const embedUrl = selectedExercise ? getEmbedUrl(selectedExercise.youtubeUrl || '') : null;

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-[10px]">
             <BookOpen size={14} /> Knowledge Base
          </div>
          <h1 className="font-headline text-4xl font-black tracking-tighter text-on-surface">Exercise Library</h1>
          <p className="text-on-surface-variant font-medium">Curated collection of {allExercises.length} biometric-optimized movements.</p>
        </div>
      </div>

      {/* Search and Filters Bento Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-2 relative group flex items-center">
          <Search className="absolute left-6 text-on-surface-variant group-focus-within:text-primary transition-colors" size={24} />
          <input
            type="text"
            placeholder="Search movement protocol..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-[2rem] pl-16 pr-6 py-5 text-on-surface font-headline font-black focus:outline-none focus:border-primary/40 focus:bg-white/[0.08] transition-all shadow-2xl placeholder:opacity-40"
          />
        </div>

        <div className="lg:col-span-2 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide no-scrollbar p-1 glass rounded-[2rem]">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                selectedCategory === cat 
                  ? 'bg-primary/20 text-primary shadow-lg border border-primary/20' 
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-white/5'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Cardio Overview Section */}
      {selectedCategory === 'Cardio' && !searchQuery && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="solid-card p-6 rounded-[2rem] border-primary/20 bg-primary/5">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">🔥</span>
              <h3 className="font-headline font-black text-lg text-primary">High Intensity</h3>
            </div>
            <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
              Burns most calories. Spikes heart rate fast and utilizes the afterburn effect (EPOC).
            </p>
          </div>
          <div className="solid-card p-6 rounded-[2rem] border-tertiary/20 bg-tertiary/5">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">🚶</span>
              <h3 className="font-headline font-black text-lg text-tertiary">Moderate Intensity</h3>
            </div>
            <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
              Sustainable and great for staying in the fat-burn zone for longer durations.
            </p>
          </div>
          <div className="solid-card p-6 rounded-[2rem] border-secondary/20 bg-secondary/5">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">🏠</span>
              <h3 className="font-headline font-black text-lg text-secondary">Home-Friendly</h3>
            </div>
            <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
              No equipment needed. Perfect for staying active without a gym or special gear.
            </p>
          </div>
        </motion.div>
      )}

      {/* Exercise Grid or Cardio List */}
      <div className="space-y-4">
        {selectedCategory === 'Cardio' ? (
          <div className="space-y-12">
            {[
              { title: 'High Intensity', icon: '🔥', color: 'text-primary', items: cardioLibrary.filter(ex => ex.targetMuscle.includes('High')) },
              { title: 'Moderate Intensity', icon: '🚶', color: 'text-tertiary', items: cardioLibrary.filter(ex => ex.targetMuscle.includes('Moderate')) },
              { title: 'Home-Friendly', icon: '🏠', color: 'text-secondary', items: cardioLibrary.filter(ex => ex.targetMuscle.includes('Home')) }
            ].map(section => (
              <div key={section.title} className="space-y-6">
                <div className="flex items-center gap-3 px-4">
                  <span className="text-2xl">{section.icon}</span>
                  <h2 className={`font-headline text-2xl font-black ${section.color} tracking-tighter`}>
                    {section.title}
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section.items.map((ex) => (
                    <motion.div
                      key={ex.id}
                      whileHover={{ x: 10 }}
                      onClick={() => setSelectedExercise(ex)}
                      className="glass rounded-3xl p-6 cursor-pointer hover:bg-white/[0.05] transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-5">
                        <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${section.color}`}>
                           <Zap size={20} />
                        </div>
                        <div>
                          <h3 className="font-headline font-black text-lg text-on-surface">{ex.name}</h3>
                          <p className="text-xs text-on-surface-variant font-medium">{ex.proTip}</p>
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-all" />
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredExercises.map((ex, i) => (
                <motion.div
                  layout
                  key={ex.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: Math.min(i * 0.05, 0.4) }}
                  whileHover={{ y: -6 }}
                  onClick={() => setSelectedExercise(ex)}
                  className="glass rounded-[2rem] p-6 cursor-pointer hover:bg-white/[0.05] transition-all group relative overflow-hidden flex flex-col justify-between aspect-square"
                >
                   {/* Background Thumbnail */}
                  <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
                     {ex.aiImageUrl ? <img src={ex.aiImageUrl} className="w-full h-full object-cover" alt="" /> : ex.imageUrl && <img src={ex.imageUrl} className="w-full h-full object-cover" alt="" />}
                  </div>
    
                  <div className="relative z-10 flex justify-between items-start">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-on-surface-variant group-hover:scale-110 group-hover:text-primary transition-all shadow-inner overflow-hidden border border-white/5">
                       {ex.aiImageUrl ? (
                         <img src={ex.aiImageUrl} className="w-full h-full object-cover opacity-100" alt="" />
                       ) : ex.imageUrl ? (
                         <img src={ex.imageUrl} className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all" alt="" />
                       ) : (
                        <Dumbbell size={28} />
                       )}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                       <span className="text-[8px] font-black uppercase tracking-[0.2em] text-primary/60 bg-primary/10 px-2 py-1 rounded">
                        {ex.targetSets} SETS
                      </span>
                      <span className="text-[8px] font-black uppercase tracking-[0.2em] text-tertiary/60 bg-tertiary/10 px-2 py-1 rounded">
                        {ex.targetRepsString}
                      </span>
                    </div>
                  </div>
    
                  <div className="relative z-10 space-y-1">
                    <h3 className="font-headline font-black text-xl tracking-tighter leading-tight">{ex.name}</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant group-hover:text-primary transition-colors">{ex.targetMuscle}</p>
                  </div>
    
                  <div className="relative z-10 pt-4 flex items-center justify-between text-[10px] font-black text-primary opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 uppercase tracking-widest">
                    <span>View Protocol</span>
                    <ChevronRight size={14} strokeWidth={3} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Empty State */}
      {filteredExercises.length === 0 && (
        <div className="p-20 flex flex-col items-center text-center space-y-4">
           <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center text-on-surface-variant opacity-20">
              <Search size={48} />
           </div>
           <div>
              <h3 className="font-headline font-black text-2xl">No Protocol Found</h3>
              <p className="text-on-surface-variant max-w-xs mx-auto">Try searching for a different muscle group or exercise name.</p>
           </div>
        </div>
      )}

      {/* Exercise Detail Panel */}
      <AnimatePresence>
        {selectedExercise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-12 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedExercise(null)}
          >
            <motion.div
              initial={{ y: '100%', scale: 0.9 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: '100%', scale: 0.9 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="w-full max-w-5xl bg-surface-container-low border-t md:border border-white/10 rounded-t-[3rem] md:rounded-[4rem] overflow-hidden max-h-[90vh] flex flex-col lg:flex-row shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)]"
              onClick={e => e.stopPropagation()}
            >
              {/* Visual Domain */}
              <div className="relative w-full lg:w-1/2 aspect-video lg:aspect-auto flex items-center justify-center overflow-hidden bg-black group-modal shadow-2xl">
                {embedUrl ? (
                  <iframe
                    src={embedUrl}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : selectedExercise.aiImageUrl || selectedExercise.imageUrl ? (
                  <img 
                    src={selectedExercise.aiImageUrl || selectedExercise.imageUrl} 
                    alt="" 
                    className="w-full h-full object-cover" 
                  />
                ) : (
                  <Dumbbell size={120} className="text-primary/10" />
                )}
                
                <div className="absolute top-8 left-8 flex items-center gap-3 pointer-events-none">
                   <div className="bg-primary p-3 rounded-2xl shadow-xl">
                      {embedUrl ? <Video size={24} className="text-white" /> : <Sparkles size={24} className="text-white" />}
                   </div>
                   <div className="text-white drop-shadow-lg">
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">
                        {embedUrl ? 'FORM VIDEO' : 'MOVEMENT PROTOCOL'}
                      </p>
                      <h4 className="font-headline text-2xl font-black">{selectedExercise.name}</h4>
                   </div>
                </div>
              </div>

              {/* Data Domain */}
              <div className="flex-1 p-8 lg:p-12 space-y-8 overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/5 rounded-3xl p-6 flex flex-col gap-1">
                    <span className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Volume</span>
                    <span className="font-headline text-4xl font-black text-primary">{selectedExercise.targetSets} <span className="text-sm">SETS</span></span>
                  </div>
                  <div className="bg-white/5 border border-white/5 rounded-3xl p-6 flex flex-col gap-1">
                    <span className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Intensity</span>
                    <span className="font-headline text-4xl font-black text-tertiary">{selectedExercise.targetRepsString.split(' ')[0]} <span className="text-sm">REPS</span></span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Target size={20} className="text-primary" />
                      <h4 className="font-headline font-black text-xl uppercase tracking-tighter">Execution Roadmap</h4>
                    </div>
                  </div>

                  {selectedExercise.detailedSteps ? (
                    <div className="space-y-4">
                      {selectedExercise.detailedSteps.map((step, idx) => (
                        <div key={idx} className="flex gap-4 group/step">
                          <div className="flex flex-col items-center">
                            <div className="w-6 h-6 rounded-full bg-primary/20 text-primary text-[10px] font-black flex items-center justify-center border border-primary/20">
                              {idx + 1}
                            </div>
                            {idx < selectedExercise.detailedSteps!.length - 1 && (
                              <div className="w-px flex-1 bg-white/5 my-1" />
                            )}
                          </div>
                          <p className="text-sm text-on-surface-variant font-medium pb-2 group-last/step:pb-0">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-on-surface-variant leading-relaxed font-medium">
                      {selectedExercise.instructions}
                    </p>
                  )}
                </div>

                <div className="glass bg-secondary/10 border-secondary/20 rounded-3xl p-6 relative overflow-hidden group/tip">
                  <div className="flex items-center gap-3 mb-4 relative z-10">
                    <Zap size={20} className="text-secondary" fill="currentColor" />
                    <h4 className="font-black uppercase tracking-[0.2em] text-xs text-secondary">Expert Technique Hint</h4>
                  </div>
                  <p className="text-on-surface text-lg font-black italic relative z-10 leading-tight">
                    "{selectedExercise.proTip}"
                  </p>
                  <div className="absolute -right-8 -bottom-8 opacity-5 group-hover/tip:opacity-10 transition-opacity">
                     <Play size={100} />
                  </div>
                </div>
                
                <button 
                  onClick={() => setSelectedExercise(null)}
                  className="w-full py-5 rounded-2xl bg-on-surface text-surface font-headline font-black text-sm uppercase tracking-widest hover:brightness-90 transition-all flex items-center justify-center gap-2"
                >
                   ACKNOWLEDGE PROTOCOL <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}



