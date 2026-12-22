import {ReactNode} from 'react';
import {motion} from 'framer-motion';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  yOffset = 24,
  className,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{opacity: 0, y: yOffset}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.01}}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
