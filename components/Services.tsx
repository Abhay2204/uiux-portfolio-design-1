import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const services = [
    {
        id: "01",
        title: "Backend Development",
        description: "Building robust REST APIs and microservices with Spring Boot and Node.js. Scalable architectures for enterprise applications."
    },
    {
        id: "02",
        title: "Full Stack Development",
        description: "End-to-end application development using React, Node.js, and modern databases. From concept to deployment."
    },
    {
        id: "03",
        title: "Mobile Development",
        description: "Native Android apps with Kotlin and cross-platform solutions with React Native. User-centric mobile experiences."
    },
    {
        id: "04",
        title: "Cloud & DevOps",
        description: "AWS deployment, CI/CD pipelines, and containerization with Docker. Reliable and automated infrastructure."
    }
];

export const Services: React.FC = () => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="bg-neutral-950 text-white py-32 px-6">
        <div className="container mx-auto max-w-6xl">
            <div className="mb-24 border-b border-white/20 pb-8 flex justify-between items-end">
                <h2 className="serif text-5xl md:text-7xl">Skills & Services</h2>
                <span className="text-xs uppercase tracking-widest text-stone-500 hidden md:block">Technical <br/> Expertise</span>
            </div>

            <div>
                {services.map((service) => (
                    <div 
                        key={service.id} 
                        className="border-b border-white/10 group cursor-pointer"
                        onMouseEnter={() => setActive(service.id)}
                        onMouseLeave={() => setActive(null)}
                    >
                        <div className="py-12 flex justify-between items-center opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="flex items-baseline gap-12">
                                <span className="font-syne text-sm text-stone-500">/{service.id}</span>
                                <h3 className="serif text-4xl md:text-6xl group-hover:translate-x-4 transition-transform duration-500">{service.title}</h3>
                            </div>
                        </div>
                        
                        <AnimatePresence>
                            {active === service.id && (
                                <motion.div 
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="pb-12 pl-0 md:pl-20 max-w-2xl">
                                        <p className="text-lg text-stone-400 leading-relaxed font-light">{service.description}</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};