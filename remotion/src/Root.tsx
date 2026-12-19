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

import { SABEEL_HAET_ALSADD_CONFIG } from './projects/sabeel-haet-alsadd/config';
import { SabeelHaetAlsaddMain } from './projects/sabeel-haet-alsadd/Main';

import { SABEEL_HUKM_ALMUSIQA_V10_CONFIG } from './projects/sabeel-hukm-almusiqa-v10/config';
import { SabeelHukmAlmusiqaV10Main } from './projects/sabeel-hukm-almusiqa-v10/Main';

import { SABEEL_ANA_SANAATUK_CONFIG } from './projects/sabeel-ana-sanaatuk/config';
import { SabeelAnaSanaatukMain } from './projects/sabeel-ana-sanaatuk/Main';

import { SABEEL_UQDAT_ALHABL_CONFIG } from './projects/sabeel-uqdat-alhabl/config';
import { SabeelUqdatAlhablMain } from './projects/sabeel-uqdat-alhabl/Main';

import { SABEEL_WA_AYNA_ALLAH_CONFIG } from './projects/sabeel-wa-ayna-allah/config';
import { SabeelWaAynaAllahMain } from './projects/sabeel-wa-ayna-allah/Main';

import { SABEEL_TOOL_ALAMAL_CONFIG } from './projects/sabeel-tool-alamal/config';
import { SabeelToolAlamalMain } from './projects/sabeel-tool-alamal/Main';

import { SABEEL_HADITH_ALBITAQAH_CONFIG } from './projects/sabeel-hadith-albitaqah/config';
import { SabeelHadithAlbitaqahMain } from './projects/sabeel-hadith-albitaqah/Main';

import { SABEEL_LAW_SAHABA_JIBRILA_CONFIG } from './projects/sabeel-law-sahaba-jibrila/config';
import { SabeelLawSahabaJibrilaMain } from './projects/sabeel-law-sahaba-jibrila/Main';

import { SABEEL_LA_TANZURU_ARBAB_CONFIG } from './projects/sabeel-la-tanzuru-arbab/config';
import { SabeelLaTanzuruArbabMain } from './projects/sabeel-la-tanzuru-arbab/Main';

import { SABEEL_ARBAA_MAHABIS_CONFIG } from './projects/sabeel-arbaa-mahabis/config';
import { SabeelArbaaMahabisMain } from './projects/sabeel-arbaa-mahabis/Main';

import { SABEEL_ABU_AZIZA_CONFIG } from './projects/sabeel-abu-aziza/config';
import { SabeelAbuAzizaMain } from './projects/sabeel-abu-aziza/Main';

import { SABEEL_HADITHUHU_FIS_SAMA_CONFIG } from './projects/sabeel-hadithuhu-fis-sama/config';
import { SabeelHadithuhuFisSamaMain } from './projects/sabeel-hadithuhu-fis-sama/Main';

