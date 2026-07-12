import { memo, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '@/config';
import logo from '@/assets/images/logo.jpg';

const INTRO_EASE = [0.22, 1, 0.36, 1];
const INTRO_TEXT = 'Công Ty quảng cáo BBG';

/**
 * Premium homepage intro — plays on every visit / refresh.
 * Total sequence ≈ 2.5s
 */
function WebsiteIntro() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  const finish = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // gradient → logo → gradient text → hold → exit ≈ 2.5s
    const exitTimer = window.setTimeout(() => setExiting(true), 1850);
    const doneTimer = window.setTimeout(finish, 2500);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [visible, finish]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-white"
          role="presentation"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={
            exiting
              ? { opacity: 0, transition: { duration: 0.6, ease: INTRO_EASE } }
              : { opacity: 1 }
          }
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 80% 60% at 50% 45%, rgba(18, 150, 219, 0.16) 0%, rgba(18, 150, 219, 0.05) 45%, rgba(255, 255, 255, 0) 75%)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: exiting ? 0 : 1 }}
            transition={{
              duration: exiting ? 0.4 : 0.7,
              ease: INTRO_EASE,
            }}
          />

          <motion.div
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(18, 150, 219, 0.12) 0%, rgba(18, 150, 219, 0) 70%)',
            }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: exiting ? 0 : 1,
              scale: exiting ? 1.05 : 1,
            }}
            transition={{
              duration: exiting ? 0.45 : 0.9,
              delay: exiting ? 0 : 0.15,
              ease: INTRO_EASE,
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-5 px-6">
            <motion.img
              src={logo}
              alt={siteConfig.legalName}
              className="h-28 w-28 rounded-full object-cover shadow-[0_18px_45px_rgba(18,150,219,0.18)] sm:h-36 sm:w-36"
              draggable={false}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: exiting ? 0 : 1,
                scale: exiting ? 1.04 : 1,
                y: exiting ? -10 : 0,
              }}
              transition={{
                duration: exiting ? 0.5 : 0.8,
                delay: exiting ? 0 : 0.3,
                ease: INTRO_EASE,
              }}
            />

            {/* Gradient Text Animation */}
            <motion.h1
              className="bg-clip-text text-center text-lg font-extrabold tracking-wide text-transparent sm:text-2xl"
              style={{
                backgroundImage:
                  'linear-gradient(110deg, #0870B5 0%, #1296DB 28%, #F28B22 52%, #1296DB 76%, #0870B5 100%)',
                backgroundSize: '220% 100%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
              initial={{ opacity: 0, y: 12, backgroundPosition: '0% 50%' }}
              animate={
                exiting
                  ? {
                      opacity: 0,
                      y: -8,
                      backgroundPosition: '100% 50%',
                    }
                  : {
                      opacity: 1,
                      y: 0,
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }
              }
              transition={{
                opacity: {
                  duration: exiting ? 0.4 : 0.55,
                  // Logo: delay 0.3 + duration 0.8 → halfway ≈ 0.7s
                  delay: exiting ? 0 : 0.7,
                  ease: INTRO_EASE,
                },
                y: {
                  duration: exiting ? 0.4 : 0.55,
                  delay: exiting ? 0 : 0.7,
                  ease: INTRO_EASE,
                },
                backgroundPosition: {
                  duration: 2.4,
                  delay: 0.7,
                  ease: 'linear',
                  repeat: exiting ? 0 : Infinity,
                },
              }}
            >
              {INTRO_TEXT}
            </motion.h1>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default memo(WebsiteIntro);
