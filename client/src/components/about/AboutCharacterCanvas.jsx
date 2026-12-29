import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  VRMExpressionPresetName,
  VRMHumanBoneName,
  VRMLoaderPlugin,
  VRMUtils,
} from '@pixiv/three-vrm';
import { RefreshCw, Sparkles } from 'lucide-react';
import { siteMedia } from '../../config/siteMedia.js';
import {
  getPreloadedVrmBuffer,
  getPreloadedVrmPromise,
} from '../../utils/vrmPreloader.js';
import { useAboutPointer } from './AboutPointerContext.jsx';

/**
 * Exponential frame-rate independent damping helper.
 */
function damp(current, target, lambda, delta) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * delta));
}

/**
 * Safely dispose all geometries, materials, and textures in a Three.js object tree.
 */
function disposeObject3D(root) {
  if (!root) return;
  root.traverse((obj) => {
    if (obj.isMesh) {
      obj.geometry?.dispose();
      const materials = Array.isArray(obj.material)
        ? obj.material
        : [obj.material];
      materials.forEach((mat) => {
        if (!mat) return;
        Object.values(mat).forEach((val) => {
          if (val && typeof val === 'object' && val.isTexture) {
            val.dispose();
          }
        });
        mat.dispose();
      });
    }
  });
}

/**
 * AboutCharacterCanvas
 * Transparent WebGL Three.js + @pixiv/three-vrm upper-body character component
 * consuming the shared `#about-us` pointer store (`AboutPointerContext`).
 *
 * - Loads `/models/gsn-student.vrm` via GLTFLoader + VRMLoaderPlugin (with plain GLB
 *   compatibility and a graceful studio portrait fallback if missing/loading).
 * - Frames strictly on the upper body (chest/shoulders/head; legs out of frame).
 * - Consumes normalized (-1..1) pointer coordinates & active state from the shared store:
 *     • Eyes / LookAt: fastest damped 3D target tracking (clamped so pupils never clip)
 *     • Head & Neck: medium damped yaw/pitch split naturally across neck + head
 *     • Torso / Root: subtle damped lateral shift (position.x) + slight yaw/roll weight
 * - Idle breathing + natural blink loop calling `vrm.update(delta)` every frame.
 * - Studio lighting with soft rim light and GSN accents (#007A42 emerald & #273791 royal blue).
 * - Automatically disables cursor tracking on coarse/touch pointers or `prefers-reduced-motion`.
 */
