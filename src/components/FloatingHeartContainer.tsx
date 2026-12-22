import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Heart} from 'lucide-react';

interface MiniHeart {
  id: number;
  xOffset: number;
  scale: number;
}

export function FloatingHeartContainer() {
  const [isHovered, setIsHovered] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const [miniHearts, setMiniHearts] = useState<MiniHeart[]>([]);
  const lastSpawnRef = useRef(0);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (!isHovered) return;
    setPulseCount((c) => c + 1);
    const interval = window.setInterval(() => {
      setPulseCount((c) => c + 1);
    }, 1150);
    return () => window.clearInterval(interval);
  }, [isHovered]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isHovered) {
      setIsHovered(true);
    }
    const now = Date.now();
    if (now - lastSpawnRef.current < 260) return;
    lastSpawnRef.current = now;

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const clampedOffset = Math.max(-140, Math.min(140, relX * 0.45));
    const id = nextIdRef.current++;

    setMiniHearts((prev) => [
      ...prev.slice(-7),
      {
        id,
        xOffset: clampedOffset,
        scale: 0.75 + Math.random() * 0.4,
      },
    ]);

    window.setTimeout(() => {
      setMiniHearts((prev) => prev.filter((item) => item.id !== id));
    }, 1300);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden rounded-2xl border border-[#DFB899] bg-[#FFF3E8] px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4 cursor-pointer select-none transition-colors hover:border-[#B81D3A]/60"
    >
      {/* Rising mini hearts when cursor moves across */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <AnimatePresence>
          {miniHearts.map((item) => (
            <motion.span
              key={item.id}
              initial={{opacity: 0.9, y: 12, x: item.xOffset, scale: item.scale}}
              animate={{opacity: 0, y: -42, x: item.xOffset + 6}}
              exit={{opacity: 0}}
              transition={{duration: 1.2, ease: 'easeOut'}}
              className="absolute"
            >
              <Heart className="w-3.5 h-3.5 text-[#B81D3A] fill-[#B81D3A]" />
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex items-center gap-3.5">
        <motion.div
          animate={{y: [0, -5, 0]}}
          transition={{duration: 3.2, repeat: Infinity, ease: 'easeInOut'}}
          className="relative flex items-center justify-center shrink-0"
        >
          <AnimatePresence>
            {isHovered && (
              <motion.span
                key={pulseCount}
                initial={{opacity: 0.65, scale: 0.9}}
                animate={{opacity: 0, scale: 1.85}}
                exit={{opacity: 0}}
                transition={{duration: 1.0, ease: 'easeOut'}}
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-2 border-[#B81D3A]"
              />
            )}
          </AnimatePresence>

          <motion.div
            animate={
              isHovered
                ? {
                    scale: [1, 1.18, 1.04, 1.24, 1],
                  }
                : {scale: 1}
            }
            transition={
              isHovered
                ? {
                    duration: 1.15,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    times: [0, 0.22, 0.4, 0.62, 1],
                  }
                : {duration: 0.3}
            }
            className="relative z-10 w-10 h-10 rounded-full bg-gradient-to-br from-[#B81D3A] to-[#6E0D22] border border-[#F3C86A] flex items-center justify-center"
          >
            <Heart className="w-4 h-4 text-white fill-white" />
          </motion.div>
        </motion.div>

        <p className="font-serif text-lg sm:text-xl font-semibold text-[#241118] leading-tight">
          Two Hearts Beating As One · Safiyanu &amp; Salima
        </p>
      </div>

      <p className="relative z-10 text-xs font-medium text-[#8A5A06]">
        {isHovered
          ? 'Feeling every heartbeat for you, my Salima'
          : 'Move your cursor here to feel the heartbeat'}
      </p>
    </div>
  );
}
