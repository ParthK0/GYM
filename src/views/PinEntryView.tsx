import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Lock, Delete, AlertCircle, ShieldCheck } from 'lucide-react';
import { useSecurity } from '../contexts/PinContext';

export default function PinEntryView() {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { unlock } = useSecurity();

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
    if (pin.length === 4) {
      const success = unlock(pin);
      if (success) {
        setIsSuccess(true);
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
  }, [pin, unlock]);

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
      className="fixed inset-0 z-[1000] bg-background flex flex-col items-center justify-center p-6 select-none"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/5 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center gap-12">
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center space-y-4">
          <motion.div 
            animate={error ? { x: [-10, 10, -10, 10, 0] } : isSuccess ? { scale: [1, 1.2, 1] } : {}}
            className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center transition-colors duration-500 ${
              error ? 'bg-error/10 text-error' : isSuccess ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'
            }`}
          >
            {isSuccess ? <ShieldCheck size={40} /> : <Lock size={32} />}
          </motion.div>
          <div className="space-y-1">
            <h1 className="font-headline text-3xl font-black tracking-tighter text-on-surface">
              {isSuccess ? 'ACCESS GRANTED' : 'SECURE ENTRY'}
            </h1>
            <p className="text-on-surface-variant text-sm font-bold uppercase tracking-widest opacity-60">
              {error ? 'Invalid PIN code' : isSuccess ? 'Decrypting Protocol...' : 'Protocol Authorization Required'}
            </p>
          </div>
        </motion.div>

        {/* PIN Indicators */}
        <motion.div variants={itemVariants} className="flex gap-4">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              animate={error ? { scale: [1, 1.2, 1], backgroundColor: 'rgba(255, 69, 58, 0.2)' } : {}}
              className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                pin.length > i 
                  ? 'bg-primary border-primary shadow-[0_0_15px_var(--color-primary)]' 
                  : 'bg-transparent border-white/10'
              }`}
            />
          ))}
        </motion.div>

        {/* Keypad */}
        <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 w-full">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <KeypadButton key={num} label={num} onClick={() => handleNumberClick(num)} />
          ))}
          <div /> {/* Empty space */}
          <KeypadButton label="0" onClick={() => handleNumberClick('0')} />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleDelete}
            className="w-full aspect-square rounded-3xl bg-white/5 flex items-center justify-center text-on-surface-variant hover:bg-white/10 transition-colors"
          >
            <Delete size={24} />
          </motion.button>
        </motion.div>

        {/* Footer Hint */}
        <motion.div variants={itemVariants} className="flex items-center gap-2 text-on-surface-variant/40">
           <AlertCircle size={14} />
           <p className="text-[10px] font-black uppercase tracking-widest">Defined in .env as VITE_APP_PIN</p>
        </motion.div>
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