export default function AboutCharacterCanvas({
  modelUrl = '/models/gsn-student.vrm',
  fallbackImage = siteMedia.hero.cutoutImage,
  heightClass = 'h-[320px] sm:h-[360px] lg:h-[380px]',
  className = '',
}) {
  const sharedPointer = useAboutPointer();
  const pointerStoreRef = sharedPointer?.pointerRef;
  const registerEyeAnchor = sharedPointer?.registerEyeAnchor;

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const fallbackImgRef = useRef(null);

  // Register character container so the Tethered Gaze Beam anchors to the character's eye-line
  useEffect(() => {
    if (!registerEyeAnchor) return undefined;
    registerEyeAnchor(containerRef.current);
    return () => registerEyeAnchor(null);
  }, [registerEyeAnchor]);

  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'error'
  const [loadProgress, setLoadProgress] = useState(0);
  const [errorReason, setErrorReason] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  // Subtle GPU parallax on the fallback portrait when .vrm/.glb is not loaded yet
  useEffect(() => {
    if (status !== 'error' || !pointerStoreRef) return undefined;

    let rafId = 0;
    let curX = 0;
    let curY = 0;
    let lastTime = performance.now();

    const tickFallback = (now) => {
      rafId = window.requestAnimationFrame(tickFallback);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const store = pointerStoreRef.current;
      const allow = Boolean(store?.enabled && store?.active);
      const tx = allow ? store.nx * 8 : 0;
      const ty = allow ? -store.ny * 5 : 0;

      curX = damp(curX, tx, 5, dt);
      curY = damp(curY, ty, 5, dt);

      if (fallbackImgRef.current) {
        fallbackImgRef.current.style.transform = `translate3d(${curX.toFixed(2)}px, ${(16 + curY).toFixed(2)}px, 0)`;
      }
    };

    rafId = window.requestAnimationFrame(tickFallback);
    return () => window.cancelAnimationFrame(rafId);
  }, [status, pointerStoreRef]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    let disposed = false;
    let rafId = 0;
    let isInView = true;
    let isTabVisible =
      typeof document === 'undefined'
        ? true
        : document.visibilityState === 'visible';

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');
    let prefersReducedMotion = reducedMotionQuery.matches;
    let isCoarsePointer = coarsePointerQuery.matches;

    const handleMediaChange = () => {
      prefersReducedMotion = reducedMotionQuery.matches;
      isCoarsePointer = coarsePointerQuery.matches;
    };

    reducedMotionQuery.addEventListener?.('change', handleMediaChange);
    coarsePointerQuery.addEventListener?.('change', handleMediaChange);

    // ------------------------------------------------------------------
    // 1. Transparent WebGL Renderer, Scene & Portrait Camera
    // ------------------------------------------------------------------
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        stencil: false,
        preserveDrawingBuffer: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setStatus('error');
      setErrorReason('WebGL is unavailable on this browser.');
      return () => {
        reducedMotionQuery.removeEventListener?.('change', handleMediaChange);
        coarsePointerQuery.removeEventListener?.('change', handleMediaChange);
      };
    }

    renderer.setClearColor(0x000000, 0);
    // Cap pixel ratio at 1.35x: razor-sharp on Retina while cutting fragment shader load ~45% during scroll
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();

    const initialW = Math.max(container.clientWidth, 1);
    const initialH = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(28, initialW / initialH, 0.1, 20);
    camera.position.set(0, 1.44, 1.38);
    camera.lookAt(0, 1.4, 0);
    renderer.setSize(initialW, initialH, false);

    // ------------------------------------------------------------------
    // 2. Soft Studio Lighting + GSN Accents (#007A42 & #273791)
    // ------------------------------------------------------------------
    const hemiLight = new THREE.HemisphereLight(0xf8fbff, 0xdce6e0, 0.95);
    hemiLight.position.set(0, 3, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.5);
    keyLight.position.set(1.35, 2.2, 2.4);
    scene.add(keyLight);

    const studioRimLight = new THREE.DirectionalLight(0xffffff, 0.85);
    studioRimLight.position.set(0, 2.35, -2.2);
    scene.add(studioRimLight);

    const emeraldRimLight = new THREE.PointLight(0x007a42, 2.1, 6.5, 1.6);
    emeraldRimLight.position.set(-1.65, 1.55, -0.85);
    scene.add(emeraldRimLight);

    const royalBlueRimLight = new THREE.PointLight(0x273791, 2.4, 6.5, 1.6);
    royalBlueRimLight.position.set(1.65, 1.42, -0.8);
    scene.add(royalBlueRimLight);

    const avatarRoot = new THREE.Group();
    scene.add(avatarRoot);

    const lookAtTarget = new THREE.Object3D();
    lookAtTarget.position.set(0, 1.48, 1.2);
    scene.add(lookAtTarget);

    // ------------------------------------------------------------------
    // 3. Rig & Damped Tracking State
    // ------------------------------------------------------------------
    let activeVrm = null;
    let activeFallbackScene = null;
    let baseRootY = 0;
    let lookAtBaseY = 1.48;
    let lookAtBaseZ = 1.2;

    const eyeState = { x: 0, y: 0 };
    const headState = { x: 0, y: 0 };
    const torsoState = { x: 0, y: 0 };

    let elapsed = 0;
    let blinkTimer = 1.8 + Math.random() * 2.2;
    let blinkProgress = -1;
    let pendingDoubleBlink = false;

    const baseArmPose = {
      leftUpperZ: -1.16,
      rightUpperZ: 1.16,
      leftUpperX: 0.06,
      rightUpperX: 0.06,
      leftLowerY: -0.14,
      rightLowerY: 0.14,
    };

    // ------------------------------------------------------------------
    // 4. Exact Centered Upper-Body Framing (Upper Chest to Hair Crown)
    // ------------------------------------------------------------------
    const frameUpperBody = (vrm, objectRoot) => {
      objectRoot.updateMatrixWorld(true);

      // Measure actual mesh bounding box for true hair crown height
      const box = new THREE.Box3().setFromObject(objectRoot);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      let headWorld = new THREE.Vector3(center.x, box.max.y - 0.2, center.z);
      let upperChestY = box.max.y - 0.42;

      if (vrm?.humanoid) {
        const headNode = vrm.humanoid.getNormalizedBoneNode(
          VRMHumanBoneName.Head
        );
        const upperChestNode =
          vrm.humanoid.getNormalizedBoneNode(VRMHumanBoneName.UpperChest) ||
          vrm.humanoid.getNormalizedBoneNode(VRMHumanBoneName.Chest) ||
          vrm.humanoid.getNormalizedBoneNode(VRMHumanBoneName.Spine);

        if (headNode) {
          headNode.getWorldPosition(headWorld);
        }
        if (upperChestNode) {
          const v = new THREE.Vector3();
          upperChestNode.getWorldPosition(v);
          upperChestY = v.y;
        }
      }

      // Explicitly center the model horizontally & depth-wise around the head axis
      objectRoot.position.x -= headWorld.x;
      objectRoot.position.z -= headWorld.z;
      objectRoot.updateMatrixWorld(true);

      const headY = headWorld.y;
      // True top of hair crown (avoid inflated bone/collider bounds above head + 0.25m)
      const rawCrownY = size.y > 0.01 ? box.max.y : headY + 0.22;
      const crownY = Math.min(Math.max(rawCrownY, headY + 0.2), headY + 0.26);

      // Bold portrait band: 2.5cm clean headroom above crown down to upper chest
      const topY = crownY + 0.025;
      const bottomY = Math.min(upperChestY + 0.01, headY - 0.19);
      const visibleHeight = Math.max(0.37, topY - bottomY);
      const focusY = (topY + bottomY) * 0.5;

      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      const aspectBoost = camera.aspect < 0.85 ? 0.85 / Math.max(camera.aspect, 0.5) : 1;
      const camZ = THREE.MathUtils.clamp(
        (visibleHeight / (2 * Math.tan(fovRad / 2))) * aspectBoost,
        0.68,
        1.18
      );

      camera.position.set(0, focusY, camZ);
      camera.lookAt(0, focusY, 0);

      emeraldRimLight.position.set(-1.55, focusY + 0.08, -0.8);
      royalBlueRimLight.position.set(1.55, focusY - 0.02, -0.75);

      lookAtBaseY = headY + 0.04;
      lookAtBaseZ = Math.max(0.9, camZ * 0.9);
      lookAtTarget.position.set(0, lookAtBaseY, lookAtBaseZ);
    };

    // ------------------------------------------------------------------
    // 5. Load VRM / GLB via shared preloaded buffer or GLTFLoader fallback
    // ------------------------------------------------------------------
    setStatus('loading');
    setLoadProgress(0);
    setErrorReason('');

    const loader = new GLTFLoader();
    loader.register((parser) => new VRMLoaderPlugin(parser));

    const handleParsedGltf = (gltf) => {
      if (disposed) {
        if (gltf.userData.vrm) {
          VRMUtils.deepDispose(gltf.userData.vrm.scene);
        } else {
          disposeObject3D(gltf.scene);
        }
        return;
      }

      const vrm = gltf.userData.vrm;

      if (vrm) {
        VRMUtils.removeUnnecessaryVertices(gltf.scene);
        VRMUtils.combineSkeletons(gltf.scene);
        VRMUtils.rotateVRM0(vrm);

        vrm.scene.traverse((obj) => {
          if (obj.isMesh || obj.isSkinnedMesh) {
            obj.frustumCulled = false;
          }
        });

        const leftUpperArm = vrm.humanoid?.getNormalizedBoneNode(
          VRMHumanBoneName.LeftUpperArm
        );
        const rightUpperArm = vrm.humanoid?.getNormalizedBoneNode(
          VRMHumanBoneName.RightUpperArm
        );
        const leftLowerArm = vrm.humanoid?.getNormalizedBoneNode(
          VRMHumanBoneName.LeftLowerArm
        );
        const rightLowerArm = vrm.humanoid?.getNormalizedBoneNode(
          VRMHumanBoneName.RightLowerArm
        );

        if (leftUpperArm) {
          leftUpperArm.rotation.z = baseArmPose.leftUpperZ;
          leftUpperArm.rotation.x = baseArmPose.leftUpperX;
        }
        if (rightUpperArm) {
          rightUpperArm.rotation.z = baseArmPose.rightUpperZ;
          rightUpperArm.rotation.x = baseArmPose.rightUpperX;
        }
        if (leftLowerArm) leftLowerArm.rotation.y = baseArmPose.leftLowerY;
        if (rightLowerArm) rightLowerArm.rotation.y = baseArmPose.rightLowerY;

        if (vrm.expressionManager) {
          vrm.expressionManager.setValue(VRMExpressionPresetName.Happy, 0.12);
        }

        if (vrm.lookAt) {
          vrm.lookAt.target = lookAtTarget;
        }

        activeVrm = vrm;
        avatarRoot.add(vrm.scene);
        baseRootY = avatarRoot.position.y;

        vrm.update(0);
        frameUpperBody(vrm, vrm.scene);
      } else {
        gltf.scene.traverse((obj) => {
          if (obj.isMesh) obj.frustumCulled = false;
        });
        activeFallbackScene = gltf.scene;
        avatarRoot.add(gltf.scene);
        baseRootY = avatarRoot.position.y;
        frameUpperBody(null, gltf.scene);
      }

      setStatus('ready');
      renderer.render(scene, camera);
    };

    const handleLoadError = (err) => {
      if (disposed) return;
      setStatus('error');
      setErrorReason(
        err?.message || `Could not load character model from ${modelUrl}`
      );
    };

    const loadFromNetwork = () => {
      loader.load(
        modelUrl,
        handleParsedGltf,
        (progressEvent) => {
          if (disposed || !progressEvent.total) return;
          const pct = Math.min(
            100,
            Math.round((progressEvent.loaded / progressEvent.total) * 100)
          );
          setLoadProgress(pct);
        },
        handleLoadError
      );
    };

    const cachedBuffer = getPreloadedVrmBuffer(modelUrl);
    const pendingPreload = !cachedBuffer ? getPreloadedVrmPromise(modelUrl) : null;

    if (cachedBuffer) {
      setLoadProgress(100);
      loader.parse(cachedBuffer.slice(0), '', handleParsedGltf, handleLoadError);
    } else if (pendingPreload) {
      pendingPreload.then((buf) => {
        if (disposed) return;
        if (buf) {
          setLoadProgress(100);
          loader.parse(buf.slice(0), '', handleParsedGltf, handleLoadError);
        } else {
          loadFromNetwork();
        }
      });
    } else {
      loadFromNetwork();
    }

    // ------------------------------------------------------------------
    // 6. Resize, Scroll-Aware Frame Governor & Viewport Pausing
    // ------------------------------------------------------------------
    let scrollingUntil = 0;
    let lastRenderTime = 0;

    const handleWindowScroll = () => {
      scrollingUntil = performance.now() + 140;
    };
    window.addEventListener('scroll', handleWindowScroll, { passive: true });

    const handleResize = () => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
      renderer.setSize(w, h, false);
      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const clock = new THREE.Clock();

    const startLoop = () => {
      if (disposed || rafId || !isInView || !isTabVisible) return;
      clock.getDelta();
      rafId = window.requestAnimationFrame(animate);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView && isTabVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState === 'visible';
      if (isInView && isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // ------------------------------------------------------------------
    // 7. Animation Loop (Shared Store -> 3-Tier Tracking + Breathing + Blink)
    // ------------------------------------------------------------------
    function animate(now = performance.now()) {
      rafId = 0;
      if (disposed || !isInView || !isTabVisible) return;
      rafId = window.requestAnimationFrame(animate);

      // During active page scroll, cap WebGL renders to ~30fps so browser
      // scroll compositing stays locked at 60/120fps with zero GPU contention
      const isActivelyScrolling = now < scrollingUntil;
      if (isActivelyScrolling && now - lastRenderTime < 32) {
        return;
      }
      lastRenderTime = now;

      const delta = Math.min(clock.getDelta(), 0.05);

      const store = pointerStoreRef?.current;
      const allowTracking =
        !prefersReducedMotion &&
        !isCoarsePointer &&
        Boolean(store?.enabled && store?.active);

      const targetX = allowTracking ? store.nx : 0;
      const targetY = allowTracking ? store.ny : 0;

      // Tier 1: Eyes / LookAt (fastest damping)
      eyeState.x = damp(eyeState.x, targetX, 14, delta);
      eyeState.y = damp(eyeState.y, targetY, 14, delta);

      // Tier 2: Head & Neck (medium damping)
      headState.x = damp(headState.x, targetX, 6.5, delta);
      headState.y = damp(headState.y, targetY, 6.5, delta);

      // Tier 3: Torso / Root (slowest damping for physical weight)
      torsoState.x = damp(torsoState.x, targetX, 3.2, delta);
      torsoState.y = damp(torsoState.y, targetY, 3.2, delta);

      // Clamped 3D LookAt target so pupils never clip
      const clampedEyeX = THREE.MathUtils.clamp(eyeState.x * 0.36, -0.36, 0.36);
      const clampedEyeY = THREE.MathUtils.clamp(eyeState.y * 0.2, -0.2, 0.2);
      lookAtTarget.position.set(
        clampedEyeX,
        lookAtBaseY + clampedEyeY,
        lookAtBaseZ
      );

      // Gentle idle breathing
      let breathSin = 0;
      if (!prefersReducedMotion) {
        elapsed += delta;
        breathSin = Math.sin(elapsed * 1.55);
      }

      // Subtle torso/root lateral shift & weight rotation
      avatarRoot.position.x = torsoState.x * 0.048;
      avatarRoot.position.y = baseRootY + breathSin * 0.0035;
      avatarRoot.rotation.y = torsoState.x * 0.085;
      avatarRoot.rotation.z = -torsoState.x * 0.026;

      if (activeVrm) {
        const humanoid = activeVrm.humanoid;

        const neckNode = humanoid?.getNormalizedBoneNode(VRMHumanBoneName.Neck);
        const headNode = humanoid?.getNormalizedBoneNode(VRMHumanBoneName.Head);
        const spineNode = humanoid?.getNormalizedBoneNode(
          VRMHumanBoneName.Spine
        );
        const chestNode =
          humanoid?.getNormalizedBoneNode(VRMHumanBoneName.UpperChest) ||
          humanoid?.getNormalizedBoneNode(VRMHumanBoneName.Chest);
        const leftUpperArm = humanoid?.getNormalizedBoneNode(
          VRMHumanBoneName.LeftUpperArm
        );
        const rightUpperArm = humanoid?.getNormalizedBoneNode(
          VRMHumanBoneName.RightUpperArm
        );

        const totalYaw = THREE.MathUtils.clamp(headState.x * 0.32, -0.32, 0.32);
        const totalPitch = THREE.MathUtils.clamp(
          -headState.y * 0.19,
          -0.19,
          0.19
        );
        const headRoll = THREE.MathUtils.clamp(
          -headState.x * 0.045,
          -0.045,
          0.045
        );

        if (neckNode) {
          neckNode.rotation.y = totalYaw * 0.35;
          neckNode.rotation.x = totalPitch * 0.35;
        }
        if (headNode) {
          headNode.rotation.y = totalYaw * 0.65;
          headNode.rotation.x = totalPitch * 0.65;
          headNode.rotation.z = headRoll;
        }

        if (spineNode) {
          spineNode.rotation.y = torsoState.x * 0.065;
          spineNode.rotation.z = -torsoState.x * 0.022;
        }
        if (chestNode) {
          chestNode.rotation.x = breathSin * 0.018;
          chestNode.rotation.y = torsoState.x * 0.045;
        }

        if (leftUpperArm) {
          leftUpperArm.rotation.z = baseArmPose.leftUpperZ - breathSin * 0.012;
        }
        if (rightUpperArm) {
          rightUpperArm.rotation.z = baseArmPose.rightUpperZ + breathSin * 0.012;
        }

        // Natural randomized blink loop
        if (activeVrm.expressionManager && !prefersReducedMotion) {
          let blinkWeight = 0;

          if (blinkProgress >= 0) {
            blinkProgress += delta / 0.15;
            if (blinkProgress >= 1) {
              blinkProgress = -1;
              blinkWeight = 0;
              if (pendingDoubleBlink) {
                pendingDoubleBlink = false;
                blinkTimer = 0.14;
              } else {
                blinkTimer = 2.6 + Math.random() * 2.8;
              }
            } else {
              blinkWeight = Math.sin(blinkProgress * Math.PI);
            }
          } else {
            blinkTimer -= delta;
            if (blinkTimer <= 0) {
              blinkProgress = 0;
              pendingDoubleBlink = Math.random() < 0.16;
            }
          }

          activeVrm.expressionManager.setValue(
            VRMExpressionPresetName.Blink,
            blinkWeight
          );
        }

        activeVrm.update(delta);
      }

      renderer.render(scene, camera);
    }

    startLoop();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleWindowScroll);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener?.('change', handleMediaChange);
      coarsePointerQuery.removeEventListener?.('change', handleMediaChange);

      if (activeVrm) {
        avatarRoot.remove(activeVrm.scene);
        VRMUtils.deepDispose(activeVrm.scene);
        activeVrm = null;
      }
      if (activeFallbackScene) {
        avatarRoot.remove(activeFallbackScene);
        disposeObject3D(activeFallbackScene);
        activeFallbackScene = null;
      }

      renderer.dispose();
    };
  }, [modelUrl, pointerStoreRef, reloadTick]);

  return (
    <div
      ref={containerRef}
      data-cursor="GSN Guide"
      data-cursor-variant="emerald"
      className={`relative w-full overflow-visible bg-transparent ${heightClass} ${className}`}
    >
      {/* Pure transparent WebGL Canvas — blends directly onto the section background */}
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D Global Study Network student guide"
        className={`pointer-events-none relative z-10 block h-full w-full transition-opacity duration-500 ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Loading Overlay */}
      {status === 'loading' && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 px-6 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#007A42]/20 border-t-[#007A42] animate-spin" />
          <p className="text-xs font-semibold tracking-wide text-brand-ink/75">
            Loading 3D Student Guide
            {loadProgress > 0 ? ` (${loadProgress}%)` : '...'}
          </p>
        </div>
      )}

      {/* Graceful Fallback Portrait State if .vrm/.glb is not loaded yet */}
      {status === 'error' && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-end overflow-hidden">
          {fallbackImage?.src && (
            <img
              ref={fallbackImgRef}
              src={fallbackImage.src}
              alt={
                fallbackImage.alt ||
                'Global Study Network student preparing for Japan'
              }
              width={720}
              height={960}
              loading="lazy"
              decoding="async"
              className="pointer-events-none h-[96%] w-auto max-w-none translate-y-4 object-contain object-top select-none will-change-transform"
            />
          )}

          <div className="absolute right-3.5 bottom-3.5 left-3.5 z-30 flex items-center justify-between gap-2 rounded-2xl border border-brand-ink/10 bg-brand-white/92 px-3.5 py-2.5 shadow-sm">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#007A42]/12 text-[#007A42]">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-bold text-brand-ink">
                  3D VRM Avatar Ready
                </p>
                <p
                  title={errorReason}
                  className="truncate text-[10px] font-medium text-brand-muted"
                >
                  Place model at{' '}
                  <code className="font-semibold text-[#273791]">
                    {modelUrl}
                  </code>
                </p>
              </div>
            </div>

            <button
              type="button"
              data-cursor="Retry Model"
              data-cursor-variant="emerald"
              onClick={() => setReloadTick((n) => n + 1)}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-brand-ink/15 bg-brand-surface px-2.5 py-1 text-[10px] font-bold text-brand-ink transition-colors hover:border-[#007A42] hover:bg-brand-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Retry</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
