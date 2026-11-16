import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { BRAND_THEME, BrandOutro } from '../../shared';
import { TopHud } from './components/TopHud';
import { SABEEL_HIJR_CONFIG } from './config';
import { Scene1 } from './scenes/Scene1';
import { Scene2 } from './scenes/Scene2';
import { Scene3 } from './scenes/Scene3';
import { Scene4 } from './scenes/Scene4';

const SceneTransition = TransitionSeries.Transition as unknown as React.FC<
  Parameters<typeof TransitionSeries.Transition>[0]
>;

export const SabeelHijrMain: React.FC = () => {
  const { scenes, transitionFrames, audioSrc, audioDurationFrames } =
    SABEEL_HIJR_CONFIG;

  const t1Frame = scenes.scene1Frames - transitionFrames; // 837
  const t2Frame = t1Frame + scenes.scene2Frames - transitionFrames; // 1479
  const t3Frame = t2Frame + scenes.scene3Frames - transitionFrames; // 1830
  const t4Frame = t3Frame + scenes.scene4Frames - transitionFrames; // 2487

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: BRAND_THEME.colors.backgroundDark,
        position: 'relative',
      }}
    >
      {/* Mastered continuous Quran recitation (-14.0 LUFS, -1.5 dBFS peak, #بدون_موسيقى) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={1.0} />
      </Sequence>

      {/* Whisper-soft breath-pause transition air sweep so recitation remains sacred & clear */}
      {[t1Frame, t2Frame, t3Frame].map((startFrame) => (
        <Sequence key={startFrame} from={startFrame} durationInFrames={24}>
          <Audio src={BRAND_THEME.assets.sfx.whoosh} volume={0.07} />
        </Sequence>
      ))}
      <Sequence from={t4Frame} durationInFrames={26}>
        <Audio src={BRAND_THEME.assets.sfx.whoosh} volume={0.18} />
      </Sequence>

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.scene1Frames}>
          <Scene1 />
        </TransitionSeries.Sequence>

        <SceneTransition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.scene2Frames}>
          <Scene2 />
        </TransitionSeries.Sequence>

        <SceneTransition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.scene3Frames}>
          <Scene3 />
        </TransitionSeries.Sequence>

        <SceneTransition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.scene4Frames}>
          <Scene4 />
        </TransitionSeries.Sequence>

        <SceneTransition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.scene5Frames}>
          <BrandOutro
            subtitle={BRAND_THEME.tagline}
            handle={BRAND_THEME.handle}
            lightSweepFrame={16}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <TopHud />
    </div>
  );
};
