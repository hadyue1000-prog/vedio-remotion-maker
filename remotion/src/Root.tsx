import React from 'react';
import { Composition } from 'remotion';
import { SABEEL_ISTIGHFAR_CONFIG } from './projects/sabeel-idman-alistighfar/config';
import { SabeelIdmanAlistighfarMain } from './projects/sabeel-idman-alistighfar/Main';
import { SABEEL_OMNIYAH_CONFIG } from './projects/sabeel-fi-alomniyah/config';
import { SabeelFiAlomniyahMain } from './projects/sabeel-fi-alomniyah/Main';
import { SABEEL_TAHLU_CONFIG } from './projects/sabeel-falaytaka-tahlu/config';
import { SabeelFalaytakaTahluMain } from './projects/sabeel-falaytaka-tahlu/Main';
import { SABEEL_IRJAA_CONFIG } from './projects/sabeel-irjaa-wa-anta-hayy/config';
import { SabeelIrjaaWaAntaHayyMain } from './projects/sabeel-irjaa-wa-anta-hayy/Main';
import { SABEEL_TAIBAN_CONFIG } from './projects/sabeel-ataytuka-taiban/config';
import { SabeelAtaytukaTaibanMain } from './projects/sabeel-ataytuka-taiban/Main';
import { SABEEL_SITR_CONFIG } from './projects/sabeel-sitr-allah/config';
import { SabeelSitrAllahMain } from './projects/sabeel-sitr-allah/Main';
import { SABEEL_V7_SHOWCASE_CONFIG } from './projects/sabeel-v7-showcase/config';
import { SabeelV7ShowcaseMain } from './projects/sabeel-v7-showcase/Main';
import { SABEEL_SITR_V7_CONFIG } from './projects/sabeel-sitr-allah-v7/config';
import { SabeelSitrAllahV7Main } from './projects/sabeel-sitr-allah-v7/Main';
import { SABEEL_MASA_ALKHAYR_CONFIG } from './projects/sabeel-masa-alkhayr/config';
import { SabeelMasaAlkhayrMain } from './projects/sabeel-masa-alkhayr/Main';
import { SABEEL_FULUSAK_CONFIG } from './projects/sabeel-la-alfulus-fulusak/config';
import { SabeelLaAlfulusFulusakMain } from './projects/sabeel-la-alfulus-fulusak/Main';
import { SABEEL_AHL_ALBALAA_CONFIG } from './projects/sabeel-ahl-albalaa/config';
import { SabeelAhlAlbalaaMain } from './projects/sabeel-ahl-albalaa/Main';
import { SABEEL_GHAYAT_ALAAMAL_CONFIG } from './projects/sabeel-ghayat-alaamal/config';
import { SabeelGhayatAlaamalMain } from './projects/sabeel-ghayat-alaamal/Main';
import { SABEEL_WASWASAT_ALNAFS_CONFIG } from './projects/sabeel-waswasat-alnafs/config';
import { SabeelWaswasatAlnafsMain } from './projects/sabeel-waswasat-alnafs/Main';
import { SABEEL_ANNAHU_YARAK_CONFIG } from './projects/sabeel-annahu-yarak/config';
import { SabeelAnnahuYarakMain } from './projects/sabeel-annahu-yarak/Main';
import { SABEEL_HUKM_CONFIG } from './projects/sabeel-hukm-almusiqa/config';
import { SabeelHukmAlmusiqaMain } from './projects/sabeel-hukm-almusiqa/Main';

