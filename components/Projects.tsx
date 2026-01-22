import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionTemplate, useMotionValue } from 'framer-motion';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

const projects: Project[] = [
  { id: 1, title: 'Cosmic IDE', category: 'Full Stack', year: '2024', image: '/images/cosmic ide.png', description: 'AI-powered cloud IDE' },
  { id: 2, title: 'CodexA', category: 'Platform', year: '2024', image: '/images/dsa guru.png', description: 'DSA & System Design' },
  { id: 3, title: 'ATS Resume Builder', category: 'Mobile', year: '2024', image: '/images/uiux 3.png', description: 'React Native App' },
  { id: 4, title: 'Enterprise CRM', category: 'Backend', year: '2024', image: '/images/uiux 5.png', description: 'Spring Boot System' },
  { id: 5, title: 'Health Tracker', category: 'MERN Stack', year: '2023', image: '/images/uiux6.png', description: 'Analytics Platform' },
  { id: 6, title: 'Campus Navigator', category: 'Android', year: '2023', image: '/images/uiux7.png', description: 'Kotlin App' },
];

export const Projects: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-75%"]);

  return (
    <section ref={targetRef} id="projects" className="relative h-[400vh] bg-neutral-950">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-12 px-12 md:px-32">
             <div className="flex flex-col justify-center min-w-[30vw] md:min-w-[20vw] mr-12">
                 <h2 className="serif text-6xl md:text-8xl text-white leading-none">
                     Featured <br/> Projects
                 </h2>
                 <p className="mt-8 text-stone-400 max-w-xs">
                     A collection of full-stack applications and scalable systems.
                 </p>
                 <div className="mt-12 h-[1px] w-full bg-white/20"></div>
             </div>

            {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
            ))}
        </motion.div>
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    return (
        <div 
            onMouseMove={handleMouseMove}
            className="group relative h-[60vh] md:h-[70vh] w-[80vw] md:w-[45vw] overflow-hidden bg-neutral-900 shrink-0 border border-white/5 cursor-none"
        >
             <motion.div
                className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100 z-10"
                style={{
                    background: useMotionTemplate`
                    radial-gradient(
                        650px circle at ${mouseX}px ${mouseY}px,
                        rgba(255,255,255,0.1),
                        transparent 80%
                    )
                    `,
                }}
            />
            <img 
                src={project.image} 
                alt={project.title} 
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 filter grayscale group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
            
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex justify-between items-end bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-20">
                <div>
                    <span className="text-xs uppercase tracking-widest text-emerald-400 mb-2 block">{project.category}</span>
                    <h3 className="serif text-4xl text-white">{project.title}</h3>
                </div>
                <div className="bg-white text-black p-4 rounded-full">
                    <ArrowUpRight size={24} />
                </div>
            </div>

            <div className="absolute top-8 right-8 text-6xl font-syne font-bold text-white/10 group-hover:text-white/30 transition-colors z-20">
                {project.year}
            </div>
        </div>
    )
}