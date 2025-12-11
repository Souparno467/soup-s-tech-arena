import { useEffect, useState } from 'react';

const TypingG = ({ delay = 0 }: { delay?: number }) => {
  const [text, setText] = useState('');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    const timer = setTimeout(() => {
      interval = setInterval(() => {
        setText(prev => {
          if (prev === '') return '.';
          if (prev === '.') return '.G';
          if (prev === '.G') return '';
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

  return <span>{text}</span>;
};

export default TypingG;