import { SABEEL_ANNAHU_YARAK_V10_CONFIG } from './projects/sabeel-annahu-yarak-v10/config';
import { SabeelAnnahuYarakV10Main } from './projects/sabeel-annahu-yarak-v10/Main';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={SABEEL_ANNAHU_YARAK_V10_CONFIG.slug}
        component={SabeelAnnahuYarakV10Main}
        durationInFrames={SABEEL_ANNAHU_YARAK_V10_CONFIG.totalDurationInFrames}
        fps={SABEEL_ANNAHU_YARAK_V10_CONFIG.fps}
        width={SABEEL_ANNAHU_YARAK_V10_CONFIG.width}
        height={SABEEL_ANNAHU_YARAK_V10_CONFIG.height}
      />
      {/* Archived Experiment (Hybrid Veo test — NOT part of canonical v10.0 Pure Visual SVG pipeline) */}
      <Composition
        id={SABEEL_HUKM_CONFIG.slug}
        component={SabeelHukmAlmusiqaMain}
        durationInFrames={SABEEL_HUKM_CONFIG.totalDurationInFrames}
        fps={SABEEL_HUKM_CONFIG.fps}
        width={SABEEL_HUKM_CONFIG.width}
        height={SABEEL_HUKM_CONFIG.height}
        defaultProps={{ showCaptions: false }}
      />
      <Composition
        id={SABEEL_HUKM_CONFIG.captionsSlug}
        component={SabeelHukmAlmusiqaMain}
        durationInFrames={SABEEL_HUKM_CONFIG.totalDurationInFrames}
        fps={SABEEL_HUKM_CONFIG.fps}
        width={SABEEL_HUKM_CONFIG.width}
        height={SABEEL_HUKM_CONFIG.height}
        defaultProps={{ showCaptions: true }}
      />
      <Composition
        id={SABEEL_ANNAHU_YARAK_CONFIG.slug}
        component={SabeelAnnahuYarakMain}
        durationInFrames={SABEEL_ANNAHU_YARAK_CONFIG.totalDurationInFrames}
        fps={SABEEL_ANNAHU_YARAK_CONFIG.fps}
        width={SABEEL_ANNAHU_YARAK_CONFIG.width}
        height={SABEEL_ANNAHU_YARAK_CONFIG.height}
      />
      <Composition
        id={SABEEL_WASWASAT_ALNAFS_CONFIG.slug}
        component={SabeelWaswasatAlnafsMain}
        durationInFrames={SABEEL_WASWASAT_ALNAFS_CONFIG.totalDurationInFrames}
        fps={SABEEL_WASWASAT_ALNAFS_CONFIG.fps}
        width={SABEEL_WASWASAT_ALNAFS_CONFIG.width}
        height={SABEEL_WASWASAT_ALNAFS_CONFIG.height}
      />
      <Composition
        id={SABEEL_GHAYAT_ALAAMAL_CONFIG.slug}
        component={SabeelGhayatAlaamalMain}
        durationInFrames={SABEEL_GHAYAT_ALAAMAL_CONFIG.totalDurationInFrames}
        fps={SABEEL_GHAYAT_ALAAMAL_CONFIG.fps}
        width={SABEEL_GHAYAT_ALAAMAL_CONFIG.width}
        height={SABEEL_GHAYAT_ALAAMAL_CONFIG.height}
      />
      <Composition
        id={SABEEL_AHL_ALBALAA_CONFIG.slug}
        component={SabeelAhlAlbalaaMain}
        durationInFrames={SABEEL_AHL_ALBALAA_CONFIG.totalDurationInFrames}
        fps={SABEEL_AHL_ALBALAA_CONFIG.fps}
        width={SABEEL_AHL_ALBALAA_CONFIG.width}
        height={SABEEL_AHL_ALBALAA_CONFIG.height}
      />
      <Composition
        id={SABEEL_FULUSAK_CONFIG.slug}
        component={SabeelLaAlfulusFulusakMain}
        durationInFrames={SABEEL_FULUSAK_CONFIG.totalDurationInFrames}
        fps={SABEEL_FULUSAK_CONFIG.fps}
        width={SABEEL_FULUSAK_CONFIG.width}
        height={SABEEL_FULUSAK_CONFIG.height}
      />
      <Composition
        id={SABEEL_MASA_ALKHAYR_CONFIG.slug}
        component={SabeelMasaAlkhayrMain}
        durationInFrames={SABEEL_MASA_ALKHAYR_CONFIG.totalDurationInFrames}
        fps={SABEEL_MASA_ALKHAYR_CONFIG.fps}
        width={SABEEL_MASA_ALKHAYR_CONFIG.width}
        height={SABEEL_MASA_ALKHAYR_CONFIG.height}
      />
      <Composition
        id={SABEEL_SITR_V7_CONFIG.slug}
        component={SabeelSitrAllahV7Main}
        durationInFrames={SABEEL_SITR_V7_CONFIG.totalDurationInFrames}
        fps={SABEEL_SITR_V7_CONFIG.fps}
        width={SABEEL_SITR_V7_CONFIG.width}
        height={SABEEL_SITR_V7_CONFIG.height}
      />
      <Composition
        id={SABEEL_V7_SHOWCASE_CONFIG.slug}
        component={SabeelV7ShowcaseMain}
        durationInFrames={SABEEL_V7_SHOWCASE_CONFIG.totalDurationInFrames}
        fps={SABEEL_V7_SHOWCASE_CONFIG.fps}
        width={SABEEL_V7_SHOWCASE_CONFIG.width}
        height={SABEEL_V7_SHOWCASE_CONFIG.height}
      />
      <Composition
        id={SABEEL_SITR_CONFIG.slug}
        component={SabeelSitrAllahMain}
        durationInFrames={SABEEL_SITR_CONFIG.totalDurationInFrames}
        fps={SABEEL_SITR_CONFIG.fps}
        width={SABEEL_SITR_CONFIG.width}
        height={SABEEL_SITR_CONFIG.height}
      />
      <Composition
        id={SABEEL_TAIBAN_CONFIG.slug}
        component={SabeelAtaytukaTaibanMain}
        durationInFrames={SABEEL_TAIBAN_CONFIG.totalDurationInFrames}
        fps={SABEEL_TAIBAN_CONFIG.fps}
        width={SABEEL_TAIBAN_CONFIG.width}
        height={SABEEL_TAIBAN_CONFIG.height}
      />
      <Composition
        id={SABEEL_IRJAA_CONFIG.slug}
        component={SabeelIrjaaWaAntaHayyMain}
        durationInFrames={SABEEL_IRJAA_CONFIG.totalDurationInFrames}
        fps={SABEEL_IRJAA_CONFIG.fps}
        width={SABEEL_IRJAA_CONFIG.width}
        height={SABEEL_IRJAA_CONFIG.height}
      />
      <Composition
        id={SABEEL_TAHLU_CONFIG.slug}
        component={SabeelFalaytakaTahluMain}
        durationInFrames={SABEEL_TAHLU_CONFIG.totalDurationInFrames}
        fps={SABEEL_TAHLU_CONFIG.fps}
        width={SABEEL_TAHLU_CONFIG.width}
        height={SABEEL_TAHLU_CONFIG.height}
      />
      <Composition
        id={SABEEL_OMNIYAH_CONFIG.slug}
        component={SabeelFiAlomniyahMain}
        durationInFrames={SABEEL_OMNIYAH_CONFIG.totalDurationInFrames}
        fps={SABEEL_OMNIYAH_CONFIG.fps}
        width={SABEEL_OMNIYAH_CONFIG.width}
        height={SABEEL_OMNIYAH_CONFIG.height}
      />
      <Composition
        id={SABEEL_ISTIGHFAR_CONFIG.slug}
        component={SabeelIdmanAlistighfarMain}
        durationInFrames={SABEEL_ISTIGHFAR_CONFIG.totalDurationInFrames}
        fps={SABEEL_ISTIGHFAR_CONFIG.fps}
        width={SABEEL_ISTIGHFAR_CONFIG.width}
        height={SABEEL_ISTIGHFAR_CONFIG.height}
      />
    </>
  );
};
