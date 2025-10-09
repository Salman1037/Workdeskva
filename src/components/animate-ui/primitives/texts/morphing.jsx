import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const MorphingText = ({
  text,
  loop = true,
  holdDelay = 2000,
  className = '',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const texts = Array.isArray(text) ? text : [text];

  useEffect(() => {
    if (texts.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((current) => {
        if (current === texts.length - 1) {
          return loop ? 0 : current;
        }
        return current + 1;
      });
    }, holdDelay);

    return () => clearInterval(interval);
  }, [texts, loop, holdDelay]);

  return (
    <div className={`overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ display: 'inline-block' }}
        >
          {texts[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};