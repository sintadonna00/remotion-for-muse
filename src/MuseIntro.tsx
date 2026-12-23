import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type MuseIntroProps = {
  title: string;
  subtitle: string;
};

export const MuseIntro: React.FC<MuseIntroProps> = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const vertical = height > width;

  const titleIn = spring({
    frame,
    fps,
    config: {damping: 200},
    durationInFrames: 45,
  });
  const subtitleIn = spring({
    frame: frame - 18,
    fps,
    config: {damping: 200},
    durationInFrames: 45,
  });
  const lineIn = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [128, 149], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(120% 120% at 50% 0%, #2b3a67 0%, #141b33 55%, #0a0e1f 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          fontSize: vertical ? 210 : 260,
          fontWeight: 800,
          letterSpacing: 24,
          color: '#ffffff',
          transform: `translateY(${interpolate(titleIn, [0, 1], [60, 0])}px)`,
          opacity: titleIn,
        }}
      >
        {title}
      </div>
      <div
        style={{
          width: interpolate(lineIn, [0, 1], [0, vertical ? 420 : 560]),
          height: 6,
          borderRadius: 3,
          backgroundColor: '#ffc907',
          marginTop: 36,
          marginBottom: 36,
        }}
      />
      <div
        style={{
          fontSize: vertical ? 54 : 64,
          fontWeight: 500,
          letterSpacing: 6,
          color: '#c9d4f2',
          transform: `translateY(${interpolate(subtitleIn, [0, 1], [40, 0])}px)`,
          opacity: subtitleIn,
        }}
      >
        {subtitle}
      </div>
    </AbsoluteFill>
  );
};
