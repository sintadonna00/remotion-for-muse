import React from 'react';
import {Composition} from 'remotion';
import {MuseIntro} from './MuseIntro';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MuseIntro"
        component={MuseIntro}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: 'MUSE',
          subtitle: 'Remotion for Muse',
        }}
      />
      <Composition
        id="MuseShort"
        component={MuseIntro}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          title: 'MUSE',
          subtitle: 'Remotion for Muse',
        }}
      />
    </>
  );
};
