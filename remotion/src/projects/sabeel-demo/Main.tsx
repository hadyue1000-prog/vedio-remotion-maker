import React from 'react';
import { Audio, Sequence } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { BRAND_THEME, BrandOutro } from '../../shared';
import { SABEEL_DEMO_CONFIG } from './config';
import { Scene1 } from './scenes/Scene1';
import { Scene2 } from './scenes/Scene2';
import { Scene3 } from './scenes/Scene3';

// Keep runtime identity of TransitionSeries.Transition while satisfying @types/react@18.2 JSX return typing
const SceneTransition = TransitionSeries.Transition as unknown as React.FC<
  Parameters<typeof TransitionSeries.Transition>[0]
>;

export const SabeelDemoMain: React.FC = () => {
  const { scenes, transitionFrames } = SABEEL_DEMO_CONFIG;

  const t1Frame = scenes.scene1Frames - transitionFrames; // 165
  const t2Frame = t1Frame + scenes.scene2Frames - transitionFrames; // 390
  const t3Frame = t2Frame + scenes.scene3Frames - transitionFrames; // 570

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: BRAND_THEME.colors.backgroundDark }}>
      {/* Frame-synced transition whooshes */}
      {[t1Frame, t2Frame, t3Frame].map((startFrame) => (
        <Sequence key={startFrame} from={startFrame} durationInFrames={28}>
          <Audio src={BRAND_THEME.assets.sfx.whoosh} volume={0.25} />
        </Sequence>
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.scene1Frames}>
          <Scene1 />
        </TransitionSeries.Sequence>

        <SceneTransition
          presentation={slide({ direction: 'from-left' })}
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
          <BrandOutro
            subtitle={BRAND_THEME.tagline}
            handle={BRAND_THEME.handle}
            lightSweepFrame={16}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </div>
  );
};
