import React, { useEffect, useState } from 'react';

const FloatingBubbles = ({ count = 15, className = "" }) => {
  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    const generateBubbles = () => {
      const newBubbles = Array.from({ length: count }, (_, index) => ({
        id: index,
        x: Math.random() * 100, // Random horizontal position (0-100%)
        size: Math.random() * 60 + 20, // Random size between 20-80px
        duration: Math.random() * 10 + 10, // Random duration between 10-20s
        delay: Math.random() * 10, // Random delay between 0-10s
        opacity: Math.random() * 0.6 + 0.2, // Random opacity between 0.2-0.8
      }));
      setBubbles(newBubbles);
    };

    generateBubbles();
  }, [count]);

  return (
    <div className={`fixed inset-0 pointer-events-none z-10 ${className}`}>
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="absolute rounded-full bg-cyan-300/30 border border-cyan-200/20"
          style={{
            left: `${bubble.x}%`,
            bottom: '0px',
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            opacity: bubble.opacity,
            animation: `moveUp ${bubble.duration}s linear ${bubble.delay}s infinite`,
          }}
        >
          {/* Inner bubble highlight */}
          <div 
            className="absolute top-1/4 left-1/4 w-1/3 h-1/3 rounded-full bg-white/20"
            style={{
              transform: 'translate(-50%, -50%)',
            }}
          />
        </div>
      ))}
      
      <style jsx global>{`
        @keyframes moveUp {
          0% {
            transform: translateY(0px);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-100vh);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default FloatingBubbles;