import { SABEEL_WADIYAYN_DHAHAB_CONFIG } from './projects/sabeel-wadiyayn-dhahab/config';
import { SabeelWadiyaynDhahabMain } from './projects/sabeel-wadiyayn-dhahab/Main';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={SABEEL_WADIYAYN_DHAHAB_CONFIG.slug}
        component={SabeelWadiyaynDhahabMain}
        durationInFrames={SABEEL_WADIYAYN_DHAHAB_CONFIG.totalDurationInFrames}
        fps={SABEEL_WADIYAYN_DHAHAB_CONFIG.fps}
        width={SABEEL_WADIYAYN_DHAHAB_CONFIG.width}
        height={SABEEL_WADIYAYN_DHAHAB_CONFIG.height}
      />
      <Composition
        id={SABEEL_HADITHUHU_FIS_SAMA_CONFIG.slug}
        component={SabeelHadithuhuFisSamaMain}
        durationInFrames={SABEEL_HADITHUHU_FIS_SAMA_CONFIG.totalDurationInFrames}
        fps={SABEEL_HADITHUHU_FIS_SAMA_CONFIG.fps}
        width={SABEEL_HADITHUHU_FIS_SAMA_CONFIG.width}
        height={SABEEL_HADITHUHU_FIS_SAMA_CONFIG.height}
      />
      <Composition
        id={SABEEL_ABU_AZIZA_CONFIG.slug}
        component={SabeelAbuAzizaMain}
        durationInFrames={SABEEL_ABU_AZIZA_CONFIG.totalDurationInFrames}
        fps={SABEEL_ABU_AZIZA_CONFIG.fps}
        width={SABEEL_ABU_AZIZA_CONFIG.width}
        height={SABEEL_ABU_AZIZA_CONFIG.height}
      />
      <Composition
        id={SABEEL_ARBAA_MAHABIS_CONFIG.slug}
        component={SabeelArbaaMahabisMain}
        durationInFrames={SABEEL_ARBAA_MAHABIS_CONFIG.totalDurationInFrames}
        fps={SABEEL_ARBAA_MAHABIS_CONFIG.fps}
        width={SABEEL_ARBAA_MAHABIS_CONFIG.width}
        height={SABEEL_ARBAA_MAHABIS_CONFIG.height}
      />
      <Composition
        id={SABEEL_LA_TANZURU_ARBAB_CONFIG.slug}
        component={SabeelLaTanzuruArbabMain}
        durationInFrames={SABEEL_LA_TANZURU_ARBAB_CONFIG.totalDurationInFrames}
        fps={SABEEL_LA_TANZURU_ARBAB_CONFIG.fps}
        width={SABEEL_LA_TANZURU_ARBAB_CONFIG.width}
        height={SABEEL_LA_TANZURU_ARBAB_CONFIG.height}
      />
      <Composition
        id={SABEEL_LAW_SAHABA_JIBRILA_CONFIG.slug}
        component={SabeelLawSahabaJibrilaMain}
        durationInFrames={SABEEL_LAW_SAHABA_JIBRILA_CONFIG.totalDurationInFrames}
        fps={SABEEL_LAW_SAHABA_JIBRILA_CONFIG.fps}
        width={SABEEL_LAW_SAHABA_JIBRILA_CONFIG.width}
        height={SABEEL_LAW_SAHABA_JIBRILA_CONFIG.height}
      />
      <Composition
        id={SABEEL_HADITH_ALBITAQAH_CONFIG.slug}
        component={SabeelHadithAlbitaqahMain}
        durationInFrames={SABEEL_HADITH_ALBITAQAH_CONFIG.totalDurationInFrames}
        fps={SABEEL_HADITH_ALBITAQAH_CONFIG.fps}
        width={SABEEL_HADITH_ALBITAQAH_CONFIG.width}
        height={SABEEL_HADITH_ALBITAQAH_CONFIG.height}
      />
      <Composition
        id={SABEEL_TOOL_ALAMAL_CONFIG.slug}
        component={SabeelToolAlamalMain}
        durationInFrames={SABEEL_TOOL_ALAMAL_CONFIG.totalDurationInFrames}
        fps={SABEEL_TOOL_ALAMAL_CONFIG.fps}
        width={SABEEL_TOOL_ALAMAL_CONFIG.width}
        height={SABEEL_TOOL_ALAMAL_CONFIG.height}
      />
      <Composition
        id={SABEEL_WA_AYNA_ALLAH_CONFIG.slug}
        component={SabeelWaAynaAllahMain}
        durationInFrames={SABEEL_WA_AYNA_ALLAH_CONFIG.totalDurationInFrames}
        fps={SABEEL_WA_AYNA_ALLAH_CONFIG.fps}
        width={SABEEL_WA_AYNA_ALLAH_CONFIG.width}
        height={SABEEL_WA_AYNA_ALLAH_CONFIG.height}
      />
      <Composition
        id={SABEEL_UQDAT_ALHABL_CONFIG.slug}
        component={SabeelUqdatAlhablMain}
        durationInFrames={SABEEL_UQDAT_ALHABL_CONFIG.totalDurationInFrames}
        fps={SABEEL_UQDAT_ALHABL_CONFIG.fps}
        width={SABEEL_UQDAT_ALHABL_CONFIG.width}
        height={SABEEL_UQDAT_ALHABL_CONFIG.height}
      />
      <Composition
        id={SABEEL_ANA_SANAATUK_CONFIG.slug}
        component={SabeelAnaSanaatukMain}
        durationInFrames={SABEEL_ANA_SANAATUK_CONFIG.totalDurationInFrames}
        fps={SABEEL_ANA_SANAATUK_CONFIG.fps}
        width={SABEEL_ANA_SANAATUK_CONFIG.width}
        height={SABEEL_ANA_SANAATUK_CONFIG.height}
      />
      <Composition
        id={SABEEL_HUKM_ALMUSIQA_V10_CONFIG.slug}
        component={SabeelHukmAlmusiqaV10Main}
        durationInFrames={SABEEL_HUKM_ALMUSIQA_V10_CONFIG.totalDurationInFrames}
        fps={SABEEL_HUKM_ALMUSIQA_V10_CONFIG.fps}
        width={SABEEL_HUKM_ALMUSIQA_V10_CONFIG.width}
        height={SABEEL_HUKM_ALMUSIQA_V10_CONFIG.height}
      />
      <Composition
        id={SABEEL_HAET_ALSADD_CONFIG.slug}
        component={SabeelHaetAlsaddMain}
        durationInFrames={SABEEL_HAET_ALSADD_CONFIG.totalDurationInFrames}
        fps={SABEEL_HAET_ALSADD_CONFIG.fps}
        width={SABEEL_HAET_ALSADD_CONFIG.width}
        height={SABEEL_HAET_ALSADD_CONFIG.height}
      />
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
