import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { BRAND_THEME, BrandOutro } from '../../shared';
import { TopHud } from './components/TopHud';
import { SABEEL_ILA_MATA_CONFIG } from './config';
import { Scene1 } from './scenes/Scene1';
import { Scene2 } from './scenes/Scene2';
import { Scene3 } from './scenes/Scene3';
import { Scene4 } from './scenes/Scene4';
import { Scene5 } from './scenes/Scene5';
import { Scene6 } from './scenes/Scene6';
import { Scene7 } from './scenes/Scene7';

const SceneTransition = TransitionSeries.Transition as unknown as React.FC<
  Parameters<typeof TransitionSeries.Transition>[0]
>;

export const SabeelIlaMataMain: React.FC = () => {
  const { scenes, transitionFrames, audioSrc, audioDurationFrames } =
    SABEEL_ILA_MATA_CONFIG;

  const t1Frame = scenes.scene1Frames - transitionFrames; // 216
  const t2Frame = t1Frame + scenes.scene2Frames - transitionFrames; // 501
  const t3Frame = t2Frame + scenes.scene3Frames - transitionFrames; // 783
  const t4Frame = t3Frame + scenes.scene4Frames - transitionFrames; // 1110
  const t5Frame = t4Frame + scenes.scene5Frames - transitionFrames; // 1422
  const t6Frame = t5Frame + scenes.scene6Frames - transitionFrames; // 1668
  const t7Frame = t6Frame + scenes.scene7Frames - transitionFrames; // 2100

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
      {/* Mastered Voice Sermon (-14.0 LUFS, -1.5 dBFS peak) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={1.0} />
      </Sequence>

      {/* Scene Transition Whoosh SFX */}
      {[t1Frame, t2Frame, t3Frame, t4Frame, t5Frame, t6Frame, t7Frame].map((startFrame) => (
        <Sequence key={`w-${startFrame}`} from={startFrame} durationInFrames={24}>
          <Audio src={BRAND_THEME.assets.sfx.whoosh} volume={0.1} />
        </Sequence>
      ))}

      {/* Second-Hemistich Visual Beat Pop SFX (Scenes 1, 2, 3, 5) */}
      {[72, 366, 660, 1269].map((popFrame) => (
        <Sequence key={`p-${popFrame}`} from={popFrame} durationInFrames={16}>
          <Audio src={BRAND_THEME.assets.sfx.pop} volume={0.11} />
        </Sequence>
      ))}

      {/* Dramatic Revelation Impact SFX (Scene 4 Black Heart, Scene 6 Scales, Scene 7 Parting) */}
      {[966, 1440, 1857].map((impactFrame) => (
        <Sequence key={`i-${impactFrame}`} from={impactFrame} durationInFrames={30}>
          <Audio src={BRAND_THEME.assets.sfx.impact} volume={0.14} />
        </Sequence>
      ))}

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
          <Scene5 />
        </TransitionSeries.Sequence>

        <SceneTransition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.scene6Frames}>
          <Scene6 />
        </TransitionSeries.Sequence>

        <SceneTransition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.scene7Frames}>
          <Scene7 />
        </TransitionSeries.Sequence>

        <SceneTransition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.scene8Frames}>
          <BrandOutro
            subtitle={BRAND_THEME.tagline}
            handle={BRAND_THEME.handle}
            lightSweepFrame={14}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <TopHud />
    </div>
  );
};
