import React from 'react';
import './QuaternionControl.css';

const QuaternionControl = ({ quaternion, onQuaternionChange, onReset }) => {
  const handleInputChange = (axis, value) => {
    const newQuat = { ...quaternion, [axis]: parseFloat(value) || 0 };
    onQuaternionChange(newQuat);
  };

  return (
    <div className="quaternion-control">
      <div className="control-header">MainLogo Quaternion</div>
      
      <div className="quaternion-inputs">
        <div className="input-group">
          <input 
            type="number" 
            step="0.01" 
            value={quaternion.x.toFixed(2)} 
            onChange={(e) => handleInputChange('x', e.target.value)}
          />
        </div>
        <div className="input-group">
          <input 
            type="number" 
            step="0.01" 
            value={quaternion.y.toFixed(2)} 
            onChange={(e) => handleInputChange('y', e.target.value)}
          />
        </div>
        <div className="input-group">
          <input 
            type="number" 
            step="0.01" 
            value={quaternion.z.toFixed(2)} 
            onChange={(e) => handleInputChange('z', e.target.value)}
          />
        </div>
        <div className="input-group">
          <input 
            type="number" 
            step="0.01" 
            value={quaternion.w.toFixed(2)} 
            onChange={(e) => handleInputChange('w', e.target.value)}
          />
        </div>
      </div>
      
      <div className="quaternion-visualizer">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="60" y1="10" x2="60" y2="110" stroke="rgba(0,255,0,0.5)" strokeWidth="2" />
          <line x1="10" y1="60" x2="110" y2="60" stroke="rgba(255,0,0,0.5)" strokeWidth="2" />
          <line x1="20" y1="20" x2="100" y2="100" stroke="rgba(0,0,255,0.5)" strokeWidth="2" />
          <line x1="100" y1="20" x2="20" y2="100" stroke="rgba(255,255,0,0.5)" strokeWidth="2" />
          
          <circle cx="60" cy={60 - quaternion.y * 40} r="5" fill="#00ff00" />
          <circle cx={60 + quaternion.x * 40} cy="60" r="5" fill="#ff0000" />
          <circle cx={60 + quaternion.z * 30} cy={60 + quaternion.z * 30} r="5" fill="#0000ff" />
        </svg>
      </div>
      
      <button className="reset-btn" onClick={onReset}>
        Reset Quaternion
      </button>
    </div>
  );
};

export default QuaternionControl;