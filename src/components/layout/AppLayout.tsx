import { useState, createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import type { ViewId } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Dumbbell, UtensilsCrossed, TrendingUp, BookOpen, History, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useSecurity } from '../../contexts/PinContext';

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
  { id: 'history', label: 'History', icon: History },
  { id: 'library', label: 'Library', icon: BookOpen },
];

/* ─────────── Bottom Nav (Mobile) ─────────── */
function BottomNav({ activeView, setActiveView }: { activeView: ViewId; setActiveView: (v: ViewId) => void }) {
  return (
    <nav className="md:hidden fixed bottom-6 left-0 right-0 z-50 flex justify-center">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 260, damping: 22 }}
        className="solid-card-elevated w-[94%] max-w-md rounded-full flex justify-around items-center px-2 py-2.5"
      >
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveView(item.id)}
              className={`relative flex flex-col items-center justify-center px-3 py-2 rounded-full transition-all duration-300 ${
                isActive
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-1.5 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_var(--color-primary)]"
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
  const { theme, toggleTheme } = useTheme();
  const { lock } = useSecurity();

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-72 bg-surface/80 backdrop-blur-3xl border-r border-outline flex-col z-50">
      {/* Logo */}
      <div className="px-8 py-12">
        <h1 className="font-headline text-3xl font-black tracking-tighter text-on-surface italic flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg kinetic-gradient flex items-center justify-center text-on-primary text-base not-italic">E</div>
          ELEVATE
        </h1>
        <p className="text-[10px] text-on-surface-variant mt-2 tracking-[0.3em] uppercase font-black opacity-40">Solid Kinetic Protocol</p>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-4 space-y-1.5">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-200 ${
                isActive
                  ? 'bg-white/[0.03] text-primary border border-white/[0.05] shadow-lg shadow-black/20'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-white/[0.02]'
              }`}
            >
              <Icon size={18} strokeWidth={isActive ? 2.5 : 2} className={isActive ? 'text-primary' : ''} />
              <span className={`font-headline text-sm tracking-tight ${isActive ? 'font-black' : 'font-bold'}`}>{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="sidebar-indicator"
                  className="ml-auto w-1 h-4 bg-primary rounded-full shadow-[0_0_10px_var(--color-primary)]"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      <div className="px-4 mb-2">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-on-surface-variant hover:text-on-surface hover:bg-white/[0.02] transition-all"
        >
          <motion.div
            animate={{ rotate: theme === 'dark' ? 0 : 180 }}
            transition={{ duration: 0.3 }}
          >
            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} className="text-[#fbbf24]" />}
          </motion.div>
          <span className="font-headline text-sm font-bold tracking-tight">
            {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
          </span>
        </motion.button>
      </div>

      {/* User Section */}
      <div className="p-4 m-4 rounded-3xl solid-card border-white/[0.03]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl kinetic-gradient flex items-center justify-center text-sm font-black text-on-primary shadow-xl shadow-black/40">
              P
            </div>
            <div>
              <p className="text-sm font-black text-on-surface leading-none">Personal Account</p>
              <p className="text-[10px] font-bold text-on-surface-variant mt-1 uppercase tracking-wider opacity-60">Master Sync Active</p>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={lock}
            className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center transition-all hover:bg-error/20 hover:text-error"
          >
            <History size={16} />
          </motion.button>
        </div>
      </div>
    </aside>
  );
}

/* ─────────── Top App Bar (Mobile) ─────────── */
function TopAppBar() {
  const { theme, toggleTheme } = useTheme();
  const { lock } = useSecurity();

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 22 }}
      className="md:hidden fixed top-0 w-full z-50 bg-background/50 backdrop-blur-xl border-b border-outline flex justify-between items-center px-6 py-4"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/20 bg-gradient-to-br from-primary-container to-secondary flex items-center justify-center">
          <span className="text-sm font-black text-on-primary">P</span>
        </div>
        <div>
          <h1 className="font-headline text-lg font-bold tracking-tight text-on-surface">
            Secure Session
          </h1>
          <p className="text-[10px] uppercase font-black tracking-widest text-on-surface-variant opacity-60">
            {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={lock}
          className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-on-surface-variant"
        >
          <History size={16} />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center"
        >
          {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} className="text-[#fbbf24]" />}
        </motion.button>
      </div>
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

import { usePersistence } from '../../hooks/usePersistence';

export default function AppLayout({ children }: AppLayoutProps) {
  const [activeView, setActiveView] = usePersistence<ViewId>('elevate-active-view', 'home');
  const [isFocusMode, setIsFocusMode] = useState(false);

  return (
    <NavigationContext.Provider value={{ activeView, setActiveView, isFocusMode, setIsFocusMode }}>
      <div className={`min-h-screen bg-background text-on-background font-body transition-all duration-500 ${isFocusMode ? 'bg-black' : ''}`}>
        {/* Mobile Top Bar */}
        {!isFocusMode && <TopAppBar />}

        {/* Desktop Sidebar */}
        {!isFocusMode && <Sidebar activeView={activeView} setActiveView={setActiveView} />}

        {/* Main Content Area */}
        <main className={`transition-all duration-500 ${isFocusMode ? 'pt-0 pl-0 pb-0' : 'pt-20 md:pt-0 md:pl-72 pb-32 md:pb-8'}`}>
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
