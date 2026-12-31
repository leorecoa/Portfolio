import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface SplashScreenProps { onComplete: () => void; }

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 650);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div aria-hidden="true" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.35 } }} className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-[#f7f7f5]">
      <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="flex h-24 w-24 items-center justify-center rounded-3xl bg-[#17452f] shadow-lg">
        <span className="font-space text-3xl font-black tracking-tighter text-white">LJ</span>
      </motion.div>
      <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.4 }} className="mt-6 text-[10px] font-bold uppercase tracking-[0.35em] text-[#17452f]">Leandro Jessé</motion.p>
    </motion.div>
  );
};

export default SplashScreen;
