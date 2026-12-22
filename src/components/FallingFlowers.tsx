import {useEffect, useRef} from 'react';

interface FallingFlowersProps {
  enabled: boolean;
  burstKey: number;
}

type FlowerColor =
  | 'red'
  | 'black'
  | 'white'
  | 'gold'
  | 'blue'
  | 'yellow'
  | 'green'
  | 'milk';
type ParticleShape = 'blossom' | 'petal' | 'heart';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  tilt: number;
  vTilt: number;
  color: FlowerColor;
  shape: ParticleShape;
  alpha: number;
  isBurst?: boolean;
}

const PALETTE: Record<
  FlowerColor,
  {fill: string; stroke: string; center: string}
> = {
  red: {fill: '#B81D3A', stroke: '#7D1025', center: '#F3C86A'},
  black: {fill: '#1F0E15', stroke: '#B8943A', center: '#D4A742'},
  white: {fill: '#FFFFFF', stroke: '#9E7883', center: '#D4A742'},
  gold: {fill: '#E0B83E', stroke: '#8A5A06', center: '#FFF8E1'},
  blue: {fill: '#2B6CB0', stroke: '#1A4575', center: '#F3C86A'},
  yellow: {fill: '#F2C94C', stroke: '#B0820A', center: '#FFF8E1'},
  green: {fill: '#2E8B57', stroke: '#1B5E3A', center: '#F7DDA0'},
  milk: {fill: '#FAF6F0', stroke: '#C8B9A6', center: '#E0B83E'},
};

const COLORS: FlowerColor[] = [
  'red',
  'black',
  'white',
  'gold',
  'blue',
  'yellow',
  'green',
  'milk',
];

function createParticle(
  width: number,
  height: number,
  spawnAtTop: boolean,
  isBurst = false,
): Particle {
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  const roll = Math.random();
  const shape: ParticleShape = isBurst
    ? roll < 0.38
      ? 'petal'
      : roll < 0.72
        ? 'blossom'
        : 'heart'
    : roll < 0.44
      ? 'petal'
      : roll < 0.78
        ? 'blossom'
        : 'heart';

  const size = isBurst ? 9 + Math.random() * 11 : 8 + Math.random() * 10;

  if (isBurst) {
    const cx = width * (0.25 + Math.random() * 0.5);
    const cy = height * (0.35 + Math.random() * 0.35);
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
    const speed = 2.5 + Math.random() * 5.2;
    return {
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      size,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.08,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.02 + Math.random() * 0.03,
      swayAmp: 0.5 + Math.random() * 0.9,
      tilt: Math.random() * Math.PI,
      vTilt: (Math.random() - 0.5) * 0.06,
      color,
      shape,
      alpha: 0.95,
      isBurst: true,
    };
  }

  return {
    x: Math.random() * width,
    y: spawnAtTop ? -25 - Math.random() * 80 : Math.random() * height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: 0.85 + Math.random() * 1.15,
    size,
    rotation: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.028,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.015 + Math.random() * 0.02,
    swayAmp: 0.45 + Math.random() * 0.85,
    tilt: Math.random() * Math.PI,
    vTilt: (Math.random() - 0.5) * 0.03,
    color,
    shape,
    alpha: 0.78 + Math.random() * 0.22,
  };
}

function drawBlossom(
  ctx: CanvasRenderingContext2D,
  size: number,
  palette: {fill: string; stroke: string; center: string},
) {
  const petalCount = 5;
  ctx.fillStyle = palette.fill;
  ctx.strokeStyle = palette.stroke;
  ctx.lineWidth = 0.85;

  for (let i = 0; i < petalCount; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / petalCount);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(
      -size * 0.45,
      -size * 0.35,
      -size * 0.5,
      -size * 0.95,
      0,
      -size,
    );
    ctx.bezierCurveTo(
      size * 0.5,
      -size * 0.95,
      size * 0.45,
      -size * 0.35,
      0,
      0,
    );
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.beginPath();
  ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
  ctx.fillStyle = palette.center;
  ctx.fill();
}

function drawPetal(
  ctx: CanvasRenderingContext2D,
  size: number,
  palette: {fill: string; stroke: string},
) {
  ctx.fillStyle = palette.fill;
  ctx.strokeStyle = palette.stroke;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.85);
  ctx.bezierCurveTo(
    size * 0.65,
    -size * 0.45,
    size * 0.65,
    size * 0.55,
    0,
    size * 0.85,
  );
  ctx.bezierCurveTo(
    -size * 0.65,
    size * 0.55,
    -size * 0.65,
    -size * 0.45,
    0,
    -size * 0.85,
  );
  ctx.fill();
  ctx.stroke();
}

function drawHeart(
  ctx: CanvasRenderingContext2D,
  size: number,
  palette: {fill: string; stroke: string},
) {
  const s = size * 0.72;
  ctx.fillStyle = palette.fill;
  ctx.strokeStyle = palette.stroke;
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(0, -s * 0.3, -s, -s * 0.3, -s, s * 0.25);
  ctx.bezierCurveTo(-s, s * 0.75, 0, s * 1.05, 0, s * 1.25);
  ctx.bezierCurveTo(0, s * 1.05, s, s * 0.75, s, s * 0.25);
  ctx.bezierCurveTo(s, -s * 0.3, 0, -s * 0.3, 0, s * 0.35);
  ctx.fill();
  ctx.stroke();
}

export function FallingFlowers({enabled, burstKey}: FallingFlowersProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const enabledRef = useRef(enabled);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    if (burstKey === 0) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    for (let i = 0; i < 110; i++) {
      particlesRef.current.push(createParticle(width, height, false, true));
    }
  }, [burstKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const baseCount = width < 768 ? 56 : 88;
    particlesRef.current = Array.from({length: baseCount}, () =>
      createParticle(width, height, false),
    );

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (enabledRef.current && !prefersReducedMotion) {
        const list = particlesRef.current;

        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.swayPhase += p.swaySpeed;
          p.rotation += p.vRot;
          p.tilt += p.vTilt;

          if (p.isBurst) {
            p.vy += 0.075;
            p.vx *= 0.99;
            p.x += p.vx + Math.sin(p.swayPhase) * 0.35;
            p.y += p.vy;
            p.alpha -= 0.0045;
            if (p.alpha <= 0 || p.y > height + 40) {
              list.splice(i, 1);
              continue;
            }
          } else {
            p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
            p.y += p.vy;

            if (p.y > height + 30) {
              const replacement = createParticle(width, height, true);
              list[i] = replacement;
            } else if (p.x < -30) {
              p.x = width + 20;
            } else if (p.x > width + 30) {
              p.x = -20;
            }
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          const scaleY = 0.55 + Math.abs(Math.cos(p.tilt)) * 0.45;
          ctx.scale(1, scaleY);
          ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));

          const palette = PALETTE[p.color];
          if (p.shape === 'blossom') {
            drawBlossom(ctx, p.size, palette);
          } else if (p.shape === 'heart') {
            drawHeart(ctx, p.size, palette);
          } else {
            drawPetal(ctx, p.size, palette);
          }
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
    />
  );
}
