import React, { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

export const Gallery: React.FC = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={container} className="bg-stone-100 py-32 overflow-hidden">
       <div className="container mx-auto px-6">
           <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
               <motion.div style={{ y }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/1.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="Project 1" />
               </motion.div>
               <motion.div style={{ y: y2 }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/2.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="Project 2" />
               </motion.div>
               <motion.div style={{ y }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/3.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="Project 3" />
               </motion.div>
               <motion.div style={{ y: y2 }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/4.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="Project 4" />
               </motion.div>
               <motion.div style={{ y }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/cosmic ide.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="Cosmic IDE" />
               </motion.div>
               <motion.div style={{ y: y2 }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/dsa guru.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="DSA Guru" />
               </motion.div>
               <motion.div style={{ y }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/health tracker.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="Health Tracker" />
               </motion.div>
               <motion.div style={{ y: y2 }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/insightflow.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="InsightFlow" />
               </motion.div>
               <motion.div style={{ y }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/ne crm.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="NE CRM" />
               </motion.div>
               <motion.div style={{ y: y2 }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/uiux 3.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="UI/UX Design 3" />
               </motion.div>
               <motion.div style={{ y }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/uiux 5.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="UI/UX Design 5" />
               </motion.div>
               <motion.div style={{ y: y2 }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/uiux6.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="UI/UX Design 6" />
               </motion.div>
               <motion.div style={{ y }} className="w-full bg-neutral-200 overflow-hidden rounded-lg break-inside-avoid mb-8">
                   <img src="/images/uiux7.png" className="w-full h-auto hover:scale-105 transition-transform duration-1000" alt="UI/UX Design 7" />
               </motion.div>
           </div>
       </div>
    </section>
  );
};