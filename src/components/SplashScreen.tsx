import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SplashScreenProps {
  durationMs?: number;
  onFinish?: () => void;
  titleLine1?: string;
  titleLine2?: string;
  welcomeText?: string;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  durationMs = 3500,
  onFinish,
  titleLine1 = 'পদ্মা মেঘনা যমুনার তীরে',
  titleLine2 = 'আমরা শিবির গড়েছি',
  welcomeText = 'আপনাকে স্বাগতম।'
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check if user prefers reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleMotionChange);

    // Schedule dismiss after specified duration
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, durationMs);

    return () => {
      clearTimeout(timer);
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, [durationMs]);

  const handleExitComplete = () => {
    if (onFinish) {
      onFinish();
    }
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {isVisible && (
        <motion.div
          id="splash-screen-container"
          aria-live="polite"
          aria-label="Application loading screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.3 : 0.65,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950 text-white w-screen h-screen overflow-hidden select-none"
        >
          {/* Subtle Ambient Background Gradient and Depth */}
          <div
            id="splash-ambient-bg"
            className="absolute inset-0 bg-radial-[at_50%_40%] from-slate-900/90 via-slate-950 to-black pointer-events-none"
          />

          {/* Subtle River Wave Accent Halo */}
          <div
            id="splash-glow-halo"
            className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-emerald-900/20 blur-3xl pointer-events-none -top-10 -left-10 sm:left-1/4 animate-pulse duration-1000"
          />
          <div
            id="splash-glow-halo-2"
            className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-blue-900/20 blur-3xl pointer-events-none -bottom-10 -right-10 sm:right-1/4"
          />

          {/* Central Bengali Typography Container */}
          <div
            id="splash-content-box"
            className="relative z-10 max-w-xl mx-auto px-6 py-8 text-center flex flex-col items-center justify-center"
          >
            {/* Elegant Minimal Water/River Emblem */}
            <motion.div
              id="splash-emblem"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, y: 10 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              transition={{
                duration: 0.8,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="mb-6 flex items-center justify-center space-x-2"
            >
              <span className="w-8 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-60"></span>
              <div className="w-2 h-2 rounded-full bg-emerald-400/80 shadow-xs shadow-emerald-400/50"></div>
              <span className="w-8 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-60"></span>
            </motion.div>

            {/* Main Bengali Couplet / Heading */}
            <motion.div
              id="splash-main-text"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16, scale: 0.97 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              transition={{
                duration: 0.9,
                delay: 0.25,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="space-y-1 sm:space-y-2 mb-6"
            >
              <h1
                id="splash-line-1"
                className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-normal text-slate-50 font-['Noto_Serif_Bengali',_'Hind_Siliguri',_serif] leading-relaxed drop-shadow-sm"
              >
                {titleLine1}
              </h1>
              <h2
                id="splash-line-2"
                className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-normal text-emerald-300/95 font-['Noto_Serif_Bengali',_'Hind_Siliguri',_serif] leading-relaxed drop-shadow-sm"
              >
                {titleLine2}
              </h2>
            </motion.div>

            {/* Subtle Divider Line */}
            <motion.div
              id="splash-divider"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 0.35, scaleX: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.7,
                ease: 'easeInOut'
              }}
              className="w-24 h-px bg-gradient-to-r from-transparent via-slate-400 to-transparent mb-5"
            />

            {/* Welcome Greeting */}
            <motion.p
              id="splash-welcome-text"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0 }
              }
              transition={{
                duration: 0.75,
                delay: 0.9,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="text-sm sm:text-base text-slate-300 font-medium font-['Hind_Siliguri',_'Anek_Bangla',_sans-serif] tracking-wide"
            >
              {welcomeText}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
