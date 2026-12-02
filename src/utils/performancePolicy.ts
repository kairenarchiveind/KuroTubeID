import {
  AnimationBudgetLevel,
  PerformanceMode,
  PerformanceTier,
  PreviewQualityLevel,
} from '../types';

export interface TierInputSignals {
  hardwareConcurrency: number | null;
  deviceMemoryGb: number | null;
  measuredFps: number | null;
  saveData: boolean;
  effectiveType: string | null;
  lowBattery: boolean;
}

/**
 * Pure classification helper exported for deterministic unit tests.
 */
export function evaluatePerformanceTier(signals: TierInputSignals): PerformanceTier {
  let score = 0;

  if (signals.hardwareConcurrency !== null) {
    if (signals.hardwareConcurrency >= 8) score += 2;
    else if (signals.hardwareConcurrency >= 4) score += 1;
    else score -= 1;
  }

  if (signals.deviceMemoryGb !== null) {
    if (signals.deviceMemoryGb >= 6) score += 2;
    else if (signals.deviceMemoryGb >= 3) score += 1;
    else score -= 1;
  }

  if (signals.measuredFps !== null) {
    if (signals.measuredFps < 44) score -= 2;
    else if (signals.measuredFps >= 55) score += 1;
  }

  if (signals.saveData || signals.effectiveType === '2g' || signals.effectiveType === 'slow-2g') {
    score -= 2;
  } else if (signals.effectiveType === '3g') {
    score -= 1;
  }

  if (signals.lowBattery) {
    score -= 1;
  }

  if (score <= 0) return 'low';
  if (score >= 3) return 'high';
  return 'mid';
}

export interface EffectsResolutionInput {
  tier: PerformanceTier;
  mode: PerformanceMode;
  degradationLevel: number;
  saveData: boolean;
  effectiveType: string | null;
  lowBattery: boolean;
  reducedMotion: boolean;
  prefetchEnabled: boolean;
}

export interface ResolvedEffects {
  enableAmbient: boolean;
  enableParticles: boolean;
  previewQuality: PreviewQualityLevel;
  maxDanmakuDensity: number;
  animationBudget: AnimationBudgetLevel;
  prefetchAllowed: boolean;
  activeReductions: string[];
}

/**
 * Pure policy resolution mapping tier, mode, watchdog degradation, and data-saving constraints
 * into runtime visual & prefetch budgets. Never alters video playback resolution or bitrate.
 */
export function resolvePerformanceEffects(input: EffectsResolutionInput): ResolvedEffects {
  const reductions: string[] = [];
  let enableAmbient = true;
  let enableParticles = true;
  let previewQuality: PreviewQualityLevel = 'full';
  let maxDanmakuDensity = 64;
  let animationBudget: AnimationBudgetLevel = 'full';
  let prefetchAllowed = input.prefetchEnabled;

  // Baseline from mode
  if (input.mode === 'battery_saver') {
    enableAmbient = false;
    enableParticles = false;
    previewQuality = 'sprite';
    maxDanmakuDensity = 24;
    animationBudget = 'minimal';
    prefetchAllowed = false;
    reductions.push('Mode Penghemat Baterai aktif (latar & partikel dimatikan, prefetch dijeda)');
  } else if (input.mode === 'smooth') {
    enableAmbient = input.tier === 'high';
    enableParticles = false;
    previewQuality = 'sprite';
    maxDanmakuDensity = 36;
    animationBudget = 'balanced';
    reductions.push('Mode Lancar mengutamakan 60 FPS dengan animasi ringkas');
  } else if (input.mode === 'max_quality') {
    // Max quality still obeys hardware safety bounds & data saver & reduced motion
    enableAmbient = true;
    enableParticles = !input.reducedMotion;
    previewQuality = input.saveData ? 'sprite' : 'full';
    maxDanmakuDensity = input.tier === 'low' ? 48 : 80;
    animationBudget = input.reducedMotion ? 'minimal' : 'full';
  } else {
    // Auto mode adapts cleanly to detected tier
    if (input.tier === 'low') {
      enableAmbient = false;
      enableParticles = false;
      previewQuality = 'sprite';
      maxDanmakuDensity = 26;
      animationBudget = 'balanced';
      reductions.push('Tier perangkat Rendah: ambient & partikel dinonaktifkan');
    } else if (input.tier === 'mid') {
      enableAmbient = true;
      enableParticles = true;
      previewQuality = 'sprite';
      maxDanmakuDensity = 48;
      animationBudget = 'full';
      reductions.push('Tier Menengah: pratinjau kartu memakai sprite ringan');
    }
  }

  // Apply FPS watchdog degradation steps (only visual effects, NEVER video quality)
  if (input.degradationLevel >= 1 && input.mode !== 'max_quality') {
    enableAmbient = false;
    enableParticles = false;
    if (previewQuality === 'full') previewQuality = 'sprite';
    maxDanmakuDensity = Math.min(maxDanmakuDensity, 32);
    reductions.push('FPS Watchdog Level 1: ambient, partikel & video hover diturunkan');
  }
  if (input.degradationLevel >= 2 && input.mode !== 'max_quality') {
    previewQuality = 'off';
    animationBudget = 'minimal';
    maxDanmakuDensity = Math.min(maxDanmakuDensity, 18);
    prefetchAllowed = false;
    reductions.push('FPS Watchdog Level 2: pratinjau & animasi kompleks diminimalkan');
  }

  // Respect Save-Data, slow network, low battery, and reduced motion regardless of mode
  if (input.saveData || input.effectiveType === '2g' || input.effectiveType === 'slow-2g') {
    prefetchAllowed = false;
    if (previewQuality === 'full') previewQuality = 'sprite';
    reductions.push('Save-Data / koneksi lambat terdeteksi: prefetch otomatis dihentikan');
  }

  if (input.lowBattery && input.mode === 'auto') {
    enableAmbient = false;
    enableParticles = false;
    prefetchAllowed = false;
    reductions.push('Baterai lemah (<20% tidak mengisi): efek berat & prefetch diturunkan');
  }

  if (input.reducedMotion) {
    animationBudget = 'minimal';
    enableParticles = false;
    reductions.push('Reduced Motion aktif: animasi disederhanakan');
  }

  return {
    enableAmbient,
    enableParticles,
    previewQuality,
    maxDanmakuDensity,
    animationBudget,
    prefetchAllowed,
    activeReductions: Array.from(new Set(reductions)),
  };
}
