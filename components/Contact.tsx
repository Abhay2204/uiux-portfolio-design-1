import React from 'react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-neutral-950 text-stone-100 min-h-screen flex flex-col justify-between p-6 md:p-12 z-50 relative">
      <div className="border-t border-stone-800 w-full pt-8 flex justify-between text-xs uppercase tracking-widest text-stone-500">
        <span>Get in Touch</span>
        <span>Open to Opportunities</span>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center text-center">
         <a href="mailto:abhaymallick.dev@gmail.com" className="serif text-[8vw] md:text-[6vw] leading-none hover:text-stone-400 transition-colors duration-500 cursor-pointer">
           LET'S BUILD <br/> <span className="italic font-light">SOMETHING</span> <br/> AMAZING.
         </a>
         <div className="mt-12 flex flex-col gap-4">
           <a href="mailto:abhaymallick.dev@gmail.com" className="text-sm uppercase tracking-[0.2em] border border-stone-800 px-8 py-4 rounded-full hover:bg-white hover:text-black transition-all duration-300">
             abhaymallick.dev@gmail.com
           </a>
           <a href="tel:+918421822204" className="text-sm uppercase tracking-[0.2em] text-stone-400 hover:text-white transition-colors">
             +91 8421822204
           </a>
           <p className="text-xs text-stone-500 mt-2">Chandrapur, Maharashtra</p>
         </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end border-t border-stone-800 pt-8 gap-4">
        <span className="text-xs uppercase tracking-widest text-stone-600">© 2025 Abhay Mallick</span>
        <div className="flex gap-8 text-xs uppercase tracking-widest text-stone-400">
           <a href="https://github.com/abhaymallick" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
           <a href="https://linkedin.com/in/abhaymallick" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
           <a href="#" className="hover:text-white transition-colors">Portfolio</a>
        </div>
      </div>
    </section>
  );
};