import { motion } from 'motion/react';

interface SolQuillLogoProps {
  size?: number;
  animated?: boolean;
}

export function SolQuillLogo({ size = 50, animated = true }: SolQuillLogoProps) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Glowing background */}
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/30 to-purple-500/30 blur-xl"
        animate={animated ? {
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        } : {}}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Main logo SVG */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        {/* Quill feather */}
        <motion.path
          d="M50 10 C45 20, 40 40, 38 60 L42 60 C44 40, 47 25, 50 15 C53 25, 56 40, 58 60 L62 60 C60 40, 55 20, 50 10 Z"
          fill="url(#quillGradient)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={animated ? { 
            pathLength: 1, 
            opacity: 1,
            filter: [
              'drop-shadow(0 0 2px rgba(0, 255, 255, 0.8))',
              'drop-shadow(0 0 8px rgba(0, 255, 255, 0.8))',
              'drop-shadow(0 0 2px rgba(0, 255, 255, 0.8))',
            ]
          } : { pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, repeat: animated ? Infinity : 0 }}
        />

        {/* Quill tip */}
        <motion.path
          d="M50 60 L48 75 L50 90 L52 75 Z"
          fill="url(#tipGradient)"
          animate={animated ? {
            filter: [
              'drop-shadow(0 0 4px rgba(255, 0, 255, 1))',
              'drop-shadow(0 0 8px rgba(255, 0, 255, 1))',
              'drop-shadow(0 0 4px rgba(255, 0, 255, 1))',
            ]
          } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        {/* Blockchain code symbols */}
        <motion.g
          animate={animated ? {
            rotate: 360,
          } : {}}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '50% 50%' }}
        >
          {/* Binary digits */}
          <motion.text
            x="25"
            y="30"
            fill="url(#codeGradient)"
            className="text-[8px]"
            animate={animated ? { opacity: [0.5, 1, 0.5] } : {}}
            transition={{ duration: 2, repeat: Infinity, delay: 0 }}
          >
            01
          </motion.text>
          <motion.text
            x="70"
            y="35"
            fill="url(#codeGradient)"
            className="text-[8px]"
            animate={animated ? { opacity: [0.5, 1, 0.5] } : {}}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          >
            10
          </motion.text>
          <motion.text
            x="30"
            y="70"
            fill="url(#codeGradient)"
            className="text-[8px]"
            animate={animated ? { opacity: [0.5, 1, 0.5] } : {}}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            {'</>'}
          </motion.text>
          <motion.text
            x="65"
            y="65"
            fill="url(#codeGradient)"
            className="text-[8px]"
            animate={animated ? { opacity: [0.5, 1, 0.5] } : {}}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
          >
            #
          </motion.text>
        </motion.g>

        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.circle
            key={i}
            cx={50 + Math.cos(i * Math.PI / 3) * 30}
            cy={50 + Math.sin(i * Math.PI / 3) * 30}
            r="1.5"
            fill={i % 2 === 0 ? '#00ffff' : '#ff00ff'}
            animate={animated ? {
              y: [0, -5, 0],
              opacity: [0.3, 1, 0.3],
            } : {}}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Gradients */}
        <defs>
          <linearGradient id="quillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00ffff" />
            <stop offset="100%" stopColor="#0099ff" />
          </linearGradient>
          <linearGradient id="tipGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff00ff" />
            <stop offset="100%" stopColor="#ff0099" />
          </linearGradient>
          <linearGradient id="codeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00ff88" />
            <stop offset="100%" stopColor="#00ffff" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
