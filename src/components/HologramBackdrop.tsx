import { useEffect, useRef } from 'react';

type StarPointCount = 4 | 5;

interface WireframeStar {
  rx: number;
  ry: number;
  size: number;
  points: StarPointCount;
  rotX: number;
  rotY: number;
  rotZ: number;
  speedX: number;
  speedY: number;
  speedZ: number;
  driftAmp: number;
  driftPhase: number;
  opacity: number;
}

interface StarParticle {
  rx: number;
  ry: number;
  radius: number;
  speedY: number;
  alpha: number;
  pulsePhase: number;
  isCrossStar: boolean;
}

interface HologramRing {
  rx: number;
  ry: number;
  radiusX: number;
  radiusY: number;
  tilt: number;
  opacity: number;
}

interface StarGeometry {
  vertices: [number, number, number][];
  edges: [number, number][];
}

function createStarGeometry(points: StarPointCount): StarGeometry {
  const vertices: [number, number, number][] = [];
  const edges: [number, number][] = [];

  const totalRing = points * 2;
  const outerRadius = 1;
  const innerRadius = points === 4 ? 0.28 : 0.43;
  const apexZ = points === 4 ? 0.34 : 0.38;

  for (let i = 0; i < totalRing; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    vertices.push([Math.cos(angle) * r, Math.sin(angle) * r, 0]);
  }

  // Front and back apex vertices for crisp 3D holographic depth
  const frontApexIdx = totalRing;
  const backApexIdx = totalRing + 1;
  vertices.push([0, 0, apexZ]);
  vertices.push([0, 0, -apexZ]);

  for (let i = 0; i < totalRing; i++) {
    const next = (i + 1) % totalRing;
    // Star perimeter outline
    edges.push([i, next]);
    // Facet ribs from front and back apexes
    edges.push([frontApexIdx, i]);
    edges.push([backApexIdx, i]);
  }

  return { vertices, edges };
}

const STAR_4_GEOMETRY = createStarGeometry(4);
const STAR_5_GEOMETRY = createStarGeometry(5);

// Subtle constellation segments connecting distant star dots on the left & right flanks
const CONSTELLATION_NODES: [number, number][] = [
  [0.07, 0.22],
  [0.14, 0.31],
  [0.09, 0.45],
  [0.18, 0.56],
  [0.83, 0.21],
  [0.91, 0.34],
  [0.86, 0.51],
  [0.93, 0.66],
];

const CONSTELLATION_LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [4, 5],
  [5, 6],
  [6, 7],
];

const SHOW_HOLOGRAM = false;

