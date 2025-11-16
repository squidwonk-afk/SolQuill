import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface GlitchButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'accent';
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
}

export function GlitchButton({ 
  children, 
  onClick, 
  variant = 'primary',
  fullWidth = false,
  disabled = false,
  className = ''
}: GlitchButtonProps) {
  const variants = {
    primary: 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white shadow-[0_0_20px_rgba(0,255,255,0.5)]',
    secondary: 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]',
    accent: 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-white shadow-[0_0_20px_rgba(0,255,136,0.5)]',
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative overflow-hidden px-6 py-3 rounded-lg
        transition-all duration-300
        flex items-center justify-center gap-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
    >
      {/* Glitch effect overlay */}
      <motion.div
        className="absolute inset-0 bg-white/10"
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 3,
        }}
      />
      
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>

      {/* Border glow */}
      <div className="absolute inset-0 rounded-lg border-2 border-white/20" />
    </motion.button>
  );
}
