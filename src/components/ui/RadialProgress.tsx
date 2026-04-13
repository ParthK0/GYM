import { motion } from 'framer-motion';

interface RadialProgressProps {
  progress: number; // 0 to 100
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
  sublabel?: string;
  icon?: React.ReactNode;
}

export default function RadialProgress({
  progress,
  size = 120,
  strokeWidth = 10,
  color = '#b76dff',
  label,
  sublabel,
  icon
}: RadialProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-outline"
        />
        {/* Progress Bar */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
          strokeLinecap="round"
        />
      </svg>
      
      {/* Center Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {icon && <div className="mb-0.5 opacity-60 scale-90">{icon}</div>}
        {label && <span className="font-headline font-black text-2xl tracking-tighter text-on-surface leading-none">{label}</span>}
        {sublabel && <span className="text-[9px] font-black uppercase tracking-[0.2em] text-on-surface-variant mt-1.5 opacity-80">{sublabel}</span>}
      </div>
    </div>
  );
}
