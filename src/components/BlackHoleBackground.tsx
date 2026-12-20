import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { DEFAULT_CONFIG } from '../data/blackHoleConfig';
import type { ThemeMode } from '../App';

interface BlackHoleBackgroundProps {
  theme: ThemeMode;
}

interface ParticleCoord {
  r: number;
  u: number;
  theta: number;
  planeOffset: number;
  isLensed: boolean;
  ox: number;
  oy: number;
  oz: number;
  vx: number;
  vy: number;
  vz: number;
}

interface HawkingPulse {
  origin: THREE.Vector3;
  radius: number;
  maxRadius: number;
  speed: number;
  force: number;
  width: number;
  mesh: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
}

interface HoleThemePalette {
  coreColor: string;
  colorInner: string;
  colorMid: string;
  colorOuter: string;
  blending: THREE.Blending;
}

function getThemePalette(isLight: boolean): HoleThemePalette {
  if (isLight) {
    return {
      coreColor: DEFAULT_CONFIG.whiteHoleCoreColor,
      colorInner: DEFAULT_CONFIG.whiteHoleColorInner,
      colorMid: DEFAULT_CONFIG.whiteHoleColorMid,
      colorOuter: DEFAULT_CONFIG.whiteHoleColorOuter,
      blending: THREE.NormalBlending,
    };
  }
  return {
    coreColor: DEFAULT_CONFIG.coreColor,
    colorInner: DEFAULT_CONFIG.colorInner,
    colorMid: DEFAULT_CONFIG.colorMid,
    colorOuter: DEFAULT_CONFIG.colorOuter,
    blending: THREE.AdditiveBlending,
  };
}

function createCircleTexture(): THREE.CanvasTexture | null {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.4, 'rgba(255, 255, 255, 0.9)');
  grad.addColorStop(0.75, 'rgba(255, 255, 255, 0.3)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  return new THREE.CanvasTexture(canvas);
}

function sampleColor(
  t: number,
  cInner: THREE.Color,
  cMid: THREE.Color,
  cOuter: THREE.Color,
  midStop: number
): THREE.Color {
  const clampedT = Math.min(1, Math.max(0, t));
  const stop = Math.min(0.99, Math.max(0.01, midStop));
  if (clampedT < stop) {
    return cInner.clone().lerp(cMid, clampedT / stop);
  }
  return cMid.clone().lerp(cOuter, (clampedT - stop) / (1 - stop));
}

function getPageScrollProgress(): number {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  if (scrollableHeight <= 0) return 0;
  return Math.min(1, Math.max(0, window.scrollY / scrollableHeight));
}

