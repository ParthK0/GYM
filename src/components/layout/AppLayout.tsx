import { useState, createContext, useContext, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { ViewId } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Dumbbell, UtensilsCrossed, TrendingUp, BookOpen } from 'lucide-react';

interface NavigationContextType {
  activeView: ViewId;
  setActiveView: (view: ViewId) => void;
  isFocusMode: boolean;
  setIsFocusMode: (mode: boolean) => void;
}

const NavigationContext = createContext<NavigationContextType>({
  activeView: 'home',
  setActiveView: () => {},
  isFocusMode: false,
  setIsFocusMode: () => {},
});

export const useNavigation = () => useContext(NavigationContext);

const navItems: { id: ViewId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'training', label: 'Training', icon: Dumbbell },
  { id: 'fuel', label: 'Fuel', icon: UtensilsCrossed },
  { id: 'analytics', label: 'Progress', icon: TrendingUp },
  { id: 'library', label: 'Library', icon: BookOpen },
];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/* ─────────── Bottom Nav (Mobile) ─────────── */
function BottomNav({ activeView, setActiveView }: { activeView: ViewId; setActiveView: (v: ViewId) => void }) {
  return (
    <nav className="md:hidden fixed bottom-6 left-0 right-0 z-50 flex justify-center">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 260, damping: 22 }}
        className="glass-premium w-[92%] max-w-md rounded-full shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] flex justify-around items-center px-2 py-2"
      >
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveView(item.id)}
              className={`relative flex items-center justify-center p-3 rounded-full transition-all duration-300 ${
                isActive
                  ? 'bg-primary/20 text-primary shadow-[0_0_20px_rgba(183,109,255,0.3)] scale-110'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </motion.div>
    </nav>
  );
}

/* ─────────── Sidebar (Desktop) ─────────── */
function Sidebar({ activeView, setActiveView }: { activeView: ViewId; setActiveView: (v: ViewId) => void }) {
  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 bg-surface-container-low/40 backdrop-blur-2xl border-r border-white/5 flex-col z-50">
      {/* Logo */}
      <div className="px-6 py-10">
        <h1 className="font-headline text-2xl font-black tracking-tighter bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent italic">
          ELEVATE OS
        </h1>
        <p className="text-[10px] text-on-surface-variant mt-1 tracking-[0.2em] uppercase font-black opacity-60">Fitness Protocol</p>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200 ${
                isActive
                  ? 'bg-primary/15 text-primary neon-glow-primary border border-primary/10'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-white/5'
              }`}
            >
              <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`font-headline text-sm tracking-tight ${isActive ? 'font-black' : 'font-bold'}`}>{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="sidebar-indicator"
                  className="ml-auto w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_rgba(183,109,255,1)]"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 mx-4 mb-6 rounded-3xl glass-premium border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl kinetic-gradient flex items-center justify-center text-sm font-black text-on-primary-fixed shadow-lg">
            P
          </div>
          <div>
            <p className="text-sm font-black text-on-surface leading-none">Parth</p>
            <p className="text-[10px] font-bold text-on-surface-variant mt-1 uppercase tracking-wider">Protocol W1</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ─────────── Top App Bar (Mobile) ─────────── */
function TopAppBar() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 22 }}
      className="md:hidden fixed top-0 w-full z-50 bg-background/50 backdrop-blur-xl border-b border-white/5 flex justify-between items-center px-6 py-4"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/20 bg-gradient-to-br from-primary-container to-secondary flex items-center justify-center">
          <span className="text-sm font-black text-on-primary">P</span>
        </div>
        <div>
          <h1 className="font-headline text-lg font-bold tracking-tight text-on-surface">
            {getGreeting()}, Parth
          </h1>
          <p className="text-xs text-on-surface-variant">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
        </div>
      </div>
      <motion.button
        whileTap={{ scale: 0.9 }}
        className="text-primary hover:text-primary-fixed-dim transition-colors"
      >
        <span className="material-symbols-outlined text-2xl">notifications</span>
      </motion.button>
    </motion.header>
  );
}

/* ─────────── Page Transition Wrapper ─────────── */
const pageVariants = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

/* ─────────── Main Layout ─────────── */
interface AppLayoutProps {
  children: (activeView: ViewId) => ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const [activeView, setActiveView] = useState<ViewId>(() => {
    return (localStorage.getItem('elevate-active-view') as ViewId) || 'home';
  });
  const [isFocusMode, setIsFocusMode] = useState(false);

  useEffect(() => {
    localStorage.setItem('elevate-active-view', activeView);
  }, [activeView]);

  return (
    <NavigationContext.Provider value={{ activeView, setActiveView, isFocusMode, setIsFocusMode }}>
      <div className={`min-h-screen bg-background text-on-background font-body transition-all duration-500 ${isFocusMode ? 'bg-black' : ''}`}>
        {/* Mobile Top Bar */}
        {!isFocusMode && <TopAppBar />}

        {/* Desktop Sidebar */}
        {!isFocusMode && <Sidebar activeView={activeView} setActiveView={setActiveView} />}

        {/* Main Content Area */}
        <main className={`transition-all duration-500 ${isFocusMode ? 'pt-0 pl-0 pb-0' : 'pt-20 md:pt-0 md:pl-64 pb-32 md:pb-8'}`}>
          <div className={`${isFocusMode ? 'max-w-none' : 'max-w-7xl mx-auto px-4 md:px-8 md:py-8'}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                {children(activeView)}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Mobile Bottom Nav */}
        {!isFocusMode && <BottomNav activeView={activeView} setActiveView={setActiveView} />}
      </div>
    </NavigationContext.Provider>
  );
}
