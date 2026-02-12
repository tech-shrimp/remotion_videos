import { Composition } from 'remotion';
import { YearOfHorse } from './YearOfHorse';
import { TrigonometricAnimation } from './TrigonometricAnimation';
import { ConicalPendulum } from './ConicalPendulum';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="YearOfHorse"
        component={YearOfHorse}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TrigonometricAnimation"
        component={TrigonometricAnimation}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ConicalPendulum"
        component={ConicalPendulum}
        durationInFrames={1870}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
