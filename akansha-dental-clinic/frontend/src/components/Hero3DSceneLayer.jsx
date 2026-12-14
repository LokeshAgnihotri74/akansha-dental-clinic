import React, { useEffect, useRef } from 'react';

function buildToothMesh() {
  const vertices = [];
  const edges = [];
  const slices = [
    { y: -1.15, rx: 0.56, rz: 0.46, cuspAmp: 0.14 },
    { y: -0.82, rx: 0.78, rz: 0.62, cuspAmp: 0.08 },
    { y: -0.35, rx: 0.84, rz: 0.66, cuspAmp: 0.02 },
    { y: 0.10, rx: 0.72, rz: 0.56, cuspAmp: 0 },
    { y: 0.50, rx: 0.34, rz: 0.30, cuspAmp: 0, split: 0.32 },
    { y: 0.95, rx: 0.22, rz: 0.20, cuspAmp: 0, split: 0.44 },
    { y: 1.32, rx: 0.09, rz: 0.09, cuspAmp: 0, split: 0.52 }
  ];

  const segs = 16;
  const ringStarts = [];
  for (let s = 0; s < 4; s++) {
    const sl = slices[s];
    ringStarts.push(vertices.length);
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const cuspOffset = sl.cuspAmp * Math.cos(a * 4);
      vertices.push([Math.cos(a) * sl.rx, sl.y - cuspOffset, Math.sin(a) * sl.rz]);
      edges.push([ringStarts[s] + i, ringStarts[s] + ((i + 1) % segs)]);
      if (s > 0) edges.push([ringStarts[s - 1] + i, ringStarts[s] + i]);
    }
  }
  edges.push([ringStarts[0], ringStarts[0] + 8]);
  edges.push([ringStarts[0] + 4, ringStarts[0] + 12]);

  const rootSegs = 10;
  [-1, 1].forEach((dir) => {
    const rootSets = [];
    for (let s = 4; s < slices.length; s++) {
      const sl = slices[s];
      const start = vertices.length;
      rootSets.push(start);
      for (let i = 0; i < rootSegs; i++) {
        const a = (i / rootSegs) * Math.PI * 2;
        vertices.push([dir * sl.split + Math.cos(a) * sl.rx, sl.y, Math.sin(a) * sl.rz]);
        edges.push([start + i, start + ((i + 1) % rootSegs)]);
        if (s > 4) edges.push([rootSets[s - 5] + i, start + i]);
      }
    }
    for (let i = 0; i < rootSegs; i++) {
      const mappedNeck = dir < 0 ? (4 + i) % segs : (12 + i) % segs;
      edges.push([ringStarts[3] + mappedNeck, rootSets[0] + i]);
    }
  });

  return { vertices, edges };
}

function rotatePoint(px, py, pz, rx, ry, rz) {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = px * cosY - pz * sinY;
  const z1 = px * sinY + pz * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = py * cosX - z1 * sinX;
  const z2 = py * sinX + z1 * cosX;

  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  return [x1 * cosZ - y2 * sinZ, x1 * sinZ + y2 * cosZ, z2];
}

function project(x, y, z, cx, cy, scale, fov = 4.2) {
  const factor = fov / Math.max(0.8, fov + z);
  return { x: cx + x * scale * factor, y: cy + y * scale * factor, depth: factor };
}

function buildGrandToothMesh() {
  const vertices = [];
  const edges = [];
  const crownSlices = [
    { y: -1.32, rx: 0.44, rz: 0.36, cusp: 0.16 },
    { y: -1.04, rx: 0.72, rz: 0.58, cusp: 0.13 },
    { y: -0.68, rx: 0.88, rz: 0.70, cusp: 0.06 },
    { y: -0.30, rx: 0.86, rz: 0.68, cusp: 0.02 },
    { y: 0.08, rx: 0.70, rz: 0.56, cusp: 0 }
  ];

  const segs = 24;
  const ringStarts = [];

  for (let s = 0; s < crownSlices.length; s++) {
    const sl = crownSlices[s];
    ringStarts.push(vertices.length);
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const cuspWave = sl.cusp * (Math.cos(a * 4) * 0.7 + Math.sin(a * 2) * 0.3);
      vertices.push([Math.cos(a) * sl.rx, sl.y - cuspWave, Math.sin(a) * sl.rz]);
      edges.push([ringStarts[s] + i, ringStarts[s] + ((i + 1) % segs)]);
      if (s > 0) {
        edges.push([ringStarts[s - 1] + i, ringStarts[s] + i]);
        if (i % 2 === 0) {
          edges.push([ringStarts[s - 1] + i, ringStarts[s] + ((i + 1) % segs)]);
        }
      }
    }
  }

  // Occlusal top crown cross-mesh
  const topStart = ringStarts[0];
  for (let k = 0; k < 4; k++) {
    edges.push([topStart + k * 3, topStart + k * 3 + 12]);
  }

  const rootSlices = [
    { y: 0.45, rx: 0.35, rz: 0.31, split: 0.33 },
    { y: 0.86, rx: 0.24, rz: 0.21, split: 0.44 },
    { y: 1.24, rx: 0.13, rz: 0.12, split: 0.51 },
    { y: 1.52, rx: 0.05, rz: 0.05, split: 0.54 }
  ];

  const rootSegs = 12;
  [-1, 1].forEach((dir) => {
    const rootSets = [];
    for (let s = 0; s < rootSlices.length; s++) {
      const sl = rootSlices[s];
      const start = vertices.length;
      rootSets.push(start);
      for (let i = 0; i < rootSegs; i++) {
        const a = (i / rootSegs) * Math.PI * 2;
        vertices.push([dir * sl.split + Math.cos(a) * sl.rx, sl.y, Math.sin(a) * sl.rz]);
        edges.push([start + i, start + ((i + 1) % rootSegs)]);
        if (s > 0) edges.push([rootSets[s - 1] + i, start + i]);
      }
    }
    const neckStart = ringStarts[ringStarts.length - 1];
    for (let i = 0; i < rootSegs; i++) {
      const mapped = dir < 0 ? (6 + i) % segs : (18 + i) % segs;
      edges.push([neckStart + mapped, rootSets[0] + i]);
    }
  });

  return { vertices, edges };
}

