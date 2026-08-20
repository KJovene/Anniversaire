import { useMemo, type CSSProperties } from "react";
import FlowerIcon from "./FlowerIcon";

interface FlowerBurstProps {
  origin: { x: number; y: number };
}

const COLORS = [
  "#e88b8b",
  "#eab08a",
  "#e8cf8a",
  "#a8d8b0",
  "#8ad4c9",
  "#a8c2e0",
  "#b9b9e6",
  "#c9a8dc",
  "#e6a8c9",
  "#b9cfe6",
];
const PARTICLE_COUNT = 36;

interface Particle {
  key: number;
  dx: number;
  dy: number;
  rot: number;
  delay: number;
  size: number;
  color: string;
}

export default function FlowerBurst({ origin }: FlowerBurstProps) {
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => {
        const angle = (Math.PI * 2 * i) / PARTICLE_COUNT + (Math.random() - 0.5) * 0.6;
        const distance = 110 + Math.random() * 190;
        return {
          key: i,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance,
          rot: (Math.random() - 0.5) * 480,
          delay: Math.random() * 0.16,
          size: 16 + Math.random() * 20,
          color: COLORS[i % COLORS.length],
        };
      }),
    [],
  );

  return (
    <div
      className="pointer-events-none fixed z-30"
      style={{ left: origin.x, top: origin.y }}
    >
      <span className="burst-ring" />
      <span className="burst-ring burst-ring-delayed" />
      {particles.map((p) => (
        <FlowerIcon
          key={p.key}
          size={p.size}
          color={p.color}
          className="burst-particle"
          style={
            {
              "--dx": `${p.dx}px`,
              "--dy": `${p.dy}px`,
              "--rot": `${p.rot}deg`,
              animationDelay: `${p.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
