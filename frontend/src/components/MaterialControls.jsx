import React from 'react';
import './MaterialControls.css';

const MaterialControls = ({ roughness, noiseScale, color, onRoughnessChange, onNoiseScaleChange, onColorChange }) => {
  return (
    <div className="material-controls">
      <div className="control-header">MainLogo Material</div>
      
      <div className="control-item">
        <label>roughness</label>
        <div className="slider-container">
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={roughness} 
            onChange={(e) => onRoughnessChange(parseFloat(e.target.value))}
            className="slider"
          />
          <span className="value">{roughness.toFixed(2)}</span>
        </div>
      </div>
      
      <div className="control-item">
        <label>noiseScale</label>
        <div className="slider-container">
          <input 
            type="range" 
            min="0" 
            max="20" 
            step="0.1" 
            value={noiseScale} 
            onChange={(e) => onNoiseScaleChange(parseFloat(e.target.value))}
            className="slider"
          />
          <span className="value">{noiseScale.toFixed(1)}</span>
        </div>
      </div>
      
      <div className="control-item">
        <label>color</label>
        <div className="color-inputs">
          <div className="color-input-group">
            <span className="color-label">r:</span>
            <input 
              type="number" 
              min="0" 
              max="255" 
              value={color.r} 
              onChange={(e) => onColorChange({ ...color, r: parseInt(e.target.value) || 0 })}
            />
          </div>
          <div className="color-input-group">
            <span className="color-label">g:</span>
            <input 
              type="number" 
              min="0" 
              max="255" 
              value={color.g} 
              onChange={(e) => onColorChange({ ...color, g: parseInt(e.target.value) || 0 })}
            />
          </div>
          <div className="color-input-group">
            <span className="color-label">b:</span>
            <input 
              type="number" 
              min="0" 
              max="255" 
              value={color.b} 
              onChange={(e) => onColorChange({ ...color, b: parseInt(e.target.value) || 0 })}
            />
          </div>
          <div className="color-preview" style={{ backgroundColor: `rgb(${color.r}, ${color.g}, ${color.b})` }} />
        </div>
      </div>
    </div>
  );
};

export default MaterialControls;