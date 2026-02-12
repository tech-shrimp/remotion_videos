import { useCurrentFrame, interpolate, Img } from 'remotion';
import { staticFile } from 'remotion';

export const HorseSVG: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 30], [0.8, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });

  return (
    <div
      style={{
        width: 400,
        height: 400,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transform: `scale(${scale})`,
        transformOrigin: 'center',
      }}
    >
      <Img
        src={staticFile('horse.png')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
      />
    </div>
  );
};