export function HologramBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!SHOW_HOLOGRAM) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const stars: WireframeStar[] = [
      // Right hero focal 5-point hologram star
      {
        rx: 0.88,
        ry: 0.27,
        size: 62,
        points: 5,
        rotX: 0.34,
        rotY: -0.45,
        rotZ: 0.12,
        speedX: 0.0022,
        speedY: 0.004,
        speedZ: 0.0012,
        driftAmp: 7,
        driftPhase: 0.4,
        opacity: 0.38,
      },
      // Left upper 4-point Centauri north star
      {
        rx: 0.11,
        ry: 0.3,
        size: 46,
        points: 4,
        rotX: -0.28,
        rotY: 0.52,
        rotZ: 0.08,
        speedX: 0.0026,
        speedY: -0.0036,
        speedZ: -0.001,
        driftAmp: 6,
        driftPhase: 1.5,
        opacity: 0.34,
      },
      // Bottom-left 5-point hologram star
      {
        rx: 0.09,
        ry: 0.78,
        size: 44,
        points: 5,
        rotX: 0.42,
        rotY: 0.38,
        rotZ: -0.2,
        speedX: -0.002,
        speedY: 0.0034,
        speedZ: 0.0014,
        driftAmp: 6,
        driftPhase: 2.9,
        opacity: 0.28,
      },
      // Bottom-right 4-point hologram star
      {
        rx: 0.84,
        ry: 0.76,
        size: 38,
        points: 4,
        rotX: 0.36,
        rotY: -0.5,
        rotZ: 0.16,
        speedX: 0.0024,
        speedY: 0.0032,
        speedZ: -0.0012,
        driftAmp: 5,
        driftPhase: 2.1,
        opacity: 0.3,
      },
      // Subtle mid-upper left small star
      {
        rx: 0.2,
        ry: 0.18,
        size: 24,
        points: 4,
        rotX: 0.2,
        rotY: 0.4,
        rotZ: 0.3,
        speedX: 0.003,
        speedY: -0.0028,
        speedZ: 0.0015,
        driftAmp: 4,
        driftPhase: 0.9,
        opacity: 0.24,
      },
    ];

    const rings: HologramRing[] = [
      { rx: 0.11, ry: 0.3, radiusX: 54, radiusY: 15, tilt: -0.18, opacity: 0.2 },
      { rx: 0.88, ry: 0.27, radiusX: 68, radiusY: 18, tilt: 0.2, opacity: 0.2 },
    ];

    const particles: StarParticle[] = Array.from({ length: 44 }, (_, i) => ({
      rx: ((i * 37 + 11) % 97) / 100,
      ry: ((i * 53 + 19) % 95) / 100,
      radius: i % 6 === 0 ? 2.2 : i % 3 === 0 ? 1.5 : 1.0,
      speedY: 0.00014 + (i % 5) * 0.00004,
      alpha: i % 6 === 0 ? 0.75 : i % 3 === 0 ? 0.5 : 0.32,
      pulsePhase: i * 0.65,
      isCrossStar: i % 4 === 0,
    }));

    let width = 0;
    let height = 0;
    let rafId = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const projectVertex = (
      v: [number, number, number],
      star: WireframeStar,
      sizeScaled: number,
      cx: number,
      cy: number
    ): [number, number] => {
      let [x, y, z] = v;

      // Rotate around X
      const cosX = Math.cos(star.rotX);
      const sinX = Math.sin(star.rotX);
      const y1 = y * cosX - z * sinX;
      const z1 = y * sinX + z * cosX;
      y = y1;
      z = z1;

      // Rotate around Y
      const cosY = Math.cos(star.rotY);
      const sinY = Math.sin(star.rotY);
      const x2 = x * cosY + z * sinY;
      const z2 = -x * sinY + z * cosY;
      x = x2;
      z = z2;

      // Rotate around Z
      const cosZ = Math.cos(star.rotZ);
      const sinZ = Math.sin(star.rotZ);
      const x3 = x * cosZ - y * sinZ;
      const y3 = x * sinZ + y * cosZ;
      x = x3;
      y = y3;

      const perspective = 4.2 / (4.2 + z * 0.65);
      return [cx + x * sizeScaled * perspective, cy + y * sizeScaled * perspective];
    };

    const drawSparkleStar = (
      x: number,
      y: number,
      arm: number,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);

      // Soft blue starlight halo
      ctx.beginPath();
      ctx.arc(0, 0, arm * 1.45, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59, 130, 246, ${(alpha * 0.22).toFixed(3)})`;
      ctx.fill();

      // 4-point star flare
      ctx.beginPath();
      ctx.moveTo(0, -arm);
      ctx.quadraticCurveTo(0, 0, arm, 0);
      ctx.quadraticCurveTo(0, 0, 0, arm);
      ctx.quadraticCurveTo(0, 0, -arm, 0);
      ctx.quadraticCurveTo(0, 0, 0, -arm);
      ctx.closePath();
      ctx.fillStyle = `rgba(191, 219, 254, ${alpha.toFixed(3)})`;
      ctx.fill();

      ctx.restore();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Faint holographic constellation lines on outer flanks
      ctx.beginPath();
      for (const [a, b] of CONSTELLATION_LINKS) {
        const [ax, ay] = CONSTELLATION_NODES[a];
        const [bx, by] = CONSTELLATION_NODES[b];
        ctx.moveTo(ax * width, ay * height);
        ctx.lineTo(bx * width, by * height);
      }
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.14)';
      ctx.lineWidth = 0.85;
      ctx.stroke();

      for (const [nx, ny] of CONSTELLATION_NODES) {
        drawSparkleStar(nx * width, ny * height, 4.2, 0.55);
      }

      // Draw twinkling blue starlight particles & mini 4-point sparkles
      for (const p of particles) {
        const px = p.rx * width;
        const py = p.ry * height;
        const pulse = prefersReducedMotion
          ? 1
          : 0.55 + 0.45 * Math.sin(time * 0.035 + p.pulsePhase);
        const alpha = p.alpha * pulse;

        if (p.isCrossStar) {
          drawSparkleStar(px, py, p.radius * 3.1, alpha);
        } else {
          ctx.beginPath();
          ctx.arc(px, py, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(147, 197, 253, ${alpha.toFixed(3)})`;
          ctx.fill();

          if (p.radius > 1.4) {
            ctx.beginPath();
            ctx.arc(px, py, p.radius * 3.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(59, 130, 246, ${(alpha * 0.22).toFixed(3)})`;
            ctx.fill();
          }
        }

        if (!prefersReducedMotion) {
          p.ry -= p.speedY;
          if (p.ry < -0.02) p.ry = 1.02;
        }
      }

      // Draw holographic orbital rings around main stars
      const ringScale = width < 640 ? 0.62 : 1;
      for (const ring of rings) {
        const cx = ring.rx * width;
        const cy = ring.ry * height;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ring.tilt);
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          ring.radiusX * ringScale,
          ring.radiusY * ringScale,
          0,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = `rgba(96, 165, 250, ${ring.opacity})`;
        ctx.lineWidth = 0.95;
        ctx.stroke();
        ctx.restore();
      }

      // Draw 3D wireframe hologram stars on left/right flanks
      const sizeScale = width < 640 ? 0.55 : width < 1024 ? 0.8 : 1;
      for (const star of stars) {
        const geometry = star.points === 4 ? STAR_4_GEOMETRY : STAR_5_GEOMETRY;
        const bobY = prefersReducedMotion
          ? 0
          : Math.sin(time * 0.015 + star.driftPhase) * star.driftAmp;
        const cx = star.rx * width;
        const cy = star.ry * height + bobY;
        const scaledSize = star.size * sizeScale;

        const projected = geometry.vertices.map((v) =>
          projectVertex(v, star, scaledSize, cx, cy)
        );

        // Soft holographic core glow inside star
        const coreGlow = ctx.createRadialGradient(
          cx,
          cy,
          0,
          cx,
          cy,
          scaledSize * 0.9
        );
        coreGlow.addColorStop(0, `rgba(96, 165, 250, ${(star.opacity * 0.28).toFixed(3)})`);
        coreGlow.addColorStop(1, 'rgba(37, 99, 235, 0)');
        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, scaledSize * 0.9, 0, Math.PI * 2);
        ctx.fill();

        // Facet wireframe lines
        ctx.beginPath();
        for (const [a, b] of geometry.edges) {
          ctx.moveTo(projected[a][0], projected[a][1]);
          ctx.lineTo(projected[b][0], projected[b][1]);
        }
        ctx.strokeStyle = `rgba(147, 197, 253, ${star.opacity})`;
        ctx.lineWidth = 1.05;
        ctx.stroke();

        // Glowing vertices at star tips
        for (let i = 0; i < star.points * 2; i += 2) {
          ctx.beginPath();
          ctx.arc(projected[i][0], projected[i][1], 1.7, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(219, 234, 254, ${Math.min(0.85, star.opacity + 0.35).toFixed(3)})`;
          ctx.fill();
        }

        if (!prefersReducedMotion) {
          star.rotX += star.speedX;
          star.rotY += star.speedY;
          star.rotZ += star.speedZ;
        }
      }
    };

    const tick = () => {
      time += 1;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    drawFrame();

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    const observer = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) drawFrame();
    });
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Deep cobalt ambient radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 62% at 50% 42%, rgba(37, 99, 235, 0.32) 0%, rgba(16, 44, 107, 0.16) 50%, rgba(6, 17, 38, 0) 100%)',
        }}
      />

      {SHOW_HOLOGRAM && (
        <>
          {/* Subtle holographic orbital curves instead of square grids */}
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 42%, transparent 24%, rgba(96, 165, 250, 0.14) 24.3%, transparent 24.6%), radial-gradient(circle at 50% 42%, transparent 42%, rgba(96, 165, 250, 0.1) 42.3%, transparent 42.6%)',
            }}
          />

          {/* Animated 3D Wireframe Hologram Stars & Starlight Particles */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
        </>
      )}
    </div>
  );
}

export function HologramPageBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <HologramBackdrop />
      </div>
    </div>
  );
}
