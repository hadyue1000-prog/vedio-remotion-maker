import React from 'react';
import { Audio, Easing, Sequence, interpolate } from 'remotion';
import {
  BRAND_THEME,
  CinemaCameraShell,
  FlockOfBirds,
  GlowingSmartphone,
  GuidingLantern,
  LivingBalanceScales,
  LivingFlame,
  LivingPulsingHeart,
  LivingSeedToBlossom,
  LivingTearDrop,
  LockedRoomDoor,
  ModernSeatingFurniture,
  ModernWallClock,
  ModernWindowBlinds,
  ModernWorkDesk,
  NotificationSwarm,
  PrayerMatSanctuary,
  SculptedCompass,
  SculptedKeyAndLock,
  SculptedOpenMushaf,
  SculptedSilhouette,
  SnappyStingOutro,
  TopCornerSignature,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
} from '../../shared';
import { SABEEL_V7_SHOWCASE_CONFIG } from './config';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

/** Scene 1: Authentic Tailored Arabic Thobe Showcase (ZERO Superman Cape!) */
const Act01ThobeShowcase: React.FC = () => (
  <CinemaCameraShell
    sceneIndex={1}
    sceneStartSec={0}
    themeMode="dark"
    skyGradient="radial-gradient(ellipse at 50% 34%, #2B221B 0%, #161210 62%, #090706 100%)"
    horizonGlowColor="rgba(255, 224, 138, 0.24)"
    particleCount={22}
    renderScene={({ localSec }) => {
      const groundY = 1495;
      const walkPose = lerpV3Pose(V3_POSES.idle, V3_POSES.heartTouch, Math.min(1, localSec * 0.8));
      return {
        camera: { zoom: 1.0 + localSec * 0.025 },
        midground: (
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
            {/* Warm architectural sandstone floor */}
            <rect x="0" y={groundY - 40} width="1080" height="500" fill="#181310" />
            <line x1="0" y1={groundY - 40} x2="1080" y2={groundY - 40} stroke="#BA855E" strokeOpacity="0.28" strokeWidth="2" />

            {/* Subtle warm guiding lanterns overhead */}
            <GuidingLantern x={240} y={290} scale={1.15} swingDeg={Math.sin(localSec * 1.4) * 3} timeSec={localSec} />
            <GuidingLantern x={840} y={290} scale={1.15} swingDeg={-Math.sin(localSec * 1.4) * 3} timeSec={localSec} />

            {/* 1. Center Hero: Crisp Ivory Full-Length Arabic Thobe (NO cape, NO scarf!) */}
            <SculptedSilhouette
              pose={walkPose}
              x={540}
              y={groundY}
              groundY={groundY}
              scale={2.05}
              facing={1}
              thobePreset="ivory"
              headwear="none"
              innerHeartGlow={0.35}
              timeSec={localSec}
            />

            {/* 2. Left Figure: Sand Thobe + Neat Ghutra & Iqal in Humble Standing Du'a */}
            <SculptedSilhouette
              pose={V3_POSES.dhikrPalms}
              x={215}
              y={groundY - 12}
              groundY={groundY - 12}
              scale={1.55}
              facing={1}
              thobePreset="sand"
              headwear="ghutra"
              timeSec={localSec}
            />

            {/* 3. Right Figure: Charcoal Thobe + Taqiyah grounded in Sujood on Prayer Mat */}
            <PrayerMatSanctuary x={845} groundY={groundY + 6} scale={0.95} glow={0.75} />
            <SculptedSilhouette
              pose={V3_POSES.prostrationSujood}
              x={820}
              y={groundY + 4}
              groundY={groundY + 4}
              scale={1.45}
              facing={1}
              thobePreset="charcoal"
              headwear="taqiyah"
              timeSec={localSec}
            />
          </svg>
        ),
      };
    }}
  />
);

