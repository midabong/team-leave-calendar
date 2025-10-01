import React, { useRef, useEffect, useState } from 'react';
import './LiquidEther.css';

const LiquidEther = ({
  colors = ['#5227FF', '#FF9FFC', '#B19EEF'],
  mouseForce = 20,
  cursorSize = 100,
  autoDemo = true,
  autoSpeed = 0.5,
  autoIntensity = 2.2,
}) => {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Set component as visible after mount
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setMousePos({ x, y });
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const gradientStyle = {
    background: `
      radial-gradient(circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, 
        ${colors[0]}40 0%, 
        ${colors[1]}30 35%, 
        ${colors[2]}20 70%, 
        transparent 100%
      ),
      linear-gradient(45deg, 
        ${colors[0]}15, 
        ${colors[1]}10, 
        ${colors[2]}15
      )
    `,
    backgroundSize: '400% 400%, 100% 100%',
    animation: autoDemo ? `liquidEtherFlow ${8 / autoSpeed}s ease-in-out infinite` : 'none',
  };

  return (
    <div 
      ref={containerRef}
      className={`liquid-ether-container ${isVisible ? 'visible' : ''}`}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        ...gradientStyle
      }}
    >
      {/* Floating orbs for extra liquid effect */}
      <div className="liquid-orb orb-1" style={{ '--color': colors[0] }} />
      <div className="liquid-orb orb-2" style={{ '--color': colors[1] }} />
      <div className="liquid-orb orb-3" style={{ '--color': colors[2] }} />
      
      {/* Ripple effects */}
      <div 
        className="liquid-ripple"
        style={{
          left: `${mousePos.x * 100}%`,
          top: `${mousePos.y * 100}%`,
          '--ripple-color': colors[1]
        }}
      />
    </div>
  );
};

export default LiquidEther;
