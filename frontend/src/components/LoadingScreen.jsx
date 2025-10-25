import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

const LoadingScreen = ({ onLoadComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const duration = 3000; // 3 seconds
    const interval = 50;
    const steps = duration / interval;
    const increment = 100 / steps;

    let currentProgress = 0;
    const timer = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        setProgress(100);
        clearInterval(timer);
        setTimeout(() => {
          setIsComplete(true);
          setTimeout(onLoadComplete, 500);
        }, 500);
      } else {
        setProgress(currentProgress);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onLoadComplete]);

  return (
    <div className={`loading-screen ${isComplete ? 'fade-out' : ''}`}>
      <div className="loading-content">
        <div className="geometric-triangle">
          <svg width="400" height="400" viewBox="0 0 400 400">
            {/* Grid lines */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="400" height="400" fill="url(#grid)" />
            
            {/* Circles */}
            <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" 
              strokeDasharray="4 4" className="rotating-circle"/>
            <circle cx="200" cy="200" r="100" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" 
              strokeDasharray="2 2" className="rotating-circle-reverse"/>
            
            {/* Main Triangle */}
            <g className="main-triangle" style={{ transformOrigin: '200px 200px' }}>
              <path d="M 200 80 L 320 280 L 80 280 Z" 
                fill="none" 
                stroke="rgba(255,255,255,0.6)" 
                strokeWidth="2"
                style={{
                  strokeDasharray: 700,
                  strokeDashoffset: 700 - (progress * 7),
                  transition: 'stroke-dashoffset 0.05s linear'
                }}
              />
              
              {/* Inner lines */}
              <line x1="200" y1="80" x2="200" y2="280" 
                stroke="rgba(255,255,255,0.3)" 
                strokeWidth="1"
                strokeDasharray="4 4"
                opacity={progress > 30 ? 1 : 0}
              />
              <line x1="80" y1="280" x2="320" y2="280" 
                stroke="rgba(255,255,255,0.3)" 
                strokeWidth="1"
                strokeDasharray="4 4"
                opacity={progress > 50 ? 1 : 0}
              />
            </g>
          </svg>
        </div>
        
        <div className="loading-text">
          <p>Architect worlds that move hearts an <span className="highlight">ALCHE ALJER</span></p>
        </div>
        
        <button className="stop-loading-btn" onClick={() => {
          setProgress(100);
          setIsComplete(true);
          setTimeout(onLoadComplete, 500);
        }}>
          Stop loading this page
        </button>
      </div>
    </div>
  );
};

export default LoadingScreen;