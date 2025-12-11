import { useEffect, useState, useRef } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [angle, setAngle] = useState(0);
  const prevPositionRef = useRef({ x: 0, y: 0 });
  const angleRef = useRef(0);

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      const newX = e.clientX;
      const newY = e.clientY;
      
      // Calculate angle based on movement direction
      const dx = newX - prevPositionRef.current.x;
      const dy = newY - prevPositionRef.current.y;
      
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        const newAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        angleRef.current = newAngle;
        setAngle(newAngle);
      }
      
      setPosition({ x: newX, y: newY });
      prevPositionRef.current = { x: newX, y: newY };
    };

    window.addEventListener('mousemove', updateCursor);

    return () => {
      window.removeEventListener('mousemove', updateCursor);
    };
  }, []);

  return (
    <>
      {/* Lightsaber Cursor */}
      <div
        className="custom-cursor"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `rotate(${angle}deg) translateX(-2px)`,
        }}
      />

      {/* Electric Zappers Background */}
      {[...Array(12)].map((_, i) => {
        const randomLeft = (i * 8.33) + (Math.random() * 3);
        const randomDelay = i * 0.2 + Math.random() * 0.3;
        const randomDuration = 2 + Math.random() * 1.5;
        
        return (
          <div
            key={i}
            className="electric-zapper"
            style={{
              left: `${randomLeft}%`,
              animationDelay: `${randomDelay}s`,
              animationDuration: `${randomDuration}s`,
            }}
          />
        );
      })}
    </>
  );
};

export default CustomCursor;

