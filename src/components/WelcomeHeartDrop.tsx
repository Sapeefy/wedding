import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';

export function WelcomeHeartDrop() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 3600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden motion-reduce:hidden"
        >
          <motion.div
            initial={{y: '-75vh', scale: 0.72, opacity: 0, rotate: -6}}
            animate={{
              y: ['-75vh', '4vh', '-2vh', '0vh', '6vh'],
              scale: [0.72, 1.06, 0.98, 1.08, 0.88],
              opacity: [0, 1, 1, 1, 0],
              rotate: [-6, 2, -1, 0, 2],
            }}
            exit={{opacity: 0, scale: 0.82}}
            transition={{
              duration: 3.4,
              times: [0, 0.36, 0.52, 0.72, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex items-center justify-center drop-shadow-[0_26px_48px_rgba(46,16,30,0.45)]"
          >
            <svg
              viewBox="0 0 240 220"
              className="w-52 h-48 sm:w-72 sm:h-64 md:w-80 md:h-72"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="welcomeHeartGrad"
                  x1="32"
                  y1="16"
                  x2="208"
                  y2="206"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#D62F4F" />
                  <stop offset="52%" stopColor="#B81D3A" />
                  <stop offset="100%" stopColor="#6E0F24" />
                </linearGradient>
                <linearGradient
                  id="welcomeHeartRim"
                  x1="20"
                  y1="16"
                  x2="220"
                  y2="210"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#FCE09B" />
                  <stop offset="50%" stopColor="#F3C86A" />
                  <stop offset="100%" stopColor="#9C6A0D" />
                </linearGradient>
                <radialGradient id="welcomeHeartSheen" cx="35%" cy="28%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </radialGradient>
              </defs>

              <path
                d="M120 206C120 206 18 142 18 72C18 35.5 46.5 10 80 10C100.5 10 113.5 21 120 34C126.5 21 139.5 10 160 10C193.5 10 222 35.5 222 72C222 142 120 206 120 206Z"
                fill="url(#welcomeHeartGrad)"
                stroke="url(#welcomeHeartRim)"
                strokeWidth="5"
              />
              <path
                d="M120 206C120 206 18 142 18 72C18 35.5 46.5 10 80 10C100.5 10 113.5 21 120 34C126.5 21 139.5 10 160 10C193.5 10 222 35.5 222 72C222 142 120 206 120 206Z"
                fill="url(#welcomeHeartSheen)"
              />
              <path
                d="M120 190C120 190 32 134 32 72C32 43 53.5 24 80 24C97.5 24 111 34 120 49C129 34 142.5 24 160 24C186.5 24 208 43 208 72C208 134 120 190 120 190Z"
                stroke="#F7DDA0"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pb-5 text-center select-none">
              <span className="font-serif italic text-3xl sm:text-5xl font-bold tracking-wide text-[#FCEAD9] drop-shadow-sm">
                S &amp; S
              </span>
              <span className="mt-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#F3C86A]">
                02 · 01 · 2027
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
