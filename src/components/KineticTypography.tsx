import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const APPLE_EASING = [0.4, 0.0, 0.2, 1];
const SMOOTH_EASING = [0.25, 0.1, 0.25, 1];

interface HighlightedTextProps {
  text: string;
  highlights: string[];
  delay?: number;
  color?: string;
}

const HighlightedText = ({ text, highlights, delay = 0, color = '#0071e3' }: HighlightedTextProps) => {
  const words = text.split(' ');
  
  return (
    <span className="inline-flex flex-wrap justify-center gap-x-3">
      {words.map((word, index) => {
        const isHighlighted = highlights.some(h => 
          word.toLowerCase().includes(h.toLowerCase().replace(/[.,!?]/g, ''))
        );
        
        return (
          <motion.span
            key={index}
            className="inline-block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ 
              duration: 0.4, 
              delay: delay + (index * 0.03),
              ease: APPLE_EASING 
            }}
          >
            {isHighlighted ? (
              <motion.span
                className="inline-block relative"
                initial={{ color: '#ffffff' }}
                animate={{ color: color }}
                transition={{ 
                  delay: delay + 0.2,
                  duration: 0.5,
                  ease: SMOOTH_EASING
                }}
              >
                {word}
              </motion.span>
            ) : (
              <span>{word}</span>
            )}
          </motion.span>
        );
      })}
    </span>
  );
};