/** Scene 2: Living Pulsing Heart & Artisan Shapes Craftsmanship */
const Act02LivingArtisanShapes: React.FC = () => (
  <CinemaCameraShell
    sceneIndex={2}
    sceneStartSec={1.5}
    themeMode="dark"
    skyGradient="radial-gradient(ellipse at 50% 38%, #2A161A 0%, #140D0E 58%, #070506 100%)"
    horizonGlowColor="rgba(235, 92, 102, 0.22)"
    particleColor="#FFE49C"
    particleCount={26}
    renderScene={({ localSec }) => {
      const unlock = Easing.inOut(Easing.cubic)(Math.min(1, localSec / 1.3));
      const grow = Easing.out(Easing.cubic)(Math.min(1, 0.35 + localSec * 0.5));
      return {
        camera: { zoom: 1.0 + localSec * 0.02 },
        midground: (
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
            {/* Hero Centerpiece: Living Pulsing Sculptural Heart with Anatomical Crown & ECG Vital Wave */}
            <LivingPulsingHeart
              x={540}
              y={540}
              scale={2.2}
              state="alive"
              variant="anatomical"
              bpm={74}
              showVitalWave
              timeSec={localSec}
            />

            {/* Secondary Emotional Heart States Row: Wounded -> Healing -> Illuminated */}
            <LivingPulsingHeart x={225} y={930} scale={0.95} state="wounded" timeSec={localSec} />
            <LivingPulsingHeart x={540} y={930} scale={0.95} state="healing" timeSec={localSec} />
            <LivingPulsingHeart x={855} y={930} scale={0.95} state="illuminated" timeSec={localSec} />

            {/* Lower Artisan Props Showcase */}
            <SculptedOpenMushaf x={250} y={1285} scale={1.08} pageTurn={(localSec * 0.7) % 1} timeSec={localSec} />
            <LivingBalanceScales x={540} y={1265} scale={0.95} tiltDeg={-8 + localSec * 7} lightPan="right" timeSec={localSec} />
            <SculptedKeyAndLock x={845} y={1265} scale={0.95} unlockProgress={unlock} timeSec={localSec} />

            <LivingFlame x={195} y={1635} scale={1.1} timeSec={localSec} />
            <LivingTearDrop x={410} y={1565} scale={1.18} splashProgress={localSec > 1.05 ? (localSec - 1.05) / 0.45 : 0} timeSec={localSec} />
            <LivingSeedToBlossom x={645} groundY={1635} scale={1.05} growth={grow} timeSec={localSec} />
            <SculptedCompass x={865} y={1565} scale={0.95} lockProgress={Math.min(1, localSec * 0.8)} timeSec={localSec} />

            <FlockOfBirds originX={120} originY={410} progress={0.35 + localSec * 0.18} count={6} timeSec={localSec} />
          </svg>
        ),
      };
    }}
  />
);

/** Scene 3: Contemporary Real-Life Scenario — Late-Night Bedroom, Rain, Phone Distraction vs Prayer Mat */
const Act03ContemporaryNightRoom: React.FC = () => (
  <CinemaCameraShell
    sceneIndex={3}
    sceneStartSec={3.0}
    themeMode="cosmos"
    skyGradient="radial-gradient(ellipse at 32% 36%, #182640 0%, #0E1320 58%, #070910 100%)"
    horizonGlowColor="rgba(100, 181, 255, 0.22)"
    particleColor="#8CB6F0"
    particleCount={18}
    showLightShafts={false}
    renderScene={({ localSec }) => {
      const groundY = 1525;
      const pose = V3_POSES.phoneScrollSit;
      const heroX = 430;
      const heroScale = 1.75;
      const probe = computeV3Joints(pose, heroX, 0, heroScale, 1);
      const j = computeV3Joints(pose, heroX, groundY - probe.lowestY, heroScale, 1);

      return {
        camera: { zoom: 1.02 + localSec * 0.02 },
        midground: (
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
            {/* Bedroom wall & floor perspective */}
            <rect x="0" y={groundY - 60} width="1080" height="500" fill="#10131C" />
            <line x1="0" y1={groundY - 60} x2="1080" y2={groundY - 60} stroke="#3B4966" strokeOpacity="0.45" strokeWidth="2.5" />

            {/* Real-life apartment elements: Rainy window with blinds, Wall Clock, Locked Bedroom Door */}
            <ModernWindowBlinds x={285} y={660} width={310} height={390} mode="nightRain" timeSec={localSec} />
            <ModernWallClock x={620} y={535} scale={0.92} speedMultiplier={1} timeSec={localSec} />
            <LockedRoomDoor x={870} bottomY={groundY - 58} width={225} height={515} lockProgress={1} underLight={0.82} />

            {/* Grounded modern bed edge + Prayer mat waiting patiently on the bedroom floor */}
            <ModernSeatingFurniture x={365} groundY={groundY} variant="bed" scale={1.55} />
            <PrayerMatSanctuary x={770} groundY={groundY + 18} scale={0.95} glow={0.55} />

            {/* Hero in midnight Arabic Thobe sitting on bed edge scrolling smartphone */}
            <SculptedSilhouette
              pose={pose}
              x={heroX}
              y={groundY}
              groundY={groundY}
              scale={heroScale}
              facing={1}
              thobePreset="midnight"
              timeSec={localSec}
            />

            {/* Glowing smartphone casting cold blue light onto his bowed head + swarming notifications */}
            <GlowingSmartphone
              x={j.rHand.x + 18}
              y={j.rHand.y - 12}
              scale={1.35}
              rotateDeg={-30}
              screenGlow={1}
              glowFacing={-1}
              timeSec={localSec}
            />
            <NotificationSwarm centerX={j.head.x + 24} centerY={j.head.y - 30} intensity={0.92} timeSec={localSec} />
          </svg>
        ),
      };
    }}
  />
);

