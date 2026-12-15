import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { ChevronDown, ChevronUp, Grid3x3, RotateCcw, Box } from 'lucide-react';
import { buildProceduralPreset, Preset3DType } from './proceduralModels';

interface Interactive3DViewerProps {
  preset: Preset3DType;
  customModelBlob?: Blob;
  customModelFileName?: string;
  heightClass?: string;
}

type CameraView = 'iso' | 'front' | 'top' | 'side';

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

function disposeObject3D(obj: THREE.Object3D) {
  obj.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.geometry?.dispose();
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => m.dispose());
      } else if (mesh.material) {
        mesh.material.dispose();
      }
    }
  });
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, 'rgba(18, 38, 58, 0.36)');
    grad.addColorStop(0.55, 'rgba(18, 38, 58, 0.14)');
    grad.addColorStop(1, 'rgba(18, 38, 58, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const Interactive3DViewer: React.FC<Interactive3DViewerProps> = ({
  preset,
  customModelBlob,
  customModelFileName,
  heightClass = 'h-[420px]',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [explodeFactor, setExplodeFactor] = useState(0);
  const [wireframe, setWireframe] = useState(false);
  const [dockOpen, setDockOpen] = useState(true);
  const [modelTitle, setModelTitle] = useState('Carregando cena 3D...');
  const [loadError, setLoadError] = useState<string | null>(null);

  const explodeTargetRef = useRef(0);
  const wireframeRef = useRef(false);
  const cameraGoalRef = useRef<THREE.Vector3 | null>(null);
  const triggerRenderRef = useRef<() => void>(() => {});
  const loadModelFnRef = useRef<(p: Preset3DType, blob?: Blob, name?: string) => void>(() => {});

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 720;
    const height = container.clientHeight || 420;

    const isInitiallyDark = document.documentElement.classList.contains('dark');
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isInitiallyDark ? 0x111927 : 0xf1efe9);
    scene.fog = new THREE.Fog(isInitiallyDark ? 0x111927 : 0xf1efe9, 9, 22);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.08, 100);
    camera.position.set(3.4, 2.25, 3.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    // Balanced warm key + cool hemisphere fill
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0xcbd5e1, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e6, 1.8);
    keyLight.position.set(4.5, 6.5, 4.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -3.5;
    keyLight.shadow.camera.right = 3.5;
    keyLight.shadow.camera.top = 3.5;
    keyLight.shadow.camera.bottom = -3.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.75);
    rimLight.position.set(-4, 3, -4);
    scene.add(rimLight);

    // Drafting grid + contact shadow disc (theme-aware)
    let grid = new THREE.GridHelper(
      10,
      20,
      isInitiallyDark ? 0x3b5273 : 0x94a3b8,
      isInitiallyDark ? 0x1e2d45 : 0xd6d3cd
    );
    grid.position.y = 0;
    scene.add(grid);

    const shadowTex = createContactShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: isInitiallyDark ? 0.35 : 0.75,
    });
    const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(2.1, 32), shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.015;
    scene.add(shadowDisc);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.65, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.minDistance = 1.4;
    controls.maxDistance = 12;

    const modelHolder = new THREE.Group();
    scene.add(modelHolder);

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let currentExplode = 0;
    let lastTime = performance.now();
    const tmpTarget = new THREE.Vector3();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function applyWireframeAndExplode(dt: number): boolean {
      let needsMore = false;
      const diff = Math.abs(currentExplode - explodeTargetRef.current);
      if (diff > 0.002) {
        currentExplode = isSoftwareGl
          ? explodeTargetRef.current
          : THREE.MathUtils.damp(currentExplode, explodeTargetRef.current, 8, dt);
        if (Math.abs(currentExplode - explodeTargetRef.current) > 0.002) {
          needsMore = true;
        } else {
          currentExplode = explodeTargetRef.current;
        }
      }

      modelHolder.traverse((child) => {
        const basePos = child.userData.basePos as THREE.Vector3 | undefined;
        const expDir = child.userData.explodeDir as THREE.Vector3 | undefined;
        if (basePos && expDir) {
          child.position.copy(basePos).addScaledVector(expDir, currentExplode);
        }
        const mesh = child as THREE.Mesh;
        if (mesh.isMesh && mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => {
            if ('wireframe' in m) {
              (m as THREE.MeshStandardMaterial).wireframe = wireframeRef.current;
            }
          });
        }
      });

      if (cameraGoalRef.current) {
        if (isSoftwareGl) {
          camera.position.copy(cameraGoalRef.current);
          cameraGoalRef.current = null;
        } else {
          tmpTarget.copy(cameraGoalRef.current);
          camera.position.lerp(tmpTarget, 1 - Math.exp(-9 * dt));
          if (camera.position.distanceTo(tmpTarget) < 0.03) {
            camera.position.copy(tmpTarget);
            cameraGoalRef.current = null;
          } else {
            needsMore = true;
          }
        }
      }
      return needsMore;
    }

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        renderDirty = false;
        const animating = applyWireframeAndExplode(dt);
        controls.update();
        renderer.render(scene, camera);
        const done = () => {
          renderBusy = false;
          if (renderDirty || animating) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    triggerRenderRef.current = requestRender;

    controls.addEventListener('change', requestRender);
    controls.addEventListener('start', () => {
      cameraGoalRef.current = null;
    });

    function clearModelHolder() {
      while (modelHolder.children.length > 0) {
        const child = modelHolder.children[0];
        modelHolder.remove(child);
        disposeObject3D(child);
      }
    }

    function normalizeAndAttach(obj: THREE.Object3D) {
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      const scale = 2.6 / maxDim;
      obj.scale.setScalar(scale);
      obj.position.set(-center.x * scale, -box.min.y * scale + 0.02, -center.z * scale);
      obj.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          c.castShadow = !isSoftwareGl;
          c.receiveShadow = !isSoftwareGl;
        }
      });
      modelHolder.add(obj);
      requestRender();
    }

    async function loadActiveModel(activePreset: Preset3DType, blob?: Blob, fileName?: string) {
      setLoadError(null);
      clearModelHolder();
      if (!blob || !fileName) {
        const built = buildProceduralPreset(activePreset);
        modelHolder.add(built.group);
        setModelTitle(built.label);
        if (!isSoftwareGl) renderer.compile(scene, camera);
        requestRender();
        return;
      }

      const lower = fileName.toLowerCase();
      try {
        const buffer = await blob.arrayBuffer();
        if (lower.endsWith('.glb') || lower.endsWith('.gltf')) {
          const loader = new GLTFLoader();
          loader.parse(
            buffer,
            '',
            (gltf) => {
              normalizeAndAttach(gltf.scene);
              setModelTitle(`Anexo 3D: ${fileName}`);
            },
            () => {
              setLoadError('Não foi possível interpretar o arquivo GLB/GLTF. Exibindo modelo padrão.');
              const built = buildProceduralPreset(activePreset);
              modelHolder.add(built.group);
              setModelTitle(built.label);
              requestRender();
            }
          );
        } else if (lower.endsWith('.stl')) {
          const loader = new STLLoader();
          const geo = loader.parse(buffer);
          geo.computeVertexNormals();
          const mat = new THREE.MeshStandardMaterial({
            color: 0x1e5f8a,
            roughness: 0.35,
            metalness: 0.45,
          });
          const mesh = new THREE.Mesh(geo, mat);
          normalizeAndAttach(mesh);
          setModelTitle(`Anexo STL: ${fileName}`);
        } else if (lower.endsWith('.obj')) {
          const text = new TextDecoder().decode(buffer);
          const loader = new OBJLoader();
          const obj = loader.parse(text);
          obj.traverse((c) => {
            if ((c as THREE.Mesh).isMesh) {
              (c as THREE.Mesh).material = new THREE.MeshStandardMaterial({
                color: 0x334155,
                roughness: 0.42,
                metalness: 0.35,
              });
            }
          });
          normalizeAndAttach(obj);
          setModelTitle(`Anexo OBJ: ${fileName}`);
        } else {
          setLoadError('Formato não renderizável em WebGL. Utilize .glb, .gltf, .obj ou .stl.');
          const built = buildProceduralPreset(activePreset);
          modelHolder.add(built.group);
          setModelTitle(built.label);
          requestRender();
        }
      } catch {
        setLoadError('Erro ao carregar o modelo anexado. Exibindo referência procedural.');
        const built = buildProceduralPreset(activePreset);
        modelHolder.add(built.group);
        setModelTitle(built.label);
        requestRender();
      }
    }

    loadModelFnRef.current = loadActiveModel;
    loadActiveModel(preset, customModelBlob, customModelFileName);

    const applySceneTheme = () => {
      const darkNow = document.documentElement.classList.contains('dark');
      const bgHex = darkNow ? 0x111927 : 0xf1efe9;
      scene.background = new THREE.Color(bgHex);
      scene.fog = new THREE.Fog(bgHex, 9, 22);
      scene.remove(grid);
      grid.geometry.dispose();
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => m.dispose());
      } else {
        grid.material.dispose();
      }
      grid = new THREE.GridHelper(
        10,
        20,
        darkNow ? 0x3b5273 : 0x94a3b8,
        darkNow ? 0x1e2d45 : 0xd6d3cd
      );
      grid.position.y = 0;
      scene.add(grid);
      shadowMat.opacity = darkNow ? 0.35 : 0.75;
      requestRender();
    };

    const themeObserver = new MutationObserver(applySceneTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    return () => {
      themeObserver.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      controls.dispose();
      clearModelHolder();
      grid.geometry.dispose();
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => m.dispose());
      } else {
        grid.material.dispose();
      }
      shadowDisc.geometry.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    loadModelFnRef.current(preset, customModelBlob, customModelFileName);
  }, [preset, customModelBlob, customModelFileName]);

  useEffect(() => {
    explodeTargetRef.current = explodeFactor;
    triggerRenderRef.current();
  }, [explodeFactor]);

  useEffect(() => {
    wireframeRef.current = wireframe;
    triggerRenderRef.current();
  }, [wireframe]);

  const setCameraPreset = (view: CameraView) => {
    if (view === 'iso') cameraGoalRef.current = new THREE.Vector3(3.4, 2.25, 3.6);
    if (view === 'front') cameraGoalRef.current = new THREE.Vector3(0.05, 0.9, 4.4);
    if (view === 'side') cameraGoalRef.current = new THREE.Vector3(4.5, 0.95, 0.05);
    if (view === 'top') cameraGoalRef.current = new THREE.Vector3(0.05, 5.2, 0.25);
    triggerRenderRef.current();
  };

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-lg border border-[#DCD8CF] bg-[#F1EFE9] dark:border-[#253349] dark:bg-[#131C2B]`}
      data-testid="interactive-3d-viewport"
    >
      {/* Isolated WebGL mount container */}
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Minimal top-left title */}
      <div className="pointer-events-none absolute top-3 left-3 max-w-[85%] rounded-md bg-[#FFFFFF]/92 px-3 py-1.5 text-xs font-medium text-[#12263A] shadow-xs dark:bg-[#0E1520]/90 dark:text-[#E6ECF2]">
        <span className="inline-flex items-center gap-1.5">
          <Box className="h-3.5 w-3.5 text-[#1E5F8A]" aria-hidden="true" />
          <span className="truncate">{modelTitle}</span>
        </span>
      </div>

      {loadError && (
        <div className="absolute top-12 left-3 max-w-md rounded-md border border-[#A61C1C]/40 bg-[#FDF2F2] px-3 py-1.5 text-xs text-[#A61C1C]">
          {loadError}
        </div>
      )}

      {/* Unified collapsible bottom control dock — zero backdrop-filter over WebGL */}
      <div className="absolute bottom-3 left-1/2 flex w-[94%] max-w-[760px] -translate-x-1/2 flex-col items-center">
        <button
          type="button"
          onClick={() => setDockOpen((v) => !v)}
          className="mb-1 inline-flex items-center gap-1.5 rounded-md border border-[#DCD8CF] bg-[#FFFFFF]/95 px-3 py-1 text-xs font-medium text-[#12263A] shadow-xs hover:bg-[#F8F7F4] dark:border-[#253349] dark:bg-[#162033]/95 dark:text-[#E6ECF2]"
        >
          {dockOpen ? (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              Ocultar controles
            </>
          ) : (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              Mostrar controles 3D
            </>
          )}
        </button>

        {dockOpen && (
          <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-lg border border-[#DCD8CF] bg-[#FFFFFF]/96 px-4 py-2.5 text-xs text-[#1C2127] shadow-sm dark:border-[#253349] dark:bg-[#162033]/96 dark:text-[#E6ECF2]">
            {!customModelBlob && (
              <label className="flex min-w-[180px] flex-1 items-center gap-2.5">
                <span className="whitespace-nowrap font-medium text-[#4A5568] dark:text-[#94A3B8]">
                  Vista Explodida
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={explodeFactor}
                  onChange={(e) => setExplodeFactor(Number(e.target.value))}
                  aria-label="Controle de vista explodida do modelo 3D"
                  className="h-1.5 flex-1 accent-[#1E5F8A]"
                />
                <span className="w-9 text-right font-mono tabular-nums text-[#12263A] dark:text-[#E6ECF2]">
                  {Math.round(explodeFactor * 100)}%
                </span>
              </label>
            )}

            <div className="flex flex-wrap items-center gap-1.5">
              {(['iso', 'front', 'side', 'top'] as CameraView[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setCameraPreset(v)}
                  className="rounded-md border border-[#DCD8CF] bg-[#F8F7F4] px-2.5 py-1.5 font-medium text-[#12263A] transition-colors hover:bg-[#EAE7DF] dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#E6ECF2] dark:hover:bg-[#1E293B]"
                >
                  {v === 'iso' ? 'Iso' : v === 'front' ? 'Frente' : v === 'side' ? 'Perfil' : 'Topo'}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setWireframe((w) => !w)}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 font-medium transition-colors ${
                  wireframe
                    ? 'border-[#1E5F8A] bg-[#1E5F8A] text-white'
                    : 'border-[#DCD8CF] bg-[#F8F7F4] text-[#12263A] hover:bg-[#EAE7DF] dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#E6ECF2]'
                }`}
              >
                <Grid3x3 className="h-3.5 w-3.5" aria-hidden="true" />
                Malha
              </button>

              <button
                type="button"
                onClick={() => {
                  setExplodeFactor(0);
                  setWireframe(false);
                  setCameraPreset('iso');
                }}
                aria-label="Resetar visualização 3D"
                className="inline-flex items-center gap-1 rounded-md border border-[#DCD8CF] bg-[#F8F7F4] px-2.5 py-1.5 font-medium text-[#12263A] hover:bg-[#EAE7DF] dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#E6ECF2]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Resetar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
