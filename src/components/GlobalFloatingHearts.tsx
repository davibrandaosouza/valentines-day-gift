import { motion } from 'framer-motion';

export const GlobalFloatingHearts = () => {
  const elements = Array.from({ length: 24 }).map((_, i) => ({
    id: i,
    isHeart: i % 2 === 0,
    left: `${Math.random() * 100}%`,
    duration: 15 + Math.random() * 10,
    delay: -(Math.random() * 25),
    scale: 0.8 + Math.random() * 0.8,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          className="absolute opacity-40 text-[--color-terracota] font-mono"
          style={{
            left: el.left,
            fontSize: `${el.scale}rem`,
            color: el.isHeart ? 'var(--color-terracota)' : 'var(--color-sage)'
          }}
          initial={{ y: '110vh', rotate: 0 }}
          animate={{
            y: '-10vh',
            rotate: [0, 45, -45, 0]
          }}
          transition={{
            y: {
              duration: el.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: el.delay,
            },
            rotate: {
              duration: el.duration * 0.6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: el.delay,
            }
          }}
        >
          {el.isHeart ? '♥' : '🌿'}
        </motion.div>
      ))}
    </div>
  );
};