/** Scene 4: Contemporary Real-Life Scenario — Office Burnout & Fajr Dawn Awakening */
const Act04WorkToFajrDawn: React.FC = () => (
  <CinemaCameraShell
    sceneIndex={4}
    sceneStartSec={4.5}
    themeMode="dark"
    skyGradient="radial-gradient(ellipse at 72% 30%, #3E2A1B 0%, #1B1410 56%, #0C0908 100%)"
    horizonGlowColor="rgba(255, 224, 138, 0.34)"
    particleColor="#FFE49C"
    particleCount={24}
    renderScene={({ localSec }) => {
      const groundY = 1525;
      const reliefT = Easing.inOut(Easing.cubic)(
        interpolate(localSec, [0.35, 1.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      );
      const pose = lerpV3Pose(V3_POSES.deskWork, V3_POSES.seatedChair, reliefT);

      return {
        camera: { zoom: 1.0 + localSec * 0.025 },
        midground: (
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
            <rect x="0" y={groundY - 50} width="1080" height="500" fill="#17120F" />
            <line x1="0" y1={groundY - 50} x2="1080" y2={groundY - 50} stroke="#BA855E" strokeOpacity="0.38" strokeWidth="2.5" />

            {/* Warm Fajr Dawn streaming through office/home blinds */}
            <ModernWindowBlinds x={755} y={645} width={330} height={410} mode="dawnRays" timeSec={localSec} />
            <ModernWallClock x={280} y={565} scale={0.9} speedMultiplier={12} timeSec={localSec} />

            {/* Modern Office Chair + Desk with laptop, steaming coffee mug & desk lamp */}
            <ModernSeatingFurniture x={315} groundY={groundY} variant="chair" scale={1.55} />
            <SculptedSilhouette
              pose={pose}
              x={345}
              y={groundY}
              groundY={groundY}
              scale={1.82}
              facing={1}
              thobePreset="sand"
              innerHeartGlow={0.25 + reliefT * 0.55}
              timeSec={localSec}
            />
            <ModernWorkDesk x={650} groundY={groundY} scale={1.16} laptopGlow={1 - reliefT * 0.4} lampOn timeSec={localSec} />

            {/* Open Mushaf & Illuminated Living Heart rising peacefully in the dawn light */}
            <SculptedOpenMushaf x={250} y={970} scale={0.86} glowIntensity={0.65 + reliefT * 0.35} showStand timeSec={localSec} />
            <LivingPulsingHeart x={540} y={395} scale={1.12} state="illuminated" timeSec={localSec} />
          </svg>
        ),
      };
    }}
  />
);

export const SabeelV7ShowcaseMain: React.FC = () => {
  const { starts, scenes } = SABEEL_V7_SHOWCASE_CONFIG;

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: BRAND_THEME.colors.backgroundDark, position: 'relative' }}>
      {/* Expanded v7.0 Verified Halal Foley & Studio SFX demonstration */}
      <Sequence from={0} durationInFrames={45}>
        <Audio src={HALAL.awakeningDawnBreeze} volume={0.18} />
      </Sequence>
      <Sequence from={45} durationInFrames={45}>
        <Audio src={HALAL.heartbeatLivingPulse} volume={0.22} />
      </Sequence>
      <Sequence from={90} durationInFrames={45}>
        <Audio src={HALAL.rainWindowGlass} volume={0.18} />
      </Sequence>
      <Sequence from={90} durationInFrames={45}>
        <Audio src={HALAL.clockTickingSteady} volume={0.14} />
      </Sequence>
      <Sequence from={102} durationInFrames={15}>
        <Audio src={SFX.phoneNotify} volume={0.18} />
      </Sequence>
      <Sequence from={135} durationInFrames={45}>
        <Audio src={HALAL.dawnBirdsAwakening} volume={0.2} />
      </Sequence>

      <Sequence from={starts.s1} durationInFrames={scenes.s1Frames}>
        <Act01ThobeShowcase />
      </Sequence>
      <Sequence from={starts.s2} durationInFrames={scenes.s2Frames}>
        <Act02LivingArtisanShapes />
      </Sequence>
      <Sequence from={starts.s3} durationInFrames={scenes.s3Frames}>
        <Act03ContemporaryNightRoom />
      </Sequence>
      <Sequence from={starts.s4} durationInFrames={scenes.s4Frames}>
        <Act04WorkToFajrDawn />
      </Sequence>
      <Sequence from={starts.outro} durationInFrames={scenes.outroFrames}>
        <SnappyStingOutro />
      </Sequence>

      <TopCornerSignature top={136} outroStartFrame={starts.outro} />
    </div>
  );
};