export function BlackHoleBackground({ theme }: BlackHoleBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const config = DEFAULT_CONFIG;
    const currentPalette = getThemePalette(theme === 'light');

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      config.cameraFov,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    const currentTarget = new THREE.Vector3(
      config.cameraTarget.x,
      config.cameraTarget.y,
      config.cameraTarget.z
    );

    let targetScrollProgress = getPageScrollProgress();
    let currentScrollProgress = targetScrollProgress;

    function applyCameraForScroll(progress: number) {
      const scrollOffset = progress * config.maxScrollDistance;
      camera.position.set(
        config.cameraPosition.x,
        config.cameraPosition.y - scrollOffset,
        config.cameraPosition.z
      );
      currentTarget.set(
        config.cameraTarget.x,
        config.cameraTarget.y - scrollOffset,
        config.cameraTarget.z
      );
      camera.lookAt(currentTarget);
    }

    applyCameraForScroll(currentScrollProgress);

    // 1. Central Event Horizon / White Hole Core
    const blackHoleGeo = new THREE.SphereGeometry(1, 64, 64);
    const blackHoleMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(currentPalette.coreColor),
    });
    const blackHole = new THREE.Mesh(blackHoleGeo, blackHoleMat);
    blackHole.scale.setScalar(config.blackHoleRadius);
    scene.add(blackHole);

    // 2. Shared Particle Material
    const circleTexture = createCircleTexture();
    const pMaterial = new THREE.PointsMaterial({
      size: config.particleSize,
      map: circleTexture,
      alphaTest: 0.001,
      vertexColors: true,
      transparent: true,
      opacity: config.particleOpacity,
      blending: currentPalette.blending,
      depthWrite: false,
    });

    function buildParticleLayer(
      count: number,
      innerR: number,
      outerR: number,
      thickness: number,
      radialPower: number,
      isLensed: boolean,
      palette: HoleThemePalette
    ) {
      const minR = Math.min(innerR, outerR);
      const maxR = Math.max(innerR, outerR);
      const span = Math.max(0.0001, maxR - minR);

      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const coords: ParticleCoord[] = [];

      const cInner = new THREE.Color(palette.colorInner);
      const cMid = new THREE.Color(palette.colorMid);
      const cOuter = new THREE.Color(palette.colorOuter);

      for (let i = 0; i < count; i++) {
        const u = Math.pow(Math.random(), radialPower);
        const r = minR + u * span;
        const theta = Math.random() * Math.PI * 2;
        const planeOffset = (Math.random() - 0.5) * thickness;

        let x: number;
        let y: number;
        let z: number;
        if (!isLensed) {
          x = r * Math.cos(theta);
          y = planeOffset;
          z = r * Math.sin(theta);
        } else {
          x = r * Math.cos(theta);
          y = r * Math.sin(theta);
          z = planeOffset;
        }

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        const col = sampleColor(u, cInner, cMid, cOuter, config.colorMidStop);
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;

        coords.push({
          r,
          u,
          theta,
          planeOffset,
          isLensed,
          ox: 0,
          oy: 0,
          oz: 0,
          vx: 0,
          vy: 0,
          vz: 0,
        });
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const points = new THREE.Points(geometry, pMaterial);
      return { points, coords };
    }

    const diskBuilt = buildParticleLayer(
      Math.round(config.diskCount),
      config.diskInnerRadius,
      config.diskOuterRadius,
      config.diskThickness,
      config.diskRadialPower,
      false,
      currentPalette
    );
    const lensedBuilt = buildParticleLayer(
      Math.round(config.lensedCount),
      config.lensedInnerRadius,
      config.lensedOuterRadius,
      config.lensedThickness,
      config.lensedRadialPower,
      true,
      currentPalette
    );

    const diskSystem = diskBuilt.points;
    const diskCoords = diskBuilt.coords;
    const lensedSystem = lensedBuilt.points;
    const lensedCoords = lensedBuilt.coords;

    scene.add(diskSystem);
    scene.add(lensedSystem);

    // 3. Interactive Physics — Passive Geodesic Perturbation & Hawking Pulse
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const planeXZ = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const planeXY = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const viewPlane = new THREE.Plane();
    const viewNormal = new THREE.Vector3();
    const hitXZ = new THREE.Vector3();
    const hitXY = new THREE.Vector3();
    const hitFallback = new THREE.Vector3();
    const pulseOriginTemp = new THREE.Vector3();

    let pointerActive = false;
    let lastClientX = 0;
    let lastClientY = 0;
    let hasHitXZ = false;
    let hasHitXY = false;
    let downX = 0;
    let downY = 0;
    let downTime = 0;

    const activePulses: HawkingPulse[] = [];
    const sharedPulseGeo = new THREE.RingGeometry(0.92, 1.0, 64);

    function updatePointerHits(clientX: number, clientY: number) {
      pointerNdc.x = (clientX / window.innerWidth) * 2 - 1;
      pointerNdc.y = -(clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(pointerNdc, camera);
      hasHitXZ = raycaster.ray.intersectPlane(planeXZ, hitXZ) !== null;
      hasHitXY = raycaster.ray.intersectPlane(planeXY, hitXY) !== null;

      camera.getWorldDirection(viewNormal);
      viewPlane.setFromNormalAndCoplanarPoint(viewNormal.negate(), currentTarget);
      raycaster.ray.intersectPlane(viewPlane, hitFallback);
    }

    function spawnHawkingPulse(origin: THREE.Vector3) {
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(currentPalette.colorInner),
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
        blending: currentPalette.blending,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(sharedPulseGeo, mat);
      ring.position.copy(origin);
      ring.scale.setScalar(0.05);
      ring.lookAt(camera.position);
      scene.add(ring);

      activePulses.push({
        origin: origin.clone(),
        radius: 0.05,
        maxRadius: config.pulseMaxRadius,
        speed: config.pulseSpeed,
        force: config.pulseForce,
        width: config.pulseWidth,
        mesh: ring,
      });
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = mediaQuery.matches;

    const handlePointerMove = (e: PointerEvent) => {
      pointerActive = true;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      updatePointerHits(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      pointerActive = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      downX = e.clientX;
      downY = e.clientY;
      downTime = performance.now();
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (e.button !== 0 || prefersReducedMotion) return;
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      const elapsed = performance.now() - downTime;
      if (dist < 6 && elapsed < 350) {
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        updatePointerHits(e.clientX, e.clientY);
        if (
          hasHitXZ &&
          hitXZ.length() < Math.max(config.diskOuterRadius * 1.4, 8)
        ) {
          pulseOriginTemp.copy(hitXZ);
        } else {
          pulseOriginTemp.copy(hitFallback);
        }
        spawnHawkingPulse(pulseOriginTemp);
      }
    };

    const handleScroll = () => {
      targetScrollProgress = getPageScrollProgress();
      if (prefersReducedMotion) {
        currentScrollProgress = targetScrollProgress;
        applyCameraForScroll(currentScrollProgress);
        renderer.render(scene, camera);
      }
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      targetScrollProgress = getPageScrollProgress();
      if (prefersReducedMotion) {
        currentScrollProgress = targetScrollProgress;
        applyCameraForScroll(currentScrollProgress);
        renderer.render(scene, camera);
      }
    };

    function updatePulses() {
      for (let i = activePulses.length - 1; i >= 0; i--) {
        const pulse = activePulses[i];
        pulse.radius += pulse.speed;
        pulse.mesh.scale.setScalar(pulse.radius);
        pulse.mesh.lookAt(camera.position);

        const life = 1 - pulse.radius / pulse.maxRadius;
        pulse.mesh.material.opacity = Math.max(0, life * 0.45);

        if (pulse.radius >= pulse.maxRadius) {
          scene.remove(pulse.mesh);
          pulse.mesh.material.dispose();
          activePulses.splice(i, 1);
        }
      }
    }

    function updateLayer(
      system: THREE.Points,
      coords: ParticleCoord[],
      speedMultiplier: number,
      hitPoint: THREE.Vector3,
      hasHit: boolean
    ) {
      if (coords.length === 0) return;
      const posAttr = system.geometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      const pRadius = config.perturbRadius;
      const pRadiusSq = pRadius * pRadius;
      const pForce = config.perturbForce;
      const recovery = config.perturbRecovery;
      const damping = 0.88;
      const doHover = pointerActive && hasHit && pForce > 0;
      const hx = doHover ? hitPoint.x : 0;
      const hy = doHover ? hitPoint.y : 0;
      const hz = doHover ? hitPoint.z : 0;
      const pulseCount = activePulses.length;

      for (let i = 0; i < coords.length; i++) {
        const p = coords[i];
        p.theta += (config.baseSpeed / Math.sqrt(p.r)) * speedMultiplier;

        const cosT = Math.cos(p.theta);
        const sinT = Math.sin(p.theta);

        let bx: number;
        let by: number;
        let bz: number;
        if (!p.isLensed) {
          bx = p.r * cosT;
          by = p.planeOffset;
          bz = p.r * sinT;
        } else {
          bx = p.r * cosT;
          by = p.r * sinT;
          bz = p.planeOffset;
        }

        // Spring-back toward unperturbed geodesic orbit
        p.vx += -p.ox * recovery;
        p.vy += -p.oy * recovery;
        p.vz += -p.oz * recovery;

        const cx = bx + p.ox;
        const cy = by + p.oy;
        const cz = bz + p.oz;

        // Pointer hover perturbation (radial push + frame-dragging swirl)
        if (doHover) {
          const dx = cx - hx;
          const dy = cy - hy;
          const dz = cz - hz;
          const distSq = dx * dx + dy * dy + dz * dz;
          if (distSq < pRadiusSq && distSq > 0.00001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / pRadius;
            const strength = falloff * falloff * pForce;
            const invD = 1 / dist;
            p.vx += dx * invD * strength;
            p.vy += dy * invD * strength;
            p.vz += dz * invD * strength;

            if (!p.isLensed) {
              p.vx += -sinT * strength * 0.45;
              p.vz += cosT * strength * 0.45;
            } else {
              p.vx += -sinT * strength * 0.45;
              p.vy += cosT * strength * 0.45;
            }
          }
        }

        // Expanding Hawking pulse waves
        for (let j = 0; j < pulseCount; j++) {
          const pulse = activePulses[j];
          const pdx = cx - pulse.origin.x;
          const pdy = cy - pulse.origin.y;
          const pdz = cz - pulse.origin.z;
          const pDist = Math.sqrt(pdx * pdx + pdy * pdy + pdz * pdz);
          const shellDiff = Math.abs(pDist - pulse.radius);
          if (shellDiff < pulse.width && pDist > 0.0001) {
            const life = 1 - pulse.radius / pulse.maxRadius;
            const shellFactor = 1 - shellDiff / pulse.width;
            const impulse = shellFactor * life * pulse.force;
            const invP = 1 / pDist;
            p.vx += pdx * invP * impulse;
            p.vy += pdy * invP * impulse;
            p.vz += pdz * invP * impulse;
          }
        }

        p.vx *= damping;
        p.vy *= damping;
        p.vz *= damping;

        p.ox += p.vx;
        p.oy += p.vy;
        p.oz += p.vz;

        arr[i * 3] = bx + p.ox;
        arr[i * 3 + 1] = by + p.oy;
        arr[i * 3 + 2] = bz + p.oz;
      }

      posAttr.needsUpdate = true;
    }

    let rafId = 0;
    const smoothness = Math.min(1, Math.max(0.01, config.scrollSmoothness));

    function animate() {
      if (prefersReducedMotion || document.hidden) {
        rafId = 0;
        return;
      }

      rafId = requestAnimationFrame(animate);

      const scrollDiff = targetScrollProgress - currentScrollProgress;
      if (Math.abs(scrollDiff) > 0.00005) {
        currentScrollProgress += scrollDiff * smoothness;
        applyCameraForScroll(currentScrollProgress);
        if (pointerActive) {
          updatePointerHits(lastClientX, lastClientY);
        }
      }

      updatePulses();
      updateLayer(diskSystem, diskCoords, config.diskSpeedMultiplier, hitXZ, hasHitXZ);
      updateLayer(
        lensedSystem,
        lensedCoords,
        config.lensedSpeedMultiplier,
        hitXY,
        hasHitXY
      );

      renderer.render(scene, camera);
    }

    const startLoopIfAllowed = () => {
      if (!prefersReducedMotion && !document.hidden && rafId === 0) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoopIfAllowed();
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        if (rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        currentScrollProgress = targetScrollProgress;
        applyCameraForScroll(currentScrollProgress);
        renderer.render(scene, camera);
      } else {
        startLoopIfAllowed();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    mediaQuery.addEventListener('change', handleMotionChange);

    // Always render initial frame; start continuous loop unless reduced motion is set
    renderer.render(scene, camera);
    startLoopIfAllowed();

    return () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      mediaQuery.removeEventListener('change', handleMotionChange);

      for (const pulse of activePulses) {
        scene.remove(pulse.mesh);
        pulse.mesh.material.dispose();
      }
      activePulses.length = 0;
      sharedPulseGeo.dispose();

      scene.remove(diskSystem);
      diskSystem.geometry.dispose();
      scene.remove(lensedSystem);
      lensedSystem.geometry.dispose();

      scene.remove(blackHole);
      blackHoleGeo.dispose();
      blackHoleMat.dispose();

      pMaterial.dispose();
      circleTexture?.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return <div ref={containerRef} className="blackhole-bg" aria-hidden="true" />;
}
