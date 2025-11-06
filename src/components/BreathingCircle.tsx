import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function BreathingCircle() {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [count, setCount] = useState(4);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev === 1) {
          setPhase((currentPhase) => {
            if (currentPhase === 'inhale') {
              setCount(7);
              return 'hold';
            }
            if (currentPhase === 'hold') {
              setCount(8);
              return 'exhale';
            }
            setCount(4);
            return 'inhale';
          });
          return prev;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getScale = () => {
    if (phase === 'inhale') return 1.5;
    if (phase === 'hold') return 1.5;
    return 1;
  };

  const getText = () => {
    if (phase === 'inhale') return 'Breathe In';
    if (phase === 'hold') return 'Hold';
    return 'Breathe Out';
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <motion.div
        animate={{ scale: getScale() }}
        transition={{ duration: phase === 'hold' ? 0 : 4, ease: 'easeInOut' }}
        className="w-32 h-32 rounded-full bg-gradient-to-br from-white/30 to-white/10 backdrop-blur-md border border-white/30 shadow-2xl flex items-center justify-center"
      >
        <div className="text-white/90">{count}</div>
      </motion.div>
      <div className="text-white/90">{getText()}</div>
    </div>
  );
}