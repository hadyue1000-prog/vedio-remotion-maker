import React from 'react';
import { Composition } from 'remotion';
import { SABEEL_DEMO_CONFIG } from './projects/sabeel-demo/config';
import { SabeelDemoMain } from './projects/sabeel-demo/Main';
import { SABEEL_MAIDAH_32_CONFIG } from './projects/sabeel-maidah-32/config';
import { SabeelMaidah32Main } from './projects/sabeel-maidah-32/Main';
import { SABEEL_ILA_MATA_CONFIG } from './projects/sabeel-ila-mata-taasi/config';
import { SabeelIlaMataMain } from './projects/sabeel-ila-mata-taasi/Main';
import { SABEEL_HUD_NUH_CONFIG } from './projects/sabeel-hud-nuh/config';
import { SabeelHudNuhMain } from './projects/sabeel-hud-nuh/Main';
import { SABEEL_HIJR_CONFIG } from './projects/sabeel-hijr-49-52/config';
import { SabeelHijrMain } from './projects/sabeel-hijr-49-52/Main';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={SABEEL_DEMO_CONFIG.slug}
        component={SabeelDemoMain}
        durationInFrames={SABEEL_DEMO_CONFIG.totalDurationInFrames}
        fps={SABEEL_DEMO_CONFIG.fps}
        width={SABEEL_DEMO_CONFIG.width}
        height={SABEEL_DEMO_CONFIG.height}
      />
      <Composition
        id={SABEEL_MAIDAH_32_CONFIG.slug}
        component={SabeelMaidah32Main}
        durationInFrames={SABEEL_MAIDAH_32_CONFIG.totalDurationInFrames}
        fps={SABEEL_MAIDAH_32_CONFIG.fps}
        width={SABEEL_MAIDAH_32_CONFIG.width}
        height={SABEEL_MAIDAH_32_CONFIG.height}
      />
      <Composition
        id={SABEEL_ILA_MATA_CONFIG.slug}
        component={SabeelIlaMataMain}
        durationInFrames={SABEEL_ILA_MATA_CONFIG.totalDurationInFrames}
        fps={SABEEL_ILA_MATA_CONFIG.fps}
        width={SABEEL_ILA_MATA_CONFIG.width}
        height={SABEEL_ILA_MATA_CONFIG.height}
      />
      <Composition
        id={SABEEL_HUD_NUH_CONFIG.slug}
        component={SabeelHudNuhMain}
        durationInFrames={SABEEL_HUD_NUH_CONFIG.totalDurationInFrames}
        fps={SABEEL_HUD_NUH_CONFIG.fps}
        width={SABEEL_HUD_NUH_CONFIG.width}
        height={SABEEL_HUD_NUH_CONFIG.height}
      />
      <Composition
        id={SABEEL_HIJR_CONFIG.slug}
        component={SabeelHijrMain}
        durationInFrames={SABEEL_HIJR_CONFIG.totalDurationInFrames}
        fps={SABEEL_HIJR_CONFIG.fps}
        width={SABEEL_HIJR_CONFIG.width}
        height={SABEEL_HIJR_CONFIG.height}
      />
    </>
  );
};
