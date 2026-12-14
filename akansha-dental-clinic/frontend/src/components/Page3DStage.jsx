import React, { useRef } from 'react';
import Hero3DSceneLayer from './Hero3DSceneLayer';

export default function Page3DStage({
  imageUrl = '/images/hero/hero-tpl-1.jpg',
  canvasVariant = 'philosophy-prism',
  motionVariant = 'pendulum',
  className = '',
  children
}) {
  const stageRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));
    pointerRef.current = { x: clampedX, y: clampedY };
    el.style.setProperty('--hero-tilt-x', clampedX.toFixed(3));
    el.style.setProperty('--hero-tilt-y', clampedY.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    pointerRef.current = { x: 0, y: 0 };
    if (el) {
      el.style.setProperty('--hero-tilt-x', '0');
      el.style.setProperty('--hero-tilt-y', '0');
    }
  };

  return (
    <div
      ref={stageRef}
      className={`home-grand-3d-stage page-3d-stage ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="home-grand-3d-clip" aria-hidden="true">
        <div className="home-grand-3d-sticky">
          <div className="hero-3d-tilt-layer">
            <img
              src={imageUrl}
              alt=""
              className={`hero-bg-3d-clinic motion-${motionVariant}`}
            />
          </div>
          <div className="hero-bg-scrim home-grand-3d-scrim page-3d-scrim" />
          <div className="hero-3d-sweep-glow" />
          <Hero3DSceneLayer pointerRef={pointerRef} variant={canvasVariant} />
        </div>
      </div>

      <div className="home-grand-3d-content">
        {children}
      </div>
    </div>
  );
}