export const KineticTypography = () => {
  const [section, setSection] = useState(0);
  const [wePhrase, setWePhrase] = useState(0);
  const [featureIndex, setFeatureIndex] = useState(0);
  const [showLooply, setShowLooply] = useState(false);

  const wePhrases = [
    { text: 'increase efficiency', highlight: 'efficiency', color: '#00d4aa' },
    { text: 'reduce costs', highlight: 'costs', color: '#ff375f' }
  ];

  const features = [
    { 
      text: 'Automate your CRM', 
      highlights: ['CRM'], 
      color: '#0071e3',
      animation: 'slideUp'
    },
    { 
      text: 'Manage your customers better', 
      highlights: ['customers'], 
      color: '#00d4aa',
      animation: 'glideRight'
    },
    { 
      text: 'Streamline your emails and follow-ups', 
      highlights: ['Streamline', 'emails'], 
      color: '#ff9500',
      animation: 'typeIn'
    },
    { 
      text: 'Automate invoice processing and data entry', 
      highlights: ['Automate', 'invoice processing', 'data entry'], 
      color: '#ff9500',
      animation: 'zoomIn'
    },
    { 
      text: 'Eliminate manual data entry', 
      highlights: ['Eliminate', 'manual'], 
      color: '#ff375f',
      animation: 'bounce'
    },
    { 
      text: 'Build end-to-end systems that work without your involvement', 
      highlights: ['end-to-end', 'systems'], 
      color: '#30d158',
      animation: 'rotate'
    }
  ];

  useEffect(() => {
    // Section 1: Opener
    if (section === 0) {
      const timer = setTimeout(() => setSection(1), 2200);
      return () => clearTimeout(timer);
    }
    
    // Section 2: "We" phrases
    if (section === 1) {
      if (wePhrase < wePhrases.length - 1) {
        const timer = setTimeout(() => setWePhrase(wePhrase + 1), 1600);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => setSection(2), 1800);
        return () => clearTimeout(timer);
      }
    }

    // Section 3: Features
    if (section === 2) {
      if (featureIndex < features.length - 1) {
        const timer = setTimeout(() => setFeatureIndex(featureIndex + 1), 1800);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => setSection(3), 2000);
        return () => clearTimeout(timer);
      }
    }

    // Section 4: Transition to Looply
    if (section === 3) {
      const timer = setTimeout(() => setSection(4), 2200);
      return () => clearTimeout(timer);
    }
  }, [section, wePhrase, featureIndex]);

  const getFeatureAnimation = (animationType: string) => {
    switch (animationType) {
      case 'slideUp':
        return {
          initial: { opacity: 0, y: 40 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -20 }
        };
      case 'glideRight':
        return {
          initial: { opacity: 0, x: -60 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: 40 }
        };
      case 'typeIn':
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0, scale: 0.95 }
        };
      case 'zoomIn':
        return {
          initial: { opacity: 0, scale: 0.98 },
          animate: { opacity: 1, scale: 1.01 },
          exit: { opacity: 0, scale: 0.97 }
        };
      case 'bounce':
        return {
          initial: { opacity: 0, y: -30 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: 20 }
        };
      case 'rotate':
        return {
          initial: { opacity: 0, rotate: -2 },
          animate: { opacity: 1, rotate: 0 },
          exit: { opacity: 0, rotate: 1 }
        };
      default:
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 }
        };
    }
  };

  return (
    <div className="h-full w-full flex items-center justify-center px-8 md:px-16">
      <AnimatePresence mode="wait">
        {/* Section 1: Opener */}
        {section === 0 && (
          <motion.div
            key="section-0"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: APPLE_EASING }}
            className="text-center max-w-7xl"
          >
            <h1 className="text-white text-6xl md:text-8xl lg:text-9xl tracking-tight font-bold">
              <HighlightedText 
                text="Our solutions automate every part of your business"
                highlights={['automate', 'every part', 'business']}
                color="#0071e3"
              />
            </h1>
          </motion.div>
        )}

        {/* Section 2: "We" + Rotating Phrases */}
        {section === 1 && (
          <motion.div
            key="section-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'brightness(0.5)' }}
            transition={{ duration: 0.6, ease: SMOOTH_EASING }}
            className="text-center max-w-7xl"
          >
            <div className="flex items-center justify-center gap-4 md:gap-6">
              <motion.span 
                className="text-white text-6xl md:text-8xl lg:text-9xl tracking-tight font-bold"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: APPLE_EASING }}
              >
                We
              </motion.span>
              
              <div className="relative min-w-[400px] md:min-w-[700px] lg:min-w-[900px] h-24 md:h-40">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={wePhrase}
                    initial={{ opacity: 0, x: 60, y: 0 }}
                    animate={{ 
                      opacity: 1, 
                      x: 0, 
                      y: 0,
                      transition: {
                        duration: 0.5,
                        ease: APPLE_EASING,
                        y: {
                          type: 'spring',
                          stiffness: 300,
                          damping: 20
                        }
                      }
                    }}
                    exit={{ 
                      opacity: 0, 
                      y: 40,
                      transition: { duration: 0.4, ease: APPLE_EASING }
                    }}
                    className="absolute inset-0 flex items-center"
                  >
                    <motion.span 
                      className="text-6xl md:text-8xl lg:text-9xl tracking-tight font-bold whitespace-nowrap"
                      initial={{ color: '#ffffff' }}
                      animate={{ color: wePhrases[wePhrase].color }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    >
                      {wePhrases[wePhrase].text}
                    </motion.span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}

        {/* Section 3: Features */}
        {section === 2 && (
          <AnimatePresence mode="wait">
            <motion.div
              key={`feature-${featureIndex}`}
              {...getFeatureAnimation(features[featureIndex].animation)}
              transition={{
                duration: 0.7,
                ease: APPLE_EASING,
                ...(features[featureIndex].animation === 'bounce' && {
                  type: 'spring',
                  stiffness: 260,
                  damping: 20
                })
              }}
              className="text-center max-w-7xl"
            >
              <h2 className="text-white text-5xl md:text-7xl lg:text-8xl tracking-tight font-bold">
                <HighlightedText 
                  text={features[featureIndex].text}
                  highlights={features[featureIndex].highlights}
                  color={features[featureIndex].color}
                />
              </h2>
            </motion.div>
          </AnimatePresence>
        )}

        {/* Section 4: Finale */}
        {section === 3 && (
          <motion.div
            key="section-3"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ 
              opacity: 1, 
              scale: 1.02,
              transition: {
                duration: 1.2,
                ease: SMOOTH_EASING
              }
            }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.8 } }}
            className="text-center max-w-7xl"
          >
            <motion.h1 
              className="text-white text-7xl md:text-9xl lg:text-[10rem] tracking-tight font-bold"
              animate={{
                filter: [
                  'brightness(1) drop-shadow(0 0 0px rgba(255,255,255,0))',
                  'brightness(1.1) drop-shadow(0 0 20px rgba(255,255,255,0.3))',
                  'brightness(1) drop-shadow(0 0 0px rgba(255,255,255,0))'
                ]
              }}
              transition={{
                duration: 2,
                ease: SMOOTH_EASING,
                times: [0, 0.5, 1]
              }}
            >
              Automation made{' '}
              <motion.span
                className="inline-block"
                initial={{ color: '#ffffff' }}
                animate={{ color: '#0071e3' }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                simple
              </motion.span>
            </motion.h1>
          </motion.div>
        )}

        {/* Section 5: Looply */}
        {section === 4 && (
          <motion.div
            key="section-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              transition: {
                duration: 1.0,
                ease: SMOOTH_EASING
              }
            }}
            className="text-center max-w-7xl"
          >
            <motion.h2
              className="text-8xl md:text-9xl lg:text-[12rem] tracking-tight font-bold"
              style={{
                background: 'linear-gradient(135deg, #ec4899 0%, #a855f7 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
              animate={{
                filter: [
                  'brightness(1) drop-shadow(0 0 0px rgba(236,72,153,0))',
                  'brightness(1.2) drop-shadow(0 0 30px rgba(168,85,247,0.4))',
                  'brightness(1) drop-shadow(0 0 0px rgba(236,72,153,0))'
                ]
              }}
              transition={{
                duration: 2.5,
                ease: SMOOTH_EASING,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
            >
              Looply
            </motion.h2>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};