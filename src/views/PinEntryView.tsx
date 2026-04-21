import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Lock, Delete, AlertCircle, ShieldCheck } from 'lucide-react';
import { useSecurity } from '../contexts/PinContext';

export default function PinEntryView() {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { verifyPin, grantAccess } = useSecurity();

  const handleNumberClick = (num: string) => {
    if (pin.length < 4) {
      setPin(prev => prev + num);
      setError(false);
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
    setError(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isSuccess) return;
      
      if (e.key >= '0' && e.key <= '9') {
        setPin(prev => {
          if (prev.length < 4) {
            setError(false);
            return prev + e.key;
          }
          return prev;
        });
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        setPin(prev => {
          setError(false);
          return prev.slice(0, -1);
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSuccess]);

  useEffect(() => {
    if (pin.length === 4) {
      const success = verifyPin(pin);
      if (success) {
        setIsSuccess(true);
        // Delay unlocking so the user can see the "ACCESS GRANTED" animation
        const timer = setTimeout(() => {
          grantAccess();
        }, 1200);
        return () => clearTimeout(timer);
      } else {
        setError(true);
        // Shake animation reset
        const timer = setTimeout(() => {
          setPin('');
          setError(false);
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [pin, verifyPin, grantAccess]);

  const containerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.8, 
        ease: [0.23, 1, 0.32, 1] as any,
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="fixed inset-0 z-[1000] bg-background flex flex-col items-center justify-center p-6 md:p-10 select-none overflow-y-auto"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] max-w-2xl aspect-square rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] max-w-2xl aspect-square rounded-full bg-secondary/10 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-sm md:max-w-4xl flex flex-col md:flex-row items-center md:items-stretch md:glass-premium md:rounded-[3rem] md:p-12 md:gap-16 lg:gap-24 my-auto min-h-min py-8">
        {/* Header / Branding */}
        <motion.div variants={itemVariants} className="text-center md:text-left flex-1 space-y-4 md:space-y-8 mb-10 md:mb-0 md:flex md:flex-col md:justify-center">
          <motion.div 
            animate={error ? { x: [-10, 10, -10, 10, 0] } : isSuccess ? { scale: [1, 1.2, 1] } : {}}
            className={`w-20 h-20 md:w-24 md:h-24 rounded-3xl mx-auto md:mx-0 flex items-center justify-center transition-colors duration-500 ${
              error ? 'bg-error/10 text-error' : isSuccess ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'
            }`}
          >
            {isSuccess ? <ShieldCheck size={40} className="md:w-12 md:h-12" /> : <Lock size={40} className="md:w-12 md:h-12" />}
          </motion.div>
          <div className="space-y-2 md:space-y-4">
            <h1 className="font-headline text-3xl md:text-5xl font-black tracking-tighter text-on-surface">
              {isSuccess ? 'ACCESS GRANTED' : 'SECURE ENTRY'}
            </h1>
            <p className="text-on-surface-variant text-sm md:text-base font-bold uppercase tracking-widest opacity-60">
              {error ? 'Invalid PIN code' : isSuccess ? 'Decrypting Protocol...' : 'Protocol Authorization Required'}
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-on-surface-variant/40 pt-4">
             <AlertCircle size={16} />
             <p className="text-xs font-black uppercase tracking-widest">Defined in .env as VITE_APP_PIN</p>
          </div>
        </motion.div>

        {/* Right side: Keypad */}
        <div className="flex-1 w-full max-w-sm mx-auto flex flex-col items-center justify-center gap-8 md:gap-12 md:bg-surface-container-low/20 md:p-8 md:rounded-3xl md:border md:border-white/5">
          {/* PIN Indicators */}
          <motion.div variants={itemVariants} className="flex gap-4 md:gap-6">
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={error ? { scale: [1, 1.2, 1], backgroundColor: 'rgba(255, 69, 58, 0.2)' } : {}}
                className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 transition-all duration-300 ${
                  pin.length > i 
                    ? 'bg-primary border-primary shadow-[0_0_15px_var(--color-primary)]' 
                    : 'bg-transparent border-white/10'
                }`}
              />
            ))}
          </motion.div>

          {/* Keypad Layout */}
          <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 md:gap-5 w-full">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
              <KeypadButton key={num} label={num} onClick={() => handleNumberClick(num)} />
            ))}
            <div /> {/* Empty space */}
            <KeypadButton label="0" onClick={() => handleNumberClick('0')} />
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleDelete}
              className="w-full aspect-square rounded-3xl bg-white/5 flex items-center justify-center text-on-surface-variant hover:bg-white/10 transition-colors shadow-sm"
            >
              <Delete size={28} />
            </motion.button>
          </motion.div>
          
          {/* Mobile Footer Hint */}
          <motion.div variants={itemVariants} className="md:hidden flex items-center gap-2 text-on-surface-variant/40 mt-4">
             <AlertCircle size={14} />
             <p className="text-[10px] font-black uppercase tracking-widest">Defined in .env</p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function KeypadButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
      whileTap={{ scale: 0.92, backgroundColor: 'rgba(255, 255, 255, 0.12)' }}
      onClick={onClick}
      className="w-full aspect-square rounded-3xl bg-white/5 flex flex-col items-center justify-center transition-colors group"
    >
      <span className="font-headline text-3xl font-black text-on-surface group-hover:text-primary transition-colors">{label}</span>
      <span className="text-[8px] font-black text-on-surface-variant/40 tracking-widest mt-1">
        {label === '0' ? 'ZERO' : ['','','ABC','DEF','GHI','JKL','MNO','PQRS','TUV','WXYZ'][parseInt(label)]}
      </span>
    </motion.button>
  );
}
