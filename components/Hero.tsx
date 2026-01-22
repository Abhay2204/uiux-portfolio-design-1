import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-neutral-950 flex flex-col items-center justify-center">
      
      {/* Background Video/Image simulation */}
      <div className="absolute inset-0 z-0 opacity-40">
         <motion.div 
            className="w-full h-full bg-[url('/images/herobg.jpg')] bg-cover bg-center"
            style={{ y: y1, scale: 1.1 }}
         />
      </div>
      <div className="absolute inset-0 bg-neutral-950/30 z-10" />

      {/* Hero Content */}
      <div className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-center">
        <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.2, ease: [0.76, 0, 0.24, 1] }}
            className="border-b border-white/20 pb-4 mb-4 flex justify-between items-end"
        >
            <span className="text-xs uppercase tracking-[0.4em]">Est. 2020</span>
            <span className="text-xs uppercase tracking-[0.4em] text-right hidden md:block">UI/UX Developer <br/> & Designer</span>
        </motion.div>

        <div className="relative overflow-hidden">
            <motion.h1 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 2.4, ease: [0.76, 0, 0.24, 1] }}
                className="font-syne font-bold text-[13vw] leading-[0.8] text-stone-100 uppercase mix-blend-difference"
            >
                Abhay
            </motion.h1>
        </div>
        <div className="relative overflow-hidden flex items-center gap-4 md:gap-12">
             <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "15%" }}
                transition={{ duration: 1.5, delay: 2.8, ease: "circOut" }}
                className="h-[1px] bg-white hidden md:block"
             />
             <motion.h1 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 2.5, ease: [0.76, 0, 0.24, 1] }}
                className="font-syne font-bold text-[13vw] leading-[0.8] text-stone-400 italic mix-blend-overlay"
             >
                Mallick
            </motion.h1>
        </div>

        <motion.div 
            className="absolute bottom-12 right-6 md:right-12 z-20 text-right"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3 }}
        >
            <p className="text-stone-400 text-sm max-w-xs leading-relaxed">
                Building scalable solutions at the intersection of <br/>
                <span className="text-white">innovation</span> and <span className="text-white">engineering</span>.
            </p>
        </motion.div>
      </div>
    </section>
  );
};