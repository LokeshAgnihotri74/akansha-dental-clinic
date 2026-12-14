import React, { useEffect, useRef } from 'react';

/**
 * Generates clean 3D wireframe rings representing a stylized molar tooth
 * (crown cusps, body, and dual tapered roots) for real-time 3D projection.
 */
function buildToothMesh() {
  const vertices = [];
  const edges = [];

  const slices = [
    // { y, rx, rz, cuspAmp, rootSplit }
    { y: -1.15, rx: 0.56, rz: 0.46, cuspAmp: 0.14, split: 0 },
    { y: -0.82, rx: 0.78, rz: 0.62, cuspAmp: 0.08, split: 0 },
    { y: -0.35, rx: 0.84, rz: 0.66, cuspAmp: 0.02, split: 0 },
    { y: 0.10, rx: 0.72, rz: 0.56, cuspAmp: 0, split: 0 },
    { y: 0.50, rx: 0.34, rz: 0.30, cuspAmp: 0, split: 0.32 },
    { y: 0.95, rx: 0.22, rz: 0.20, cuspAmp: 0, split: 0.44 },
    { y: 1.32, rx: 0.09, rz: 0.09, cuspAmp: 0, split: 0.52 }
  ];

  const segs = 16;
  const ringStarts = [];

  // Upper crown & neck rings
  for (let s = 0; s < 4; s++) {
    const sl = slices[s];
    ringStarts.push(vertices.length);
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const cuspOffset = sl.cuspAmp * Math.cos(a * 4);
      const x = Math.cos(a) * sl.rx;
      const z = Math.sin(a) * sl.rz;
      vertices.push([x, sl.y - cuspOffset, z]);
      const next = (i + 1) % segs;
      edges.push([ringStarts[s] + i, ringStarts[s] + next]);
      if (s > 0) {
        edges.push([ringStarts[s - 1] + i, ringStarts[s] + i]);
      }
    }
  }

  // Occlusal top cross-ridges for 3D depth clarity
  const topStart = ringStarts[0];
  edges.push([topStart, topStart + 8]);
  edges.push([topStart + 4, topStart + 12]);

  // Dual tapered root branches (left and right roots)
  const rootSegs = 10;
  const rootSets = [[], []];
  [-1, 1].forEach((dir, rIdx) => {
    for (let s = 4; s < slices.length; s++) {
      const sl = slices[s];
      const start = vertices.length;
      rootSets[rIdx].push(start);
      for (let i = 0; i < rootSegs; i++) {
        const a = (i / rootSegs) * Math.PI * 2;
        const x = dir * sl.split + Math.cos(a) * sl.rx;
        const z = Math.sin(a) * sl.rz;
        vertices.push([x, sl.y, z]);
        const next = (i + 1) % rootSegs;
        edges.push([start + i, start + next]);
        if (s > 4) {
          edges.push([rootSets[rIdx][s - 5] + i, start + i]);
        }
      }
    }
    // Connect neck ring to root top ring
    const neckStart = ringStarts[3];
    const rootTop = rootSets[rIdx][0];
    for (let i = 0; i < rootSegs; i++) {
      const mappedNeck = dir < 0 ? (4 + i) % segs : (12 + i) % segs;
      edges.push([neckStart + mappedNeck, rootTop + i]);
    }
  });

  return { vertices, edges };
}

