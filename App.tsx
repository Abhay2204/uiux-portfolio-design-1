import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Philosophy } from './components/Philosophy';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { AIChat } from './components/AIChat';
import { CustomCursor } from './components/ui/CustomCursor';
import { Preloader } from './components/Preloader';

function App() {
  const [loading, setLoading] = useState(true);

  const handleNavigate = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Prevent scrolling while loading
    if (loading) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'unset';
        window.scrollTo(0,0);
    }
  }, [loading]);

  return (
    <div className="bg-neutral-950 min-h-screen text-stone-100 selection:bg-emerald-500 selection:text-black relative">
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="bg-noise" />
      <CustomCursor />
      
      {!loading && (
          <>
            <Navigation onNavigate={handleNavigate} />
            
            <main className="relative z-10">
                <Hero />
                <Philosophy />
                <Projects />
                <Services />
                <Gallery />
                <Contact />
            </main>

            <AIChat />
          </>
      )}
    </div>
  );
}

export default App;