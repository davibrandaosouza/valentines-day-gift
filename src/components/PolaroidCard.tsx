import { motion } from 'framer-motion';

interface PolaroidCardProps {
  label: string;
  bgClass: string;
  initialRotation: number;
  finalRotation: number;
  imageUrl?: string;
  imagePosition?: string;
}

export const PolaroidCard = ({ label, bgClass, initialRotation, finalRotation, imageUrl, imagePosition }: PolaroidCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, rotate: initialRotation }}
      whileInView={{ opacity: 1, scale: 1, rotate: finalRotation }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative w-64 md:w-80 bg-[#FAF9F6] p-[12px] pb-14 shadow-xl shadow-[#2C1810]/5 border border-[#8A7663]/10"
    >
      {/* Washi Tape */}
      <div
        className="absolute -top-3 left-6 w-24 h-8 bg-[#E8DCCB]/90 mix-blend-multiply -rotate-3 z-10"
      />

      {/* Inner Image Area */}
      <div className={`w-full aspect-square bg-gradient-to-br ${bgClass} relative flex items-center justify-center overflow-hidden border border-black/5`}>
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={label} 
            className="w-full h-full object-cover"
            style={{ objectPosition: imagePosition || 'center' }}
          />
        ) : (
          <span className="absolute bottom-3 text-white/60 text-lg">♥</span>
        )}
        <span className="absolute top-3 right-3 font-mono text-[10px] text-white/90 tracking-widest uppercase bg-black/20 px-2 py-1 rounded-sm backdrop-blur-sm shadow-sm">{label}</span>
      </div>
    </motion.div>
  );
};
