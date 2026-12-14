import React, { useRef } from 'react';
import Hero3DSceneLayer from './Hero3DSceneLayer';

export default function Clinic3DBox({
  imageUrl = '/images/hero/dental-clinic-3d.jpg',
  className = '',
  canvasVariant = 'hero-tooth',
  motionVariant = 'orbit',
  fullBleed = false,
  scrimVariant = 'dark',
  children
}) {
  const boxRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const el = boxRef.current;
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
    const el = boxRef.current;
    pointerRef.current = { x: 0, y: 0 };
    if (el) {
      el.style.setProperty('--hero-tilt-x', '0');
      el.style.setProperty('--hero-tilt-y', '0');
    }
  };

  const Tag = fullBleed ? 'section' : 'div';
  const modeClass = fullBleed ? 'clinic-3d-fullbleed' : 'clinic-3d-box';
  const scrimClass = scrimVariant === 'light' ? 'hero-bg-scrim hero-bg-scrim-light' : 'hero-bg-scrim';

  return (
    <Tag
      ref={boxRef}
      className={`${modeClass} ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-bg-templates" aria-hidden="true">
        <div className="hero-3d-tilt-layer">
          <img
            src={imageUrl}
            alt=""
            className={`hero-bg-3d-clinic motion-${motionVariant}`}
          />
        </div>
        <div className={scrimClass} />
        <div className="hero-3d-sweep-glow" />
        <Hero3DSceneLayer pointerRef={pointerRef} variant={canvasVariant} />
      </div>

      <div className="hero-text-foreground">
        {fullBleed ? <div className="container">{children}</div> : children}
      </div>
    </Tag>
  );
}
