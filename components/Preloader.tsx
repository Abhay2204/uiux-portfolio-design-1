import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    const completeTimer = setTimeout(() => {
        onComplete();
    }, 2500);

    return () => {
        clearInterval(timer);
        clearTimeout(completeTimer);
    }
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-neutral-950 flex items-center justify-center overflow-hidden"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
        <div className="relative w-full h-full flex flex-col justify-between p-12">
            <div className="flex justify-between items-start text-xs uppercase tracking-widest text-stone-500">
                <span>David Anthony Chenault</span>
                <span>Portfolio 2025</span>
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                 <h1 className="text-[20vw] font-syne font-bold leading-none text-stone-100 mix-blend-difference">
                    {count}%
                 </h1>
            </div>

            <div className="flex justify-between items-end text-xs uppercase tracking-widest text-stone-500">
                <span>Loading Assets</span>
                <span>New York / London</span>
            </div>
        </div>
    </motion.div>
  );
};