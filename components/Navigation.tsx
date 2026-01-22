import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavigationProps {
  onNavigate: (sectionId: string) => void;
}

const menuItems = [
    { id: 'home', label: 'Home', img: 'https://picsum.photos/seed/nav1/400/300?grayscale' },
    { id: 'projects', label: 'Projects', img: 'https://picsum.photos/seed/nav2/400/300?grayscale' },
    { id: 'about', label: 'Studio', img: 'https://picsum.photos/seed/nav3/400/300?grayscale' },
    { id: 'contact', label: 'Contact', img: 'https://picsum.photos/seed/nav4/400/300?grayscale' },
];

export const Navigation: React.FC<NavigationProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[60] p-8 flex justify-between items-start pointer-events-none mix-blend-difference">
        <div 
          onClick={() => handleLinkClick('home')} 
          className="pointer-events-auto cursor-pointer"
        >
          <span className="font-syne text-2xl font-bold text-white tracking-tight">DAC</span>
        </div>

        <button 
          className="pointer-events-auto text-white group"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="flex items-center gap-4">
            <span className="uppercase text-[10px] tracking-[0.2em] font-medium hidden md:block group-hover:opacity-50 transition-opacity">Menu</span>
            <div className="relative w-8 h-8 flex items-center justify-center">
                <AnimatePresence mode="wait">
                    {isOpen ? (
                         <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                            <X size={24} />
                         </motion.div>
                    ) : (
                        <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                            <Menu size={24} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
          </div>
        </button>
      </nav>

      {/* Full Screen Menu */}
      <AnimatePresence>
      {isOpen && (
      <motion.div 
        initial={{ y: "-100%" }}
        animate={{ y: 0 }}
        exit={{ y: "-100%" }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[50] bg-neutral-900 flex items-center justify-center overflow-hidden"
      >
         {/* Hover Image Reveal */}
         <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
            {hoveredImage && (
                <motion.img 
                    key={hoveredImage}
                    src={hoveredImage}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full object-cover"
                />
            )}
         </div>

        <div className="flex flex-col space-y-4 relative z-10 items-center">
          {menuItems.map((item, index) => (
            <div key={item.id} className="overflow-hidden group">
               <motion.button 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                onClick={() => handleLinkClick(item.id)}
                onMouseEnter={() => setHoveredImage(item.img)}
                onMouseLeave={() => setHoveredImage(null)}
                className="font-syne text-6xl md:text-9xl text-stone-500 hover:text-stone-100 transition-colors duration-500 uppercase font-bold tracking-tighter"
              >
                {item.label}
              </motion.button>
            </div>
          ))}
        </div>
        
        <div className="absolute bottom-12 left-12 text-stone-600 text-xs uppercase tracking-widest flex gap-12">
            <div>
                <span className="block text-stone-400 mb-2">Socials</span>
                <ul className="space-y-1">
                    <li>Instagram</li>
                    <li>LinkedIn</li>
                </ul>
            </div>
            <div>
                <span className="block text-stone-400 mb-2">Contact</span>
                <ul className="space-y-1">
                    <li>studio@davidanthonychenault.com</li>
                    <li>+1 212 555 0199</li>
                </ul>
            </div>
        </div>
      </motion.div>
      )}
      </AnimatePresence>
    </>
  );
};