import {CSSProperties, useEffect, useMemo, useState} from 'react';

interface FallingFlowersProps {
  active: boolean;
  burstKey: number;
}

interface PetalSpec {
  id: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  rotation: number;
  opacity: number;
  colorHex: string;
  strokeHex: string;
  isBloom: boolean;
}

const FLOWER_PALETTE: {fill: string; stroke: string}[] = [
  {fill: '#B81D3A', stroke: '#8E142B'}, // red
  {fill: '#241118', stroke: '#4D1E34'}, // black
  {fill: '#FFFFFF', stroke: '#E4D2C3'}, // white
  {fill: '#F3C86A', stroke: '#C6952A'}, // gold
  {fill: '#2B6CB0', stroke: '#1D4F85'}, // blue
  {fill: '#F2C94C', stroke: '#C99F22'}, // yellow
  {fill: '#2E8B57', stroke: '#1F643E'}, // green
  {fill: '#FAF6F0', stroke: '#DFCFC0'}, // milk
];

function createPetals(count: number, prefix: string, burst: boolean): PetalSpec[] {
  return Array.from({length: count}, (_, i) => {
    const swatch = FLOWER_PALETTE[i % FLOWER_PALETTE.length];
    const seed = (i * 9301 + 49297 + (burst ? 7919 : 0)) % 233280;
    const rand = (offset: number) =>
      ((seed + offset * 1741) % 1000) / 1000;

    return {
      id: `${prefix}-${i}`,
      left: rand(1) * 98 + 1,
      size: burst ? 14 + rand(2) * 14 : 12 + rand(2) * 12,
      duration: burst ? 4.2 + rand(3) * 3.4 : 7.5 + rand(3) * 5.5,
      delay: burst ? rand(4) * 1.4 : -(rand(4) * 10),
      drift: (rand(5) - 0.5) * (burst ? 160 : 120),
      rotation: (rand(6) > 0.5 ? 1 : -1) * (200 + rand(7) * 280),
      opacity: 0.78 + rand(8) * 0.22,
      colorHex: swatch.fill,
      strokeHex: swatch.stroke,
      isBloom: i % 3 === 0,
    };
  });
}

function PetalShape({spec}: {spec: PetalSpec}) {
  if (spec.isBloom) {
    return (
      <svg
        width={spec.size}
        height={spec.size}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <g fill={spec.colorHex} stroke={spec.strokeHex} strokeWidth="0.9">
          <ellipse cx="14" cy="7" rx="4.5" ry="6" />
          <ellipse cx="14" cy="21" rx="4.5" ry="6" />
          <ellipse cx="7" cy="14" rx="6" ry="4.5" />
          <ellipse cx="21" cy="14" rx="6" ry="4.5" />
        </g>
        <circle cx="14" cy="14" r="3" fill="#F7DDA0" />
      </svg>
    );
  }

  return (
    <svg
      width={spec.size}
      height={spec.size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2C7.8 2 4 6.4 4 11.4C4 16.8 8.3 21.5 12 22C15.7 21.5 20 16.8 20 11.4C20 6.4 16.2 2 12 2Z"
        fill={spec.colorHex}
        stroke={spec.strokeHex}
        strokeWidth="1"
      />
    </svg>
  );
}

export function FallingFlowers({active, burstKey}: FallingFlowersProps) {
  const [ambientCount, setAmbientCount] = useState(56);
  const [burstPetals, setBurstPetals] = useState<PetalSpec[]>([]);

  useEffect(() => {
    const updateCount = () => {
      setAmbientCount(window.innerWidth >= 768 ? 88 : 56);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const ambientPetals = useMemo(
    () => createPetals(ambientCount, 'ambient', false),
    [ambientCount],
  );

  useEffect(() => {
    if (burstKey === 0) return;
    setBurstPetals(createPetals(110, `burst-${burstKey}`, true));
    const timer = window.setTimeout(() => {
      setBurstPetals([]);
    }, 9500);
    return () => window.clearTimeout(timer);
  }, [burstKey]);

  if (!active && burstPetals.length === 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden motion-reduce:hidden"
    >
      <style>{`
        @keyframes lovePetalFall {
          0% {
            transform: translate3d(0, -10vh, 0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: var(--petal-opacity);
          }
          88% {
            opacity: var(--petal-opacity);
          }
          100% {
            transform: translate3d(var(--petal-drift), 112vh, 0) rotate(var(--petal-rot));
            opacity: 0;
          }
        }
      `}</style>

      {active &&
        ambientPetals.map((spec) => (
          <div
            key={spec.id}
            style={
              {
                left: `${spec.left}%`,
                top: 0,
                '--petal-drift': `${spec.drift}px`,
                '--petal-rot': `${spec.rotation}deg`,
                '--petal-opacity': spec.opacity,
                animation: `lovePetalFall ${spec.duration}s linear ${spec.delay}s infinite`,
                willChange: 'transform, opacity',
              } as CSSProperties
            }
            className="absolute"
          >
            <PetalShape spec={spec} />
          </div>
        ))}

      {burstPetals.map((spec) => (
        <div
          key={spec.id}
          style={
            {
              left: `${spec.left}%`,
              top: 0,
              '--petal-drift': `${spec.drift}px`,
              '--petal-rot': `${spec.rotation}deg`,
              '--petal-opacity': spec.opacity,
              animation: `lovePetalFall ${spec.duration}s cubic-bezier(0.22, 0.61, 0.36, 1) ${spec.delay}s 1 forwards`,
              willChange: 'transform, opacity',
            } as React.CSSProperties
          }
          className="absolute"
        >
          <PetalShape spec={spec} />
        </div>
      ))}
    </div>
  );
}