export default function Hero3DSceneLayer({ pointerRef, variant = 'hero-tooth' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const toothMesh = variant === 'hero-tooth' ? buildToothMesh() : null;
    const grandMesh = variant === 'grand-dental-3d' ? buildGrandToothMesh() : null;

    const particleCount = variant === 'grand-dental-3d' ? 44 : 26;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.sin(i * 1.93) * 3.4,
      y: Math.cos(i * 2.47) * 1.9,
      z: Math.sin(i * 0.71) * 2.1,
      r: 1.2 + (i % 3) * 1.0,
      speed: 0.32 + (i % 5) * 0.13,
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

    const startTime = performance.now();

    const drawParticles = (elapsed, px, py, colorRgb = '120, 248, 226') => {
      particles.forEach((p) => {
        const orbitAngle = elapsed * p.speed + p.phase;
        const px3 = p.x + Math.sin(orbitAngle) * 0.45;
        const py3 = p.y + Math.cos(orbitAngle * 0.7) * 0.35;
        const pz3 = p.z + Math.cos(orbitAngle) * 0.65;
        const [rx1, ry1, rz1] = rotatePoint(px3, py3, pz3, -py * 0.25, px * 0.35, 0);
        const pt = project(rx1, ry1, rz1, width * 0.5, height * 0.5, Math.min(width, height) * 0.25);
        const alpha = Math.max(0.12, Math.min(0.55, pt.depth * 0.4));
        ctx.fillStyle = `rgba(${colorRgb}, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, p.r * pt.depth, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const drawRing3D = (cx, cy, scale, radius, tiltX, tiltY, tiltZ, spin, stroke, lw = 1.3) => {
      const steps = 42;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2 + spin;
        const [rx1, ry1, rz1] = rotatePoint(Math.cos(a) * radius, 0, Math.sin(a) * radius, tiltX, tiltY, tiltZ);
        const pt = project(rx1, ry1, rz1, cx, cy, scale);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.stroke();
    };

    const drawPolyhedron = (verts, edgePairs, cx, cy, scale, rx, ry, rz, strokeRgb, lw = 1.2) => {
      const proj = verts.map(([x, y, z]) => {
        const [rx1, ry1, rz1] = rotatePoint(x, y, z, rx, ry, rz);
        return project(rx1, ry1, rz1, cx, cy, scale);
      });
      ctx.lineWidth = lw;
      edgePairs.forEach(([a, b]) => {
        const p1 = proj[a];
        const p2 = proj[b];
        const avgD = (p1.depth + p2.depth) * 0.5;
        const alpha = Math.max(0.18, Math.min(0.75, (avgD - 0.65) * 1.15));
        ctx.strokeStyle = `rgba(${strokeRgb}, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });
      return proj;
    };

    const draw = (now) => {
      if (!width || !height) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const elapsed = prefersReducedMotion ? 0.6 : (now - startTime) * 0.001;
      const px = pointerRef?.current?.x || 0;
      const py = pointerRef?.current?.y || 0;
      const isCompact = width < 520;
      const minDim = Math.min(width, height);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (variant === 'grand-dental-3d' && grandMesh) {
        // Flagship Grand HomePage 3D Animation: Large Sculpted 3D Molar + Laser Scan + Triple Gyro Rings + Perspective Floor Matrix
        const cx = width * (isCompact ? 0.54 : 0.64) + px * 28;
        const cy = height * (isCompact ? 0.44 : 0.47) + py * 20;
        const scale = minDim * (isCompact ? 0.28 : 0.30);

        const rotY = elapsed * 0.52 + px * 0.55;
        const rotX = Math.sin(elapsed * 0.6) * 0.18 + 0.16 - py * 0.35;
        const rotZ = Math.sin(elapsed * 0.35) * 0.08;

        // Volumetric radial core aura
        const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 2.4);
        aura.addColorStop(0, 'rgba(56, 242, 209, 0.28)');
        aura.addColorStop(0.42, 'rgba(14, 165, 233, 0.11)');
        aura.addColorStop(1, 'rgba(6, 22, 40, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, scale * 2.4, 0, Math.PI * 2);
        ctx.fill();

        // 3D Perspective Hologram Floor Grid below the scene
        const floorCenterX = width * 0.52 + px * 16;
        const floorCenterY = height * 0.56 + py * 10;
        const floorScale = minDim * 0.34;
        ctx.lineWidth = 1;
        for (let gx = -6; gx <= 6; gx++) {
          ctx.strokeStyle = 'rgba(56, 242, 209, 0.13)';
          const pA = project(gx * 0.72, 1.55, -2.2, floorCenterX, floorCenterY, floorScale);
          const pB = project(gx * 0.72, 1.55, 2.8, floorCenterX, floorCenterY, floorScale);
          ctx.beginPath();
          ctx.moveTo(pA.x, pA.y);
          ctx.lineTo(pB.x, pB.y);
          ctx.stroke();
        }
        for (let gz = 0; gz < 7; gz++) {
          const zVal = -2.2 + ((gz + ((elapsed * 0.55) % 1)) / 7) * 5.0;
          const fade = Math.max(0.04, Math.min(0.22, (2.8 - zVal) * 0.06));
          ctx.strokeStyle = `rgba(56, 242, 209, ${fade.toFixed(2)})`;
          const pL = project(-4.32, 1.55, zVal, floorCenterX, floorCenterY, floorScale);
          const pR = project(4.32, 1.55, zVal, floorCenterX, floorCenterY, floorScale);
          ctx.beginPath();
          ctx.moveTo(pL.x, pL.y);
          ctx.lineTo(pR.x, pR.y);
          ctx.stroke();
        }

        // Triple Gyroscopic Precision Rings with orbiting plasma beacons
        [
          { rad: 1.62, tx: 1.15, tz: 0.25, spd: 0.75, col: 'rgba(56, 242, 209, 0.48)' },
          { rad: 1.92, tx: -0.95, tz: -0.38, spd: -0.58, col: 'rgba(125, 211, 252, 0.42)' },
          { rad: 2.22, tx: 0.42, tz: 1.18, spd: 0.42, col: 'rgba(255, 255, 255, 0.26)' }
        ].forEach((orb, idx) => {
          drawRing3D(cx, cy, scale, orb.rad, orb.tx + py * 0.25, rotY * 0.45, orb.tz, elapsed * orb.spd, orb.col, 1.45);
          const bAngle = elapsed * orb.spd + idx * 2.1;
          const [bx, by, bz] = rotatePoint(Math.cos(bAngle) * orb.rad, 0, Math.sin(bAngle) * orb.rad, orb.tx + py * 0.25, rotY * 0.45, orb.tz);
          const bpt = project(bx, by, bz, cx, cy, scale);
          ctx.fillStyle = 'rgba(224, 255, 249, 0.92)';
          ctx.beginPath();
          ctx.arc(bpt.x, bpt.y, 3.6 * bpt.depth, 0, Math.PI * 2);
          ctx.fill();
        });

        // Sculpted 3D Molar Tooth Wireframe
        const proj = drawPolyhedron(grandMesh.vertices, grandMesh.edges, cx, cy, scale, rotX, rotY, rotZ, '94, 244, 218', 1.25);

        // Luminous Crown Cusp Nodes
        for (let i = 0; i < 48; i++) {
          const pt = proj[i];
          if (!pt || pt.depth < 0.88) continue;
          ctx.fillStyle = 'rgba(224, 255, 249, 0.75)';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.65 * pt.depth, 0, Math.PI * 2);
          ctx.fill();
        }

        // Active Vertical 3D Laser Scan Ring sweeping across tooth
        const scanY = Math.sin(elapsed * 1.15) * 1.15;
        const scanRad = 1.15 - Math.abs(scanY) * 0.22;
        drawRing3D(cx, cy + scanY * scale * 0.9, scale, scanRad, 1.22, 0, 0, elapsed * 1.6, 'rgba(56, 242, 209, 0.82)', 2.1);

        drawParticles(elapsed, px, py);
      } else if (variant === 'hero-tooth' && toothMesh) {
        // Variant 1: Rotating 3D Wireframe Tooth + Dual Scanner Rings
        const cx = width * (isCompact ? 0.72 : 0.79) + px * 18;
        const cy = height * (isCompact ? 0.30 : 0.38) + py * 14;
        const scale = minDim * (isCompact ? 0.16 : 0.18);
        const rotY = elapsed * 0.65 + px * 0.45;
        const rotX = Math.sin(elapsed * 0.8) * 0.22 + 0.18 - py * 0.35;
        const rotZ = Math.sin(elapsed * 0.45) * 0.08;

        drawRing3D(cx, cy, scale, 1.48, 1.12 + py * 0.25, rotY * 0.4, 0.28, elapsed * 0.9, 'rgba(56, 242, 209, 0.42)');
        drawRing3D(cx, cy, scale, 1.72, -0.95 + py * 0.25, rotY * 0.4, -0.35, -elapsed * 0.65, 'rgba(56, 242, 209, 0.26)');

        const proj = drawPolyhedron(toothMesh.vertices, toothMesh.edges, cx, cy, scale, rotX, rotY, rotZ, '110, 247, 224', 1.1);
        for (let i = 0; i < 16; i++) {
          const pt = proj[i];
          if (pt && pt.depth >= 0.92) {
            ctx.fillStyle = 'rgba(224, 255, 249, 0.72)';
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        drawParticles(elapsed, px, py);
      } else if (variant === 'comfort-helix') {
        // Variant 2 (Clinical Excellence): 3D Bio-Smile Wave Helix & Concentric Depth Spheres
        const scale = minDim * 0.24;
        const cx = width * 0.5 + px * 16;
        const cy = height * 0.5 + py * 12;
        const steps = 32;
        const strandA = [];
        const strandB = [];

        for (let i = 0; i <= steps; i++) {
          const t = (i / steps) * 4.8 - 2.4;
          const phase = t * 2.1 - elapsed * 1.45;
          const [ax, ay, az] = rotatePoint(t * 1.35, Math.sin(phase) * 0.65, Math.cos(phase) * 0.65, 0.25 - py * 0.3, px * 0.35, 0.08);
          const [bx, by, bz] = rotatePoint(t * 1.35, Math.sin(phase + Math.PI) * 0.65, Math.cos(phase + Math.PI) * 0.65, 0.25 - py * 0.3, px * 0.35, 0.08);
          strandA.push(project(ax, ay, az, cx, cy, scale));
          strandB.push(project(bx, by, bz, cx, cy, scale));
        }

        [strandA, strandB].forEach((strand, idx) => {
          ctx.beginPath();
          strand.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
          ctx.strokeStyle = idx === 0 ? 'rgba(56, 242, 209, 0.45)' : 'rgba(125, 211, 252, 0.38)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        });

        for (let i = 0; i <= steps; i += 2) {
          ctx.strokeStyle = 'rgba(167, 243, 208, 0.24)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(strandA[i].x, strandA[i].y);
          ctx.lineTo(strandB[i].x, strandB[i].y);
          ctx.stroke();

          ctx.fillStyle = 'rgba(224, 255, 249, 0.58)';
          ctx.beginPath();
          ctx.arc(strandA[i].x, strandA[i].y, 2.1 * strandA[i].depth, 0, Math.PI * 2);
          ctx.fill();
        }
        drawParticles(elapsed, px, py, '147, 197, 253');
      } else if (variant === 'philosophy-prism') {
        // Variant 3 (About Us Full Stage): Grand Nested Rotating 3D Octahedron Crystals, Orbital Halo & Perspective Matrix
        const cx = width * (isCompact ? 0.52 : 0.72) + px * 20;
        const cy = height * 0.44 + py * 14;
        const scale = minDim * (isCompact ? 0.25 : 0.27);

        const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 2.2);
        aura.addColorStop(0, 'rgba(56, 242, 209, 0.25)');
        aura.addColorStop(0.5, 'rgba(56, 189, 248, 0.08)');
        aura.addColorStop(1, 'rgba(6, 22, 40, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, scale * 2.2, 0, Math.PI * 2);
        ctx.fill();

        const octVerts = [[0, -1.4, 0], [1.15, 0, 0], [0, 0, 1.15], [-1.15, 0, 0], [0, 0, -1.15], [0, 1.4, 0]];
        const octEdges = [
          [0, 1], [0, 2], [0, 3], [0, 4],
          [5, 1], [5, 2], [5, 3], [5, 4],
          [1, 2], [2, 3], [3, 4], [4, 1]
        ];
        drawPolyhedron(octVerts, octEdges, cx, cy, scale, 0.32 - py * 0.3, elapsed * 0.55 + px * 0.4, elapsed * 0.2, '56, 242, 209', 1.5);
        const innerVerts = octVerts.map(([x, y, z]) => [x * 0.58, y * 0.58, z * 0.58]);
        drawPolyhedron(innerVerts, octEdges, cx, cy, scale, -0.4 + py * 0.2, -elapsed * 0.9, 0.3, '255, 255, 255', 1.25);

        drawRing3D(cx, cy, scale, 1.65, 1.1 - py * 0.2, elapsed * 0.4, 0.35, elapsed * 0.75, 'rgba(56, 242, 209, 0.45)', 1.4);
        drawRing3D(cx, cy, scale, 1.92, -0.85 + py * 0.2, -elapsed * 0.3, -0.45, -elapsed * 0.55, 'rgba(125, 211, 252, 0.36)', 1.3);

        // 3D Perspective floor grid lines
        ctx.strokeStyle = 'rgba(56, 242, 209, 0.16)';
        ctx.lineWidth = 1;
        for (let g = -5; g <= 5; g++) {
          const zShift = ((elapsed * 0.6) % 1) * 0.6;
          const p1 = project(g * 0.85, 1.68, -2.5 + zShift, width * 0.5, height * 0.54, minDim * 0.28);
          const p2 = project(g * 0.85, 1.68, 2.5 + zShift, width * 0.5, height * 0.54, minDim * 0.28);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
        drawParticles(elapsed, px, py);
      } else if (variant === 'doctors-constellation') {
        // Variant (Our Doctors Full Stage): Floating 3D Twin DNA Helix + Gyroscope Nucleus + Medical Constellation
        const cx = width * (isCompact ? 0.5 : 0.76) + px * 22;
        const cy = height * 0.46 + py * 16;
        const scale = minDim * (isCompact ? 0.23 : 0.26);

        const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 2.1);
        glow.addColorStop(0, 'rgba(56, 189, 248, 0.26)');
        glow.addColorStop(0.55, 'rgba(56, 242, 209, 0.12)');
        glow.addColorStop(1, 'rgba(6, 22, 40, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, scale * 2.1, 0, Math.PI * 2);
        ctx.fill();

        // Vertical Twin 3D DNA Helix Spine
        const steps = 28;
        const ptsA = [];
        const ptsB = [];
        for (let i = 0; i <= steps; i++) {
          const t = (i / steps) * 3.4 - 1.7;
          const ang = t * 2.8 + elapsed * 1.45;
          const [ax, ay, az] = rotatePoint(Math.cos(ang) * 0.78, t, Math.sin(ang) * 0.78, 0.18 - py * 0.25, px * 0.4, 0.12);
          const [bx, by, bz] = rotatePoint(Math.cos(ang + Math.PI) * 0.78, t, Math.sin(ang + Math.PI) * 0.78, 0.18 - py * 0.25, px * 0.4, 0.12);
          ptsA.push(project(ax, ay, az, cx, cy, scale));
          ptsB.push(project(bx, by, bz, cx, cy, scale));
        }
        [ptsA, ptsB].forEach((strand, idx) => {
          ctx.beginPath();
          strand.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
          ctx.strokeStyle = idx === 0 ? 'rgba(56, 242, 209, 0.68)' : 'rgba(125, 211, 252, 0.58)';
          ctx.lineWidth = 2;
          ctx.stroke();
        });
        for (let i = 0; i <= steps; i += 2) {
          ctx.strokeStyle = 'rgba(224, 255, 249, 0.28)';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(ptsA[i].x, ptsA[i].y);
          ctx.lineTo(ptsB[i].x, ptsB[i].y);
          ctx.stroke();

          ctx.fillStyle = 'rgba(224, 255, 249, 0.85)';
          ctx.beginPath();
          ctx.arc(ptsA[i].x, ptsA[i].y, 2.3 * ptsA[i].depth, 0, Math.PI * 2);
          ctx.fill();
        }

        // Gyroscope Rings + Electron Beacons
        [
          { tiltX: 1.05, tiltZ: 0.45, speed: 1.05, color: 'rgba(56, 242, 209, 0.44)' },
          { tiltX: -0.95, tiltZ: -0.5, speed: -0.82, color: 'rgba(125, 211, 252, 0.38)' }
        ].forEach((orb, idx) => {
          drawRing3D(cx, cy, scale, 1.58, orb.tiltX + py * 0.2, elapsed * 0.35 + px * 0.3, orb.tiltZ, elapsed * orb.speed, orb.color, 1.45);
          const a = elapsed * orb.speed + idx * 2.4;
          const [ex, ey, ez] = rotatePoint(Math.cos(a) * 1.58, 0, Math.sin(a) * 1.58, orb.tiltX + py * 0.2, elapsed * 0.35 + px * 0.3, orb.tiltZ);
          const ept = project(ex, ey, ez, cx, cy, scale);
          ctx.fillStyle = '#E0FFF9';
          ctx.beginPath();
          ctx.arc(ept.x, ept.y, 3.4 * ept.depth, 0, Math.PI * 2);
          ctx.fill();
        });
        drawParticles(elapsed, px, py, '125, 211, 252');
      } else if (variant === 'services-holomatrix') {
        // Variant (Dental Services Full Stage): Rotating 3D Geodesic Precision Sphere + Laser Scan Discs
        const cx = width * (isCompact ? 0.5 : 0.24) + px * 22;
        const cy = height * 0.46 + py * 14;
        const scale = minDim * (isCompact ? 0.25 : 0.28);

        const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 2.2);
        glow.addColorStop(0, 'rgba(56, 242, 209, 0.26)');
        glow.addColorStop(0.5, 'rgba(0, 168, 143, 0.12)');
        glow.addColorStop(1, 'rgba(6, 22, 40, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, scale * 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Multi-ring wireframe globe + tilted torus sweep
        for (let lat = -3; lat <= 3; lat++) {
          const yLat = lat * 0.32;
          const rad = Math.sqrt(Math.max(0.08, 1.35 - yLat * yLat));
          drawRing3D(cx, cy + yLat * scale * 0.72, scale, rad, 1.25 - py * 0.25, elapsed * 0.35 + px * 0.35, 0.15, elapsed * 0.65, lat === 0 ? 'rgba(56, 242, 209, 0.68)' : 'rgba(56, 242, 209, 0.3)', lat === 0 ? 1.8 : 1.15);
        }
        for (let lon = 0; lon < 4; lon++) {
          drawRing3D(cx, cy, scale, 1.16, 0.25 - py * 0.2, elapsed * 0.5 + (lon * Math.PI) / 4 + px * 0.3, 0.2, elapsed * 0.4, 'rgba(125, 211, 252, 0.34)', 1.2);
        }
        // Sweeping Vertical Diagnostic Ring
        const sweepY = Math.sin(elapsed * 1.25) * 1.05;
        drawRing3D(cx, cy + sweepY * scale * 0.78, scale, 1.48 - Math.abs(sweepY) * 0.2, 1.2, 0, 0, elapsed * 1.5, 'rgba(224, 255, 249, 0.8)', 2.0);
        drawParticles(elapsed, px, py, '167, 243, 208');
      } else if (variant === 'gallery-aperture') {
        // Variant (Gallery Full Stage): 3D Optical Aperture Blades + Floating Volumetric Viewport Frames
        const cx = width * (isCompact ? 0.5 : 0.74) + px * 20;
        const cy = height * 0.46 + py * 14;
        const scale = minDim * (isCompact ? 0.25 : 0.27);

        const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 2.15);
        glow.addColorStop(0, 'rgba(125, 211, 252, 0.24)');
        glow.addColorStop(0.5, 'rgba(56, 242, 209, 0.14)');
        glow.addColorStop(1, 'rgba(6, 22, 40, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, scale * 2.15, 0, Math.PI * 2);
        ctx.fill();

        // Floating 3D Tilted Viewport Planes
        [
          { size: 1.25, z: -0.35, col: 'rgba(56, 242, 209, 0.55)', spd: 0.45 },
          { size: 0.92, z: 0.25, col: 'rgba(125, 211, 252, 0.5)', spd: -0.6 },
          { size: 0.58, z: 0.65, col: 'rgba(255, 255, 255, 0.42)', spd: 0.8 }
        ].forEach((frame, idx) => {
          const fVerts = [
            [-frame.size, -frame.size * 0.68, frame.z],
            [frame.size, -frame.size * 0.68, frame.z],
            [frame.size, frame.size * 0.68, frame.z],
            [-frame.size, frame.size * 0.68, frame.z]
          ];
          const fEdges = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]];
          drawPolyhedron(fVerts, fEdges, cx, cy, scale, 0.22 - py * 0.3, Math.sin(elapsed * 0.5 + idx) * 0.45 + px * 0.4, elapsed * frame.spd * 0.25, idx === 0 ? '56, 242, 209' : '125, 211, 252', 1.45);
        });

        drawRing3D(cx, cy, scale, 1.72, 1.05 - py * 0.2, elapsed * 0.4, 0.3, elapsed * 0.9, 'rgba(56, 242, 209, 0.48)', 1.5);
        drawRing3D(cx, cy, scale, 1.98, -0.75 + py * 0.2, -elapsed * 0.35, -0.4, -elapsed * 0.65, 'rgba(255, 255, 255, 0.28)', 1.2);
        drawParticles(elapsed, px, py, '147, 197, 253');
      } else if (variant === 'contact-beacon') {
        // Variant (Contact Us Direct Lines Stage): 3D Telemetry Radar Beacon + Orbiting Signal Waves
        const cx = width * (isCompact ? 0.5 : 0.22) + px * 20;
        const cy = height * 0.48 + py * 14;
        const scale = minDim * (isCompact ? 0.24 : 0.26);

        const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 2.2);
        glow.addColorStop(0, 'rgba(56, 242, 209, 0.28)');
        glow.addColorStop(0.5, 'rgba(14, 165, 233, 0.12)');
        glow.addColorStop(1, 'rgba(6, 22, 40, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, scale * 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Diamond Signal Core
        const cVerts = [[0, -1.05, 0], [0.82, 0, 0], [0, 0, 0.82], [-0.82, 0, 0], [0, 0, -0.82], [0, 1.05, 0]];
        const cEdges = [[0, 1], [0, 2], [0, 3], [0, 4], [5, 1], [5, 2], [5, 3], [5, 4], [1, 2], [2, 3], [3, 4], [4, 1]];
        drawPolyhedron(cVerts, cEdges, cx, cy, scale, 0.28 - py * 0.3, elapsed * 0.8 + px * 0.45, 0.15, '56, 242, 209', 1.55);

        // Expanding 3D Radar Signal Rings
        for (let r = 0; r < 4; r++) {
          const ph = (elapsed * 0.52 + r * 0.25) % 1;
          const rad = 0.75 + ph * 1.45;
          const al = (1 - ph) * 0.65;
          drawRing3D(cx, cy, scale, rad, 1.15 - py * 0.2, elapsed * 0.3 + px * 0.25, 0.22 * r, elapsed * 0.7, `rgba(56, 242, 209, ${al.toFixed(2)})`, 1.65);
        }
        drawRing3D(cx, cy, scale, 1.65, -0.65 + py * 0.2, -elapsed * 0.45, 0.8, elapsed * 0.9, 'rgba(125, 211, 252, 0.45)', 1.35);
        drawParticles(elapsed, px, py, '167, 243, 208');
      } else if (variant === 'doctors-atom') {
        // Variant 4 (Doctors Directory): 3D Gyroscope Atom Orbitals + Rotating Cube Nucleus
        const cx = width * 0.82 + px * 20;
        const cy = height * 0.18 + py * 14;
        const scale = Math.min(width * 0.16, 125);
        const cubeVerts = [
          [-0.55, -0.55, -0.55], [0.55, -0.55, -0.55], [0.55, 0.55, -0.55], [-0.55, 0.55, -0.55],
          [-0.55, -0.55, 0.55], [0.55, -0.55, 0.55], [0.55, 0.55, 0.55], [-0.55, 0.55, 0.55]
        ];
        const cubeEdges = [
          [0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]
        ];
        drawPolyhedron(cubeVerts, cubeEdges, cx, cy, scale, elapsed * 0.5 - py * 0.4, elapsed * 0.75 + px * 0.4, 0.2, '56, 242, 209', 1.25);

        [
          { tiltX: 1.05, tiltZ: 0.45, speed: 1.15, color: 'rgba(56, 242, 209, 0.46)' },
          { tiltX: -1.05, tiltZ: -0.45, speed: -0.95, color: 'rgba(125, 211, 252, 0.42)' },
          { tiltX: 0.35, tiltZ: 1.35, speed: 0.8, color: 'rgba(255, 255, 255, 0.32)' }
        ].forEach((orb, idx) => {
          drawRing3D(cx, cy, scale, 1.55, orb.tiltX + py * 0.25, elapsed * 0.35 + px * 0.3, orb.tiltZ, elapsed * orb.speed, orb.color, 1.35);
          const a = elapsed * orb.speed + idx * 2.1;
          const [ex, ey, ez] = rotatePoint(Math.cos(a) * 1.55, 0, Math.sin(a) * 1.55, orb.tiltX + py * 0.25, elapsed * 0.35 + px * 0.3, orb.tiltZ);
          const ept = project(ex, ey, ez, cx, cy, scale);
          ctx.fillStyle = 'rgba(224, 255, 249, 0.88)';
          ctx.beginPath();
          ctx.arc(ept.x, ept.y, 3.2 * ept.depth, 0, Math.PI * 2);
          ctx.fill();
        });
        drawParticles(elapsed, px, py, '125, 211, 252');
      } else if (variant === 'medical-dna') {
        // Variant 5 (Home Medical Team): 3D Hexagonal Prism Lattice + Twin Vertical Orbitals
        const cx = width * 0.16 + px * 16;
        const cy = height * 0.42 + py * 12;
        const scale = minDim * 0.22;
        const hexVerts = [];
        const hexEdges = [];
        for (let ring = 0; ring < 2; ring++) {
          const y = ring === 0 ? -0.95 : 0.95;
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            hexVerts.push([Math.cos(a) * 0.95, y, Math.sin(a) * 0.95]);
            hexEdges.push([ring * 6 + i, ring * 6 + ((i + 1) % 6)]);
            if (ring === 1) hexEdges.push([i, 6 + i]);
          }
        }
        drawPolyhedron(hexVerts, hexEdges, cx, cy, scale, 0.35 - py * 0.3, elapsed * 0.55 + px * 0.4, elapsed * 0.18, '56, 242, 209', 1.3);
        drawRing3D(cx, cy, scale, 1.55, 0.65 + py * 0.2, elapsed * 0.6, 1.15, elapsed * 0.85, 'rgba(255, 255, 255, 0.36)', 1.25);
        drawRing3D(cx, cy, scale, 1.35, -0.75 + py * 0.2, -elapsed * 0.5, 0.45, -elapsed * 0.7, 'rgba(56, 242, 209, 0.42)', 1.25);
        drawParticles(elapsed, px, py, '167, 243, 208');
      } else if (variant === 'smile-arc') {
        // Modal Variant: Flowing 3D Parabolic Smile Arch + Floating Lattice Nodes
        const cx = width * 0.74 + px * 14;
        const cy = height * 0.5 + py * 10;
        const scale = minDim * 0.25;
        for (let layer = -2; layer <= 2; layer++) {
          ctx.beginPath();
          for (let s = 0; s <= 28; s++) {
            const x0 = (s / 28) * 2.8 - 1.4;
            const y0 = 0.48 * x0 * x0 - 0.55 + layer * 0.22 + Math.sin(elapsed * 2 + x0 * 2.5 + layer) * 0.1;
            const z0 = Math.cos(elapsed * 1.4 + s * 0.3) * 0.35 + layer * 0.25;
            const [rx1, ry1, rz1] = rotatePoint(x0, y0, z0, 0.2 - py * 0.3, Math.sin(elapsed * 0.5) * 0.45 + px * 0.4, 0.08);
            const pt = project(rx1, ry1, rz1, cx, cy, scale);
            if (s === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = layer === 0 ? 'rgba(56, 242, 209, 0.68)' : 'rgba(125, 211, 252, 0.34)';
          ctx.lineWidth = layer === 0 ? 1.8 : 1.1;
          ctx.stroke();
        }
        drawParticles(elapsed, px, py);
      } else if (variant === 'chrono-rings') {
        // Modal Variant: 3D Concentric Gimbal Precision Rings
        const cx = width * 0.75 + px * 14;
        const cy = height * 0.5 + py * 12;
        const scale = minDim * 0.24;
        for (let g = 0; g < 3; g++) {
          drawRing3D(
            cx,
            cy,
            scale,
            0.75 + g * 0.36,
            elapsed * (0.45 - g * 0.12) - py * 0.25,
            elapsed * (0.35 + g * 0.15) + px * 0.3,
            g * 0.7,
            elapsed * (0.9 - g * 0.25),
            g === 1 ? 'rgba(255, 255, 255, 0.48)' : 'rgba(56, 242, 209, 0.46)',
            1.4
          );
        }
        drawParticles(elapsed, px, py, '147, 197, 253');
      } else if (variant === 'treatments-cube') {
        // Variant (Home Specialized Treatments): Dual Rotating 3D Prism Diamonds + Cross Orbital Tracks
        const cx = width * 0.84 + px * 16;
        const cy = height * 0.28 + py * 12;
        const scale = minDim * 0.20;
        const prismVerts = [
          [0, -1.3, 0], [0.95, -0.45, 0.95], [0.95, -0.45, -0.95], [-0.95, -0.45, -0.95], [-0.95, -0.45, 0.95],
          [0.95, 0.45, 0.95], [0.95, 0.45, -0.95], [-0.95, 0.45, -0.95], [-0.95, 0.45, 0.95], [0, 1.3, 0]
        ];
        const prismEdges = [
          [0, 1], [0, 2], [0, 3], [0, 4],
          [1, 2], [2, 3], [3, 4], [4, 1],
          [1, 5], [2, 6], [3, 7], [4, 8],
          [5, 6], [6, 7], [7, 8], [8, 5],
          [9, 5], [9, 6], [9, 7], [9, 8]
        ];
        drawPolyhedron(prismVerts, prismEdges, cx, cy, scale, elapsed * 0.38 - py * 0.3, elapsed * 0.62 + px * 0.4, 0.25, '56, 242, 209', 1.35);
        drawRing3D(cx, cy, scale, 1.7, 1.25 - py * 0.2, elapsed * 0.35, -0.4, -elapsed * 0.9, 'rgba(255, 255, 255, 0.4)', 1.25);
        drawRing3D(cx, cy, scale, 1.45, -0.85 + py * 0.2, -elapsed * 0.3, 0.65, elapsed * 0.8, 'rgba(56, 242, 209, 0.46)', 1.35);
        drawParticles(elapsed, px, py, '167, 243, 208');
      } else if (variant === 'scanner-grid') {
        // Modal Variant A: 3D Sweeping Volumetric Scan Plane & Ribbed Arcs
        const cx = width * 0.72 + px * 14;
        const cy = height * 0.48 + py * 10;
        const scale = minDim * 0.26;
        for (let r = -2; r <= 2; r++) {
          drawRing3D(cx, cy + r * 22, scale * 0.9, 1.25 - Math.abs(r) * 0.14, 1.18 - py * 0.25, px * 0.35, elapsed * 0.25, elapsed * (0.7 + r * 0.15), 'rgba(56, 242, 209, 0.38)', 1.3);
        }
        const scanY = Math.sin(elapsed * 2.1) * 0.9;
        drawRing3D(cx, cy + scanY * scale * 0.75, scale, 1.38, 1.25, 0, 0, elapsed * 1.4, 'rgba(255, 255, 255, 0.7)', 1.8);
        drawParticles(elapsed, px, py);
      } else if (variant === 'laser-pulse') {
        // Modal Variant B: Concentric 3D Expanding Pulse Waves & Tilted Torus Rings
        const cx = width * 0.7 + px * 14;
        const cy = height * 0.48 + py * 12;
        const scale = minDim * 0.25;
        for (let i = 0; i < 4; i++) {
          const phase = ((elapsed * 0.65 + i * 0.25) % 1);
          const rad = 0.45 + phase * 1.45;
          const alpha = (1 - phase) * 0.65;
          drawRing3D(cx, cy, scale, rad, 1.05 - py * 0.3, elapsed * 0.4 + px * 0.3, 0.3 * i, elapsed * 0.8, `rgba(56, 242, 209, ${alpha.toFixed(2)})`, 1.6);
        }
        drawParticles(elapsed, px, py, '167, 243, 208');
      } else if (variant === 'implant-spiral') {
        // Modal Variant C: 3D Rotating Titanium Helix Cylinder
        const cx = width * 0.76 + px * 14;
        const cy = height * 0.5 + py * 12;
        const scale = minDim * 0.24;
        ctx.beginPath();
        const pts = 56;
        for (let i = 0; i <= pts; i++) {
          const t = i / pts;
          const a = t * Math.PI * 10 + elapsed * 1.8;
          const rad = 0.68 - t * 0.22;
          const y3 = (t - 0.5) * 2.3;
          const [rx1, ry1, rz1] = rotatePoint(Math.cos(a) * rad, y3, Math.sin(a) * rad, 0.35 - py * 0.3, elapsed * 0.4 + px * 0.4, 0.2);
          const pt = project(rx1, ry1, rz1, cx, cy, scale);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = 'rgba(56, 242, 209, 0.65)';
        ctx.lineWidth = 1.75;
        ctx.stroke();
        drawRing3D(cx, cy - scale * 0.65, scale, 0.9, 1.1, 0, 0, -elapsed * 1.2, 'rgba(255, 255, 255, 0.45)', 1.2);
        drawParticles(elapsed, px, py);
      } else if (variant === 'air-vortex') {
        // Modal Variant D: Ascending 3D Spiraling Air Vortex + UV Rings
        const cx = width * 0.73 + px * 14;
        const cy = height * 0.5 + py * 10;
        const scale = minDim * 0.24;
        for (let ring = 0; ring < 5; ring++) {
          const lift = ((elapsed * 0.45 + ring * 0.2) % 1);
          const yOff = (0.5 - lift) * height * 0.55;
          const alpha = Math.sin(lift * Math.PI) * 0.6;
          drawRing3D(cx, cy + yOff, scale, 0.75 + lift * 0.85, 1.22 - py * 0.2, 0, 0.15, elapsed * 1.5 + ring, `rgba(125, 211, 252, ${alpha.toFixed(2)})`, 1.45);
        }
        drawParticles(elapsed, px, py, '125, 211, 252');
      } else {
        // Modal Variant E (Chrono / Award / Sterile Lattice): Dual Counter-Rotating 3D Diamond Lattice
        const cx = width * 0.74 + px * 14;
        const cy = height * 0.48 + py * 12;
        const scale = minDim * 0.24;
        const verts = [
          [0, -1.2, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, 1.2, 0]
        ];
        const edgePairs = [[0, 1], [0, 2], [0, 3], [0, 4], [5, 1], [5, 2], [5, 3], [5, 4], [1, 2], [2, 3], [3, 4], [4, 1]];
        drawPolyhedron(verts, edgePairs, cx, cy, scale, 0.4 - py * 0.35, elapsed * 0.9 + px * 0.45, elapsed * 0.3, '56, 242, 209', 1.5);
        drawRing3D(cx, cy, scale, 1.45, 0.85, elapsed * 0.5, -0.4, -elapsed * 1.1, 'rgba(255, 255, 255, 0.4)', 1.25);
        drawParticles(elapsed, px, py);
      }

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
  }, [pointerRef, variant]);

  return <canvas ref={canvasRef} className="hero-3d-canvas" aria-hidden="true" />;
}
