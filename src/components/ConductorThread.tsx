import { motion, useScroll, useSpring } from 'framer-motion';
import { useMemo } from 'react';

export const ConductorThread = () => {
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 40,
    restDelta: 0.001
  });

  const pathD = useMemo(() => {
    // Generates a tall, randomly winding continuous path
    const viewBoxHeight = 10000;
    const segments = 60;
    const stepY = viewBoxHeight / segments;

    let d = "M 50 0";
    let lastX = 50;

    for (let i = 1; i <= segments; i++) {
      const y = i * stepY;
      const prevY = (i - 1) * stepY;

      const isLeft = i % 2 === 0;
      const minX = isLeft ? 10 : 60;
      const maxX = isLeft ? 40 : 90;

      let targetX = minX + Math.random() * (maxX - minX);
      if (i === segments) targetX = 50;

      const cp1x = lastX;
      const cp1y = prevY + stepY * 0.4;
      const cp2x = targetX;
      const cp2y = y - stepY * 0.4;

      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${targetX} ${y}`;
      lastX = targetX;
    }
    return d;
  }, []);

  return (
    <div className="absolute top-0 bottom-0 left-0 right-0 pointer-events-none z-10 opacity-70">
      <svg className="w-full h-full" viewBox="0 0 100 10000" preserveAspectRatio="none">
        <motion.path
          d={pathD}
          stroke="var(--color-muted)"
          strokeWidth="0.5"
          fill="transparent"
          strokeDasharray="1 1.5"
          style={{ pathLength }}
        />
      </svg>
    </div>
  );
};
