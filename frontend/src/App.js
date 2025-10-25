import { useState, useEffect } from "react";
import "./App.css";
import * as THREE from 'three';
import LoadingScreen from "./components/LoadingScreen";
import Navigation from "./components/Navigation";
import Scene3D from "./components/Scene3D";
import QuaternionControl from "./components/QuaternionControl";
import MaterialControls from "./components/MaterialControls";
import NewsPanel from "./components/NewsPanel";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [quaternion, setQuaternion] = useState(new THREE.Quaternion(0, 0, 0, 1));
  const [quaternionValues, setQuaternionValues] = useState({ x: 0, y: 0, z: 0, w: 1 });
  const [roughness, setRoughness] = useState(0.10);
  const [noiseScale, setNoiseScale] = useState(9.0);
  const [color, setColor] = useState({ r: 255, g: 255, b: 255 });

  useEffect(() => {
    const newQuat = new THREE.Quaternion(
      quaternionValues.x,
      quaternionValues.y,
      quaternionValues.z,
      quaternionValues.w
    );
    setQuaternion(newQuat);
  }, [quaternionValues]);

  const handleQuaternionChange = (newValues) => {
    setQuaternionValues(newValues);
  };

  const handleReset = () => {
    setQuaternionValues({ x: 0, y: 0, z: 0, w: 1 });
  };

  const handleLoadComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="App">
      {isLoading && <LoadingScreen onLoadComplete={handleLoadComplete} />}
      
      {!isLoading && (
        <>
          <div className="grid-background" />
          
          <Navigation />
          
          <div className="hero-text">
            <h1>ALCHE</h1>
          </div>
          
          <div className="scene-container">
            <Scene3D 
              quaternion={quaternion}
              roughness={roughness}
              noiseScale={noiseScale}
              color={color}
            />
          </div>
          
          <QuaternionControl
            quaternion={quaternionValues}
            onQuaternionChange={handleQuaternionChange}
            onReset={handleReset}
          />
          
          <MaterialControls
            roughness={roughness}
            noiseScale={noiseScale}
            color={color}
            onRoughnessChange={setRoughness}
            onNoiseScaleChange={setNoiseScale}
            onColorChange={setColor}
          />
          
          <NewsPanel />
        </>
      )}
    </div>
  );
}

export default App;
