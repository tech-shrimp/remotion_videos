import { useCurrentFrame, interpolate } from 'remotion';

interface LanternProps {
  x: number;
  delay: number;
}

const Lantern: React.FC<LanternProps> = ({ x, delay }) => {
  const frame = useCurrentFrame();
  const swingAngle = interpolate(
    Math.sin((frame - delay) * 0.05),
    [-1, 1],
    [-8, 8]
  );
  const opacity = interpolate(frame, [delay, delay + 30], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });

  return (
    <g
      style={{
        transform: `rotate(${swingAngle}deg)`,
        transformOrigin: `${x}px 0px`,
        opacity,
      }}
    >
      <line x1={x} y1={0} x2={x} y2={50} stroke="#D97706" strokeWidth="3" />

      <rect
        x={x - 30}
        y={50}
        width={60}
        height={20}
        rx={5}
        fill="#F59E0B"
      />

      <ellipse cx={x} cy={120} rx={50} ry={60} fill="#DC2626" />
      <ellipse cx={x} cy={120} rx={40} ry={50} fill="#EF4444" />

      <rect
        x={x - 50}
        y={65}
        width={100}
        height={15}
        fill="#FCD34D"
      />
      <rect
        x={x - 50}
        y={160}
        width={100}
        height={15}
        fill="#FCD34D"
      />

      <text
        x={x}
        y={130}
        textAnchor="middle"
        fill="#FCD34D"
        fontSize="36"
        fontWeight="bold"
        fontFamily="serif"
      >
        福
      </text>

      <g>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={x - 30 + i * 15}
            y={175}
            width={8}
            height={40}
            fill="#DC2626"
            rx={2}
          />
        ))}
      </g>
    </g>
  );
};

export const Lanterns: React.FC = () => {
  return (
    <svg width="1920" height="1080" style={{ position: 'absolute', top: 0, left: 0 }}>
      <Lantern x={200} delay={0} />
      <Lantern x={500} delay={15} />
      <Lantern x={800} delay={30} />
      <Lantern x={1120} delay={45} />
      <Lantern x={1420} delay={60} />
      <Lantern x={1720} delay={75} />
    </svg>
  );
};
