import React, { useState, useRef } from 'react';
import './SpinWheel.css';

const SpinWheel = ({ options, onResult }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const wheelRef = useRef(null);

  const spinWheel = () => {
    if (isSpinning) return;

    setIsSpinning(true);

    // Random number of spins (5-7 full rotations)
    const spins = 5 + Math.random() * 2;
    const extraDegrees = Math.floor(Math.random() * 360);
    const totalRotation = rotation + (360 * spins) + extraDegrees;

    setRotation(totalRotation);

    // Calculate which segment we landed on
    setTimeout(() => {
      const normalizedRotation = totalRotation % 360;
      const segmentAngle = 360 / options.length;
      // Adjust for pointer at top (90 degrees offset)
      const adjustedRotation = (normalizedRotation + 90) % 360;
      const segmentIndex = Math.floor(adjustedRotation / segmentAngle);
      const selectedIndex = options.length - 1 - segmentIndex;

      setIsSpinning(false);
      onResult(options[selectedIndex]);
    }, 4000); // Match animation duration
  };

  const segmentAngle = 360 / options.length;
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
    '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B739', '#52B788',
    '#FF8FA3', '#6C5CE7'
  ];

  return (
    <div className="spin-wheel-container">
      <div className="wheel-pointer">▼</div>
      
      <div 
        ref={wheelRef}
        className="wheel"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: isSpinning ? 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none'
        }}
      >
        <svg viewBox="0 0 200 200" className="wheel-svg">
          {options.map((option, index) => {
            const startAngle = (index * segmentAngle - 90) * (Math.PI / 180);
            const endAngle = ((index + 1) * segmentAngle - 90) * (Math.PI / 180);
            
            const x1 = 100 + 95 * Math.cos(startAngle);
            const y1 = 100 + 95 * Math.sin(startAngle);
            const x2 = 100 + 95 * Math.cos(endAngle);
            const y2 = 100 + 95 * Math.sin(endAngle);

            const largeArcFlag = segmentAngle > 180 ? 1 : 0;

            const pathData = [
              `M 100 100`,
              `L ${x1} ${y1}`,
              `A 95 95 0 ${largeArcFlag} 1 ${x2} ${y2}`,
              `Z`
            ].join(' ');

            // Calculate text position (middle of segment)
            const textAngle = (index * segmentAngle + segmentAngle / 2 - 90) * (Math.PI / 180);
            const textX = 100 + 65 * Math.cos(textAngle);
            const textY = 100 + 65 * Math.sin(textAngle);
            const textRotation = index * segmentAngle + segmentAngle / 2;

            return (
              <g key={index}>
                <path
                  d={pathData}
                  fill={colors[index % colors.length]}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x={textX}
                  y={textY}
                  fill="white"
                  fontSize="7"
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  transform={`rotate(${textRotation} ${textX} ${textY})`}
                  style={{ pointerEvents: 'none' }}
                >
                  {option.emoji}
                </text>
              </g>
            );
          })}
          
          {/* Center circle */}
          <circle cx="100" cy="100" r="15" fill="#2C3E50" stroke="#ffffff" strokeWidth="3"/>
          <circle cx="100" cy="100" r="8" fill="#ffffff"/>
        </svg>
      </div>

      <button 
        className={`spin-button ${isSpinning ? 'spinning' : ''}`}
        onClick={spinWheel}
        disabled={isSpinning}
      >
        {isSpinning ? (
          <>
            <span className="spin-icon rotating">🎲</span>
            <span>SPINNING...</span>
          </>
        ) : (
          <>
            <span className="spin-icon">🎮</span>
            <span>SPIN THE WHEEL!</span>
          </>
        )}
      </button>
    </div>
  );
};

export default SpinWheel;
