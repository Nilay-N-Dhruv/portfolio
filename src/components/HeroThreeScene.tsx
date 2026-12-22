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

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#FFFFFF');
    scene.fog = new THREE.Fog('#FFFFFF', 10, 28);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.2, 10.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Warm/cool light rig for crisp studio feel on white canvas
    const hemiLight = new THREE.HemisphereLight(0xf0f6ff, 0xe8eaed, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.6);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x4285f4, 1.1);
    rimLight.position.set(-7, -3, 4);
    scene.add(rimLight);

    // Master assembly anchored slightly right-of-center to balance the split hero
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(width > 1024 ? 2.8 : 0, 0, -1.2);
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
      opacity: 0.52,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    const wireGeo = new THREE.EdgesGeometry(coreGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x1a73e8,
      transparent: true,
      opacity: 0.28,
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
      opacity: 0.45,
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
      opacity: 0.34,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.x = Math.PI * 0.62;
    ringB.rotation.z = Math.PI * 0.22;
    sculptureGroup.add(ringB);

    const ringGeoC = new THREE.TorusGeometry(3.75, 0.01, 10, 120);
    const ringMatC = new THREE.MeshStandardMaterial({
      color: 0x4285f4,
      metalness: 0.55,
      roughness: 0.32,
      transparent: true,
      opacity: 0.22,
    });
    const ringC = new THREE.Mesh(ringGeoC, ringMatC);
    ringC.rotation.x = Math.PI * 0.18;
    ringC.rotation.y = -Math.PI * 0.26;
    sculptureGroup.add(ringC);

    // Floating neural constellation nodes across the viewport using InstancedMesh
    const nodeCount = 56;
    const nodeGeo = new THREE.SphereGeometry(0.055, 14, 14);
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
      opacity: 0.13,
    });
    const edgesMesh = new THREE.LineSegments(edgeGeo, edgeMat);
    fieldGroup.add(edgesMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      sculptureGroup.position.x = w > 1024 ? 2.8 : 0;
    };
    window.addEventListener('resize', handleResize);

    let disposed = false;
    let frameId = 0;
    const startTime = performance.now();
    let lastTime = startTime;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function updateScene(elapsed: number, delta: number) {
      smoothX = THREE.MathUtils.damp(smoothX, pointerX, 3.2, delta);
      smoothY = THREE.MathUtils.damp(smoothY, pointerY, 3.2, delta);

      sculptureGroup.rotation.y = elapsed * 0.16 + smoothX * 0.35;
      sculptureGroup.rotation.x = Math.sin(elapsed * 0.12) * 0.14 + smoothY * 0.22;

      innerMesh.rotation.y = -elapsed * 0.42;
      innerMesh.rotation.x = elapsed * 0.28;

      ringA.rotation.z = elapsed * 0.22;
      ringB.rotation.y = -elapsed * 0.16;
      ringC.rotation.z = -elapsed * 0.1;

      fieldGroup.rotation.y = elapsed * 0.032 + smoothX * 0.14;
      fieldGroup.rotation.x = smoothY * 0.09;

      for (let i = 0; i < nodeCount; i++) {
        _vecA.copy(basePositions[i]);
        const bob = Math.sin(elapsed * 0.65 + phases[i]) * 0.14;
        _vecB.set(_vecA.x, _vecA.y + bob, _vecA.z);
        _dummy.position.copy(_vecB);
        _dummy.scale.setScalar(scales[i]);
        _dummy.updateMatrix();
        nodesMesh.setMatrixAt(i, _dummy.matrix);
      }
      nodesMesh.instanceMatrix.needsUpdate = true;
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const elapsed = (now - startTime) * 0.001;
      const delta = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      updateScene(elapsed, delta);
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    updateScene(0, 0.016);
    renderer.render(scene, camera);

    if (!prefersReducedMotion) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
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
      envTex.dispose();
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
