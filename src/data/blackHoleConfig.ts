export interface Vector3Config {
  x: number;
  y: number;
  z: number;
}

export interface BlackHoleConfig {
  blackHoleRadius: number;
  diskCount: number;
  diskInnerRadius: number;
  diskOuterRadius: number;
  diskThickness: number;
  diskRadialPower: number;
  diskSpeedMultiplier: number;
  lensedCount: number;
  lensedInnerRadius: number;
  lensedOuterRadius: number;
  lensedThickness: number;
  lensedRadialPower: number;
  lensedSpeedMultiplier: number;
  baseSpeed: number;
  particleSize: number;
  particleOpacity: number;
  /** Dark mode ("Black Hole") colors */
  coreColor: string;
  colorInner: string;
  colorMid: string;
  colorOuter: string;
  colorMidStop: number;
  /** Light mode ("White Hole") colors */
  whiteHoleCoreColor: string;
  whiteHoleColorInner: string;
  whiteHoleColorMid: string;
  whiteHoleColorOuter: string;
  cameraFov: number;
  /** Starting camera position at scroll top */
  cameraPosition: Vector3Config;
  /** Starting camera look-at target at scroll top */
  cameraTarget: Vector3Config;
  /**
   * Maximum vertical world-unit distance the camera travels from top to bottom
   * of the page (positive = background scrolls upward; negative = downward; 0 = fixed).
   */
  maxScrollDistance: number;
  /** Smoothing factor (0 < value <= 1) for camera scroll interpolation */
  scrollSmoothness: number;
  /** Interactive Geodesic Perturbation (hover) */
  perturbRadius: number;
  perturbForce: number;
  perturbRecovery: number;
  /** Interactive Hawking Pulse (click) */
  pulseForce: number;
  pulseMaxRadius: number;
  pulseSpeed: number;
  pulseWidth: number;
}

// =============================================================================
// DEFAULT VARIABLES — Edit these values to tune the background appearance
// =============================================================================
export const DEFAULT_CONFIG: BlackHoleConfig = {
  blackHoleRadius: 0.5,
  diskCount: 16100,
  diskInnerRadius: 0.6,
  diskOuterRadius: 6.7,
  diskThickness: 0.1,
  diskRadialPower: 3.3,
  diskSpeedMultiplier: 0.05,
  lensedCount: 7800,
  lensedInnerRadius: 0.52,
  lensedOuterRadius: 0.88,
  lensedThickness: 0.09,
  lensedRadialPower: 5,
  lensedSpeedMultiplier: 0.1,
  baseSpeed: 0.005,
  particleSize: 0.022,
  particleOpacity: 0.85,
  coreColor: '#000000',
  colorInner: '#c494ff',
  colorMid: '#823bd8',
  colorOuter: '#3f1a7f',
  colorMidStop: 0.2,
  whiteHoleCoreColor: '#efddffff',
  whiteHoleColorInner: '#1b142f',
  whiteHoleColorMid: '#3b1d7a',
  whiteHoleColorOuter: '#8c73b8',
  cameraFov: 60,
  cameraPosition: {
    x: -0.4,
    y: 1.67,
    z: 5.35,
  },
  cameraTarget: {
    x: 0,
    y: -0.6,
    z: 0.29,
  },

  // Scroll-linked camera travel
  maxScrollDistance: 1,
  scrollSmoothness: 0.08,

  // Interactive Geodesic Perturbation (hover)
  perturbRadius: 0.5,
  perturbForce: 0.018,
  perturbRecovery: 0.01,
  pulseForce: 0.045,
  pulseMaxRadius: 1.5,
  pulseSpeed: 0.045,
  pulseWidth: 2,
};
