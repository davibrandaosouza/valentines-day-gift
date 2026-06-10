import { useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

interface EnvelopeSectionProps {
  onOpenLetter: () => void;
}

export const EnvelopeSection = ({ onOpenLetter }: EnvelopeSectionProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "-40% 0px -40% 0px", once: true });
  
  return (
    <section className="relative z-20 min-h-screen flex flex-col items-center justify-center px-4" ref={containerRef}>
      
      <div 
        className="relative perspective-[1000px] w-80 h-56 md:w-96 md:h-64 cursor-pointer group"
        onClick={onOpenLetter}
      >
        <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }} className="w-full h-full relative">
          {/* Envelope Back Base */}
          <div className="absolute inset-0 bg-[#D1AFA0] shadow-2xl z-10 rounded-sm group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] transition-shadow duration-500"></div>

          {/* Letter Card pulling out */}
          <motion.div 
            className="absolute inset-x-4 top-2 bottom-4 bg-[#FAF9F6] z-20 flex flex-col items-center justify-center p-6 border border-[#E8DCCB] border-dashed shadow-inner"
            initial={{ y: 0 }}
            animate={{ y: isInView ? -100 : 0 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 2 }}
          >
            <span className="text-[--color-terracota]">♥</span>
            <p className="font-playfair italic text-[--color-coffee] mt-2 text-center text-lg">para a minha player 2...</p>
          </motion.div>

          {/* Envelope Front Pocket */}
          <div className="absolute inset-0 z-30 pointer-events-none drop-shadow-sm">
            {/* Left flap */}
            <div className="absolute top-0 bottom-0 left-0 w-[55%] bg-[#DFBDB0] rounded-l-sm" style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}></div>
            {/* Right flap */}
            <div className="absolute top-0 bottom-0 right-0 w-[55%] bg-[#DFBDB0] rounded-r-sm" style={{ clipPath: 'polygon(100% 0, 0 50%, 100% 100%)' }}></div>
            {/* Bottom flap */}
            <div className="absolute bottom-0 left-0 right-0 h-[65%] bg-[#E3C5B5] rounded-b-sm border-t border-[#D1AFA0]/20" style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}></div>
          </div>

          {/* Envelope Top Flap */}
          <motion.div 
            className="absolute top-0 left-0 right-0 h-[60%] bg-[#D6B2A1] origin-top flex items-end justify-center pb-4 shadow-[0_4px_10px_rgba(0,0,0,0.1)] rounded-b border-b border-[#CFA896]"
            initial={{ rotateX: 0, zIndex: 40 }}
            animate={{ rotateX: isInView ? -170 : 0, zIndex: isInView ? 15 : 40 }}
            transition={{ 
              rotateX: { duration: 1.5, ease: "easeInOut", delay: 0.5 },
              zIndex: { delay: isInView ? 1.2 : 0, duration: 0 }
            }}
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          >
            {/* Wax Seal */}
            <motion.div 
              className="w-10 h-10 bg-[--color-terracota] rounded-full flex items-center justify-center shadow-md mb-[-20px] group-hover:scale-110 transition-transform"
              animate={{ opacity: isInView ? 0 : 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <span className="text-[#FAF9F6] text-sm">♡</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isInView && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.5 }}
            className="mt-16 relative z-30"
          >
            <p className="font-mono text-[10px] md:text-xs tracking-[0.3em] text-[--color-muted] uppercase text-center px-4">
              ♡ FEITO COM AMOR &middot; PARA MINHA PLAYER 2 ♡
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fade para branco no final da página */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#FAF9F6] to-transparent pointer-events-none z-10" />
      
    </section>
  );
};
