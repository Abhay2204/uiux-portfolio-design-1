import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const phrase = "In a world of complexity, I build clarity. I believe that great software is not just about code, but about solving real problems. My work focuses on creating scalable systems that empower users and drive innovation.";

export const Philosophy: React.FC = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "start 0.25"]
  });

  const words = phrase.split(" ");

  return (
    <section ref={container} className="min-h-screen flex items-center justify-center bg-stone-100 text-neutral-950 px-6 py-32">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap gap-x-4 gap-y-2">
            {words.map((word, i) => {
                const start = i / words.length;
                const end = start + (1 / words.length);
                return <Word key={i} range={[start, end]} progress={scrollYProgress}>{word}</Word>
            })}
        </div>
      </div>
    </section>
  );
};

const Word: React.FC<{children: string, range: [number, number], progress: any}> = ({children, range, progress}) => {
    const opacity = useTransform(progress, range, [0.1, 1]);
    return (
        <span className="relative inline-block mr-3 mt-2">
            <span className="absolute opacity-10 font-syne text-4xl md:text-6xl font-bold uppercase">{children}</span>
            <motion.span style={{opacity}} className="font-syne text-4xl md:text-6xl font-bold uppercase text-neutral-900">
                {children}
            </motion.span>
        </span>
    )
}