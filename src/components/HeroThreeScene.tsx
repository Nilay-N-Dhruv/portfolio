import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _dummy = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function HeroThreeScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    let motionScale = motionMedia.matches ? 0.6 : 1;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      motionScale = e.matches ? 0.6 : 1;
    };
    motionMedia.addEventListener?.('change', handleMotionChange);

    const isSoftwareGl = detectSoftwareGl();

    const width = Math.max(container.clientWidth || window.innerWidth, 1);
    const height = Math.max(container.clientHeight || window.innerHeight, 1);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#FFFFFF');
    scene.fog = new THREE.Fog('#FFFFFF', 11, 30);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.2, 10.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      motionMedia.removeEventListener?.('change', handleMotionChange);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    let envTex: THREE.Texture | null = null;
    try {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      pmremGenerator.dispose();
    } catch {
      // Fallback gracefully if environment map generation fails on a restricted driver
    }

    // Warm/cool light rig for crisp studio feel on white canvas
    const hemiLight = new THREE.HemisphereLight(0xf0f6ff, 0xe8eaed, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.6);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x4285f4, 1.1);
    rimLight.position.set(-7, -3, 4);
    scene.add(rimLight);

    // Master assembly framed so orbital rings sweep clearly around the portrait card on desktop
    const sculptureGroup = new THREE.Group();
    const applySculptureLayout = (w: number, h: number) => {
      const isDesktop = w > 1024;
      if (isDesktop) {
        const aspect = w / Math.max(h, 1);
        const halfHeight = 11.7 * Math.tan(THREE.MathUtils.degToRad(21));
        const halfWidth = halfHeight * aspect;
        const xOffset = Math.min(halfWidth * 0.4, 3.0);
        sculptureGroup.position.set(xOffset, 0.08, -1.2);
        sculptureGroup.scale.setScalar(1.22);
      } else {
        sculptureGroup.position.set(0, 0.2, -1.2);
        sculptureGroup.scale.setScalar(1.0);
      }
    };
    applySculptureLayout(width, height);
    scene.add(sculptureGroup);

    // Inner precision geometric core (composite multi-part assembly)
    const coreGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8f0fe,
      roughness: 0.22,
      metalness: 0.35,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.56,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    const wireGeo = new THREE.EdgesGeometry(coreGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x1a73e8,
      transparent: true,
      opacity: 0.36,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    sculptureGroup.add(wireMesh);

    // Brushed metallic inner octahedron accent
    const innerGeo = new THREE.OctahedronGeometry(0.78, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x4285f4,
      metalness: 0.85,
      roughness: 0.2,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    sculptureGroup.add(innerMesh);

    // Orbital rings at distinct inclinations
    const ringGeoA = new THREE.TorusGeometry(2.55, 0.018, 12, 96);
    const ringMatA = new THREE.MeshStandardMaterial({
      color: 0x1a73e8,
      metalness: 0.72,
      roughness: 0.28,
      transparent: true,
      opacity: 0.55,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.x = Math.PI * 0.38;
    ringA.rotation.y = Math.PI * 0.14;
    sculptureGroup.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(3.15, 0.014, 12, 112);
    const ringMatB = new THREE.MeshStandardMaterial({
      color: 0x9aa0a6,
      metalness: 0.65,
      roughness: 0.36,
      transparent: true,
      opacity: 0.42,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.x = Math.PI * 0.62;
    ringB.rotation.z = Math.PI * 0.22;
    sculptureGroup.add(ringB);

    const ringGeoC = new THREE.TorusGeometry(3.75, 0.011, 10, 120);
    const ringMatC = new THREE.MeshStandardMaterial({
      color: 0x4285f4,
      metalness: 0.55,
      roughness: 0.32,
      transparent: true,
      opacity: 0.3,
    });
    const ringC = new THREE.Mesh(ringGeoC, ringMatC);
    ringC.rotation.x = Math.PI * 0.18;
    ringC.rotation.y = -Math.PI * 0.26;
    sculptureGroup.add(ringC);

    // Floating neural constellation nodes across the viewport using InstancedMesh
    const nodeCount = 56;
    const nodeGeo = new THREE.SphereGeometry(0.068, 14, 14);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.45,
    });
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    nodesMesh.frustumCulled = false;

    const basePositions: THREE.Vector3[] = [];
    const phases: number[] = [];
    const scales: number[] = [];
    const palette = [
      new THREE.Color('#1A73E8'),
      new THREE.Color('#4285F4'),
      new THREE.Color('#34A853'),
      new THREE.Color('#9AA0A6'),
      new THREE.Color('#DADCE0'),
    ];

    for (let i = 0; i < nodeCount; i++) {
      // Deterministic golden-ratio sphere + wide field scatter
      const u = (i + 0.5) / nodeCount;
      const phi = Math.acos(1 - 2 * u);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 3.2 + (i % 5) * 1.15;
      const x = radius * Math.sin(phi) * Math.cos(theta) * 1.45;
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.88;
      const z = radius * Math.cos(phi) * 0.65 - 1.4;

      basePositions.push(new THREE.Vector3(x, y, z));
      phases.push(i * 0.47);
      scales.push(0.75 + (i % 4) * 0.24);

      _dummy.position.set(x, y, z);
      _dummy.scale.setScalar(scales[i]);
      _dummy.updateMatrix();
      nodesMesh.setMatrixAt(i, _dummy.matrix);
      nodesMesh.setColorAt(i, palette[i % palette.length]);
    }
    nodesMesh.instanceMatrix.needsUpdate = true;
    if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;
    nodesMesh.computeBoundingSphere();

    const fieldGroup = new THREE.Group();
    fieldGroup.add(nodesMesh);
    scene.add(fieldGroup);

    // Subtle connecting edges between nearby constellation nodes
    const edgeCoords: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (basePositions[i].distanceTo(basePositions[j]) < 2.85) {
          edgeCoords.push(
            basePositions[i].x,
            basePositions[i].y,
            basePositions[i].z,
            basePositions[j].x,
            basePositions[j].y,
            basePositions[j].z
          );
        }
      }
    }
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgeCoords, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x1a73e8,
      transparent: true,
      opacity: 0.18,
    });
    const edgesMesh = new THREE.LineSegments(edgeGeo, edgeMat);
    fieldGroup.add(edgesMesh);

    if (!isSoftwareGl) {
      try {
        renderer.compile(scene, camera);
      } catch {
        // Proceed even if driver shader pre-warm throws
      }
    }

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = THREE.MathUtils.clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
      pointerY = THREE.MathUtils.clamp(((e.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      applySculptureLayout(w, h);
    };
    window.addEventListener('resize', handleResize);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);

    let disposed = false;
    let contextLost = false;
    let rafId = 0;
    let timerId = 0;
    let simTime = 0;
    let lastTime = performance.now();

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
    };

    const handleContextRestored = () => {
      contextLost = false;
      lastTime = performance.now();
      scheduleNext();
    };

    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || gl.isContextLost() || typeof gl.fenceSync !== 'function') {
        timerId = window.setTimeout(cb, 80);
        return;
      }
      let sync: WebGLSync | null = null;
      try {
        sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
      } catch {
        timerId = window.setTimeout(cb, 80);
        return;
      }
      if (!sync) {
        timerId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed || contextLost) {
          if (sync) {
            try {
              gl.deleteSync(sync);
            } catch {
              // ignore cleanup errors on lost context
            }
          }
          return;
        }
        let state: number | null = null;
        try {
          state = gl.getSyncParameter(sync!, gl.SYNC_STATUS) as number;
        } catch {
          state = null;
        }
        if (state === gl.UNSIGNALED) {
          timerId = window.setTimeout(poll, 6);
        } else {
          try {
            gl.deleteSync(sync!);
          } catch {
            // ignore cleanup errors
          }
          timerId = window.setTimeout(cb, 80);
        }
      };
      timerId = window.setTimeout(poll, 6);
    }

    function updateScene(elapsed: number, delta: number) {
      smoothX = THREE.MathUtils.damp(smoothX, pointerX, 3.2, delta);
      smoothY = THREE.MathUtils.damp(smoothY, pointerY, 3.2, delta);

      sculptureGroup.rotation.y = elapsed * 0.18 + smoothX * 0.35;
      sculptureGroup.rotation.x = Math.sin(elapsed * 0.14) * 0.14 + smoothY * 0.22;

      innerMesh.rotation.y = -elapsed * 0.44;
      innerMesh.rotation.x = elapsed * 0.3;

      ringA.rotation.z = elapsed * 0.24;
      ringB.rotation.y = -elapsed * 0.18;
      ringC.rotation.z = -elapsed * 0.12;

      fieldGroup.rotation.y = elapsed * 0.048 + smoothX * 0.14;
      fieldGroup.rotation.x = smoothY * 0.09;

      for (let i = 0; i < nodeCount; i++) {
        _vecA.copy(basePositions[i]);
        const bob = Math.sin(elapsed * 0.72 + phases[i]) * 0.18;
        _vecB.set(_vecA.x, _vecA.y + bob, _vecA.z);
        _dummy.position.copy(_vecB);
        _dummy.scale.setScalar(scales[i]);
        _dummy.updateMatrix();
        nodesMesh.setMatrixAt(i, _dummy.matrix);
      }
      nodesMesh.instanceMatrix.needsUpdate = true;
    }

    function scheduleNext() {
      if (disposed || contextLost) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    }

    function tick() {
      if (disposed || contextLost) return;
      const now = performance.now();
      const delta = Math.min(Math.max((now - lastTime) * 0.001, 0), 0.05);
      lastTime = now;
      simTime += delta * motionScale;

      updateScene(simTime, delta);
      renderer.render(scene, camera);
      scheduleNext();
    }

    updateScene(0, 0.016);
    renderer.render(scene, camera);
    scheduleNext();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      motionMedia.removeEventListener?.('change', handleMotionChange);
      resizeObserver?.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      ringGeoC.dispose();
      ringMatC.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      envTex?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
