import { useCurrentFrame, interpolate, spring } from 'remotion';
import { HorseSVG } from './components/HorseSVG';
import { Fireworks } from './components/Fireworks';
import { Lanterns } from './components/Lanterns';

export const YearOfHorse: React.FC = () => {
  const frame = useCurrentFrame();

  const backgroundOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });

  const horseDelay = 30;
  const horseScale = spring({
    frame: frame - horseDelay,
    fps: 30,
    config: {
      damping: 15,
    },
    durationInFrames: 60,
  });

  const title1Frame = 90;
  const title1Opacity = interpolate(frame, [title1Frame, title1Frame + 30], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  const title1Y = interpolate(frame, [title1Frame, title1Frame + 30], [50, 0], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });

  const title2Frame = 150;
  const title2Opacity = interpolate(frame, [title2Frame, title2Frame + 30], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  const title2Y = interpolate(frame, [title2Frame, title2Frame + 30], [50, 0], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #7F1D1D 0%, #991B1B 50%, #DC2626 100%)',
        opacity: backgroundOpacity,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
      >
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: Math.random() * 10 + 5,
              height: Math.random() * 10 + 5,
              backgroundColor: ['#FCD34D', '#F59E0B', '#FBBF24'][Math.floor(Math.random() * 3)],
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.3 + Math.random() * 0.5,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <Lanterns />
      <Fireworks />

      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${horseScale})`,
        }}
      >
        <HorseSVG />
      </div>

      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          transform: `translate(-50%, ${title1Y}px)`,
          opacity: title1Opacity,
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: '80px',
            fontWeight: 'bold',
            color: '#FCD34D',
            textShadow: '4px 4px 8px rgba(0,0,0,0.5)',
            margin: 0,
            fontFamily: 'serif',
          }}
        >
          马年大吉
        </h1>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '50%',
          transform: `translate(-50%, ${-title2Y}px)`,
          opacity: title2Opacity,
          textAlign: 'center',
        }}
      >
        <h2
          style={{
            fontSize: '48px',
            fontWeight: 'bold',
            color: '#FEF3C7',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
            margin: 0,
            fontFamily: 'serif',
          }}
        >
          万事如意 心想事成
        </h2>
      </div>
    </div>
  );
};
