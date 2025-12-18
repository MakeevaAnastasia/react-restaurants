'use client';

import { useEffect, useState, useCallback } from 'react';
import styles from './ScrollToTop.module.scss';

interface ScrollToTopProps {
  showBelow?: number;
}

export const ScrollToTop = ({ showBelow = 300 }: ScrollToTopProps) => {
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = useCallback(() => {
    setIsVisible(window.scrollY > showBelow);
  }, [showBelow]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <button
      className={`${styles.scrollButton} ${!isVisible ? styles['scrollButton--hidden'] : ''}`}
      onClick={scrollToTop}
      aria-label="Прокрутить вверх"
    >
      ↑
    </button>
  );
};