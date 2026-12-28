import { motion } from 'framer-motion';

export function AnimatedTechBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-grid opacity-80" />
      <div className="absolute inset-0 hero-glow" />
      <motion.div
        animate={{
          opacity: [0.3, 0.52, 0.3],
          transform: ['translate3d(0,0,0) scale(1)', 'translate3d(24px,-16px,0) scale(1.06)', 'translate3d(0,0,0) scale(1)'],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-[#4DFF14]/16 blur-[120px]"
      />
      <motion.div
        animate={{
          opacity: [0.18, 0.38, 0.18],
          transform: ['translate3d(0,0,0) scale(1)', 'translate3d(-20px,18px,0) scale(1.05)', 'translate3d(0,0,0) scale(1)'],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-12 right-[12%] h-[320px] w-[320px] rounded-full bg-[#8CFF57]/12 blur-[105px]"
      />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white dark:from-[#0A0C0A] to-transparent" />
    </div>
  );
}
