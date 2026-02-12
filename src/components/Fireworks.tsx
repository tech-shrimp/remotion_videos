import { useCurrentFrame, interpolate, spring } from 'remotion';

interface FireworkProps {
  x: number;
  y: number;
  delay: number;
  color: string;
}

export const Firework: React.FC<FireworkProps> = ({ x, y, delay, color }) => {
  const frame = useCurrentFrame();
  const progress = spring({
    frame: frame - delay,
    fps: 30,
    config: {
      damping: 200,
    },
    durationInFrames: 60,
  });

  const opacity = interpolate(progress, [0, 0.5, 1], [0, 1, 0]);
  const radius = interpolate(progress, [0, 1], [0, 150]);

  const particles = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  });

  if (frame < delay) return null;

  return (
    <g opacity={opacity}>
      {particles.map((p, i) => (
        <circle
          key={i}
          cx={x + p.x}
          cy={y + p.y}
          r={4}
          fill={color}
        />
      ))}
      <circle cx={x} cy={y} r={radius * 0.3} fill={color} opacity={0.3} />
    </g>
  );
};

export const Fireworks: React.FC = () => {
  return (
    <svg width="1920" height="1080" style={{ position: 'absolute', top: 0, left: 0 }}>
      <Firework x={200} y={150} delay={0} color="#EF4444" />
      <Firework x={1720} y={200} delay={30} color="#F59E0B" />
      <Firework x={960} y={100} delay={60} color="#10B981" />
      <Firework x={400} y={300} delay={90} color="#8B5CF6" />
      <Firework x={1520} y={250} delay={120} color="#EC4899" />
      <Firework x={600} y={180} delay={150} color="#EF4444" />
      <Firework x={1320} y={120} delay={180} color="#F59E0B" />
    </svg>
  );
};