export default function Hero3DSceneLayer({ pointerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const { vertices, edges } = buildToothMesh();

    // 3D floating hologram dust particles
    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: (Math.sin(i * 1.93) * 2.8),
      y: (Math.cos(i * 2.47) * 1.6),
      z: (Math.sin(i * 0.71) * 1.8),
      r: 1.2 + (i % 3) * 0.9,
      speed: 0.35 + (i % 5) * 0.14,
      phase: i * 0.85
    }));

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    resize();
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    } else {
      window.addEventListener('resize', resize);
    }

    const project = (x, y, z, cx, cy, scale, fov = 4.2) => {
      const factor = fov / (fov + z);
      return {
        x: cx + x * scale * factor,
        y: cy + y * scale * factor,
        depth: factor
      };
    };

    const rotatePoint = (px, py, pz, rx, ry, rz) => {
      // Rotate Y
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = px * cosY - pz * sinY;
      const z1 = px * sinY + pz * cosY;

      // Rotate X
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = py * cosX - z1 * sinX;
      const z2 = py * sinX + z1 * cosX;

      // Rotate Z
      const cosZ = Math.cos(rz);
      const sinZ = Math.sin(rz);
      const x3 = x1 * cosZ - y2 * sinZ;
      const y3 = x1 * sinZ + y2 * cosZ;

      return [x3, y3, z2];
    };

    const startTime = performance.now();

    const draw = (now) => {
      if (!width || !height) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const elapsed = prefersReducedMotion ? 0.6 : (now - startTime) * 0.001;
      const px = pointerRef?.current?.x || 0;
      const py = pointerRef?.current?.y || 0;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Position hologram cleanly toward upper-right on desktop, balanced center-right on mobile
      const isCompact = width < 520;
      const cx = width * (isCompact ? 0.72 : 0.79) + px * 18;
      const cy = height * (isCompact ? 0.30 : 0.38) + py * 14;
      const baseScale = Math.min(width, height) * (isCompact ? 0.16 : 0.18);

      const rotY = elapsed * 0.65 + px * 0.45;
      const rotX = Math.sin(elapsed * 0.8) * 0.22 + 0.18 - py * 0.35;
      const rotZ = Math.sin(elapsed * 0.45) * 0.08;

      // Soft volumetric radial hologram glow behind the 3D mesh
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseScale * 2.1);
      glow.addColorStop(0, 'rgba(56, 242, 209, 0.24)');
      glow.addColorStop(0.55, 'rgba(0, 212, 178, 0.09)');
      glow.addColorStop(1, 'rgba(0, 212, 178, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, baseScale * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Draw two 3D orbital scanner rings
      [
        { radius: 1.48, tiltX: 1.12, tiltZ: 0.28, speed: 0.9, alpha: 0.42 },
        { radius: 1.72, tiltX: -0.95, tiltZ: -0.35, speed: -0.65, alpha: 0.26 }
      ].forEach((ring) => {
        const ringPts = [];
        const steps = 40;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2 + elapsed * ring.speed;
          const rx0 = Math.cos(a) * ring.radius;
          const rz0 = Math.sin(a) * ring.radius;
          const [rx1, ry1, rz1] = rotatePoint(
            rx0,
            0,
            rz0,
            ring.tiltX + py * 0.25,
            rotY * 0.4,
            ring.tiltZ
          );
          ringPts.push(project(rx1, ry1, rz1, cx, cy, baseScale));
        }
        ctx.beginPath();
        ringPts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = `rgba(56, 242, 209, ${ring.alpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      });

      // Project 3D tooth vertices
      const projected = vertices.map(([vx, vy, vz]) => {
        const [rx1, ry1, rz1] = rotatePoint(vx, vy, vz, rotX, rotY, rotZ);
        return project(rx1, ry1, rz1, cx, cy, baseScale);
      });

      // Draw 3D wireframe edges with depth-aware brightness
      ctx.lineWidth = 1.1;
      for (let i = 0; i < edges.length; i++) {
        const [a, b] = edges[i];
        const p1 = projected[a];
        const p2 = projected[b];
        if (!p1 || !p2) continue;
        const avgDepth = (p1.depth + p2.depth) * 0.5;
        const alpha = Math.max(0.14, Math.min(0.62, (avgDepth - 0.68) * 1.15));
        ctx.strokeStyle = `rgba(110, 247, 224, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }

      // Glowing vertex nodes on front-facing cusps
      for (let i = 0; i < 16; i++) {
        const pt = projected[i];
        if (!pt || pt.depth < 0.92) continue;
        ctx.fillStyle = 'rgba(224, 255, 249, 0.72)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Drifting 3D ambient light particles across entire hero frame
      particles.forEach((p) => {
        const orbitAngle = elapsed * p.speed + p.phase;
        const px3 = p.x + Math.sin(orbitAngle) * 0.45;
        const py3 = p.y + Math.cos(orbitAngle * 0.7) * 0.35;
        const pz3 = p.z + Math.cos(orbitAngle) * 0.65;
        const [rx1, ry1, rz1] = rotatePoint(px3, py3, pz3, -py * 0.25, px * 0.35, 0);
        const pt = project(rx1, ry1, rz1, width * 0.5, height * 0.5, Math.min(width, height) * 0.25);
        const alpha = Math.max(0.12, Math.min(0.55, pt.depth * 0.42));
        ctx.fillStyle = `rgba(120, 248, 226, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, p.r * pt.depth, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
    };
  }, [pointerRef]);

  return <canvas ref={canvasRef} className="hero-3d-canvas" aria-hidden="true" />;
}
