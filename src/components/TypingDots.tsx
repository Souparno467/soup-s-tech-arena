import { useEffect, useState } from 'react';

const TypingDots = ({ delay = 0 }: { delay?: number }) => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    const timer = setTimeout(() => {
      interval = setInterval(() => {
        setDots(prev => {
          if (prev === '') return '.';
          if (prev === '.') return '..';
          if (prev === '..') return '...';
          return '';
        });
      }, 500); // Change every 500ms
    }, delay);

    return () => {
      clearTimeout(timer);
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [delay]);

  return <span>{dots}</span>;
};

export default TypingDots;

