import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export const HeroSection = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  return (
    <motion.section
      style={{ opacity, y }}
      className="relative flex flex-col items-center justify-center min-h-screen z-20 text-center px-4"
    >
      <div className="flex flex-col items-center gap-6">
        <p className="font-mono text-xs md:text-sm tracking-widest text-[--color-sage] uppercase">
          ♥ Press Start &middot; Feliz Dia dos Namorados ♥
        </p>

        <h1 className="text-5xl md:text-7xl italic font-playfair leading-tight text-[--color-coffee]">
          uma viagem pela <br className="md:hidden" />
          <span className="text-[#FF7A00]">nossa história</span> <br />
          juntos.
        </h1>

        <p className="max-w-md text-lg text-[--color-coffee]/80 font-lora">
          Um passeio por memórias de duas vidas que viraram uma só.<br />
          Role devagar, cada quadro é uma lembrança dos nossos momentos juntos.
        </p>
      </div>

      <div className="absolute bottom-8 flex flex-col items-center gap-2">
        <span className="font-mono text-[10px] tracking-widest text-[--color-sage] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="text-[--color-sage] w-6 h-6 opacity-80" />
        </motion.div>
      </div>
    </motion.section>
  );
};
