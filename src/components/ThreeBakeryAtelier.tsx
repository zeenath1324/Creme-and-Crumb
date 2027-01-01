import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Layers, RotateCcw, Palette, Sparkles, ShoppingBag, Eye, ChevronUp, ChevronDown } from 'lucide-react';
import { Product } from '../types';

interface ThreeBakeryAtelierProps {
  onAddCustomCakeToCart: (product: Product) => void;
}

// Color palettes for cake finishes
const FLAVOR_FINISHES = [
  {
    id: 'valrhona-noir',
    name: 'Valrhona Grand Cru Noir & 24k Gold',
    spongeColor: '#3A1F13',
    glazeColor: '#1A0C06',
    pipingColor: '#5C3826',
    standColor: '#C59B27',
    toppingColor: '#D42A2A',
    description: '66% Caraïbe dark chocolate ganache, cocoa sponge, gold leaf leafing',
    price: 68.00,
  },
  {
    id: 'vanilla-ivory',
    name: 'Bourbon Vanilla Bean & White Chocolate',
    spongeColor: '#F5E6CA',
    glazeColor: '#FAF4EB',
    pipingColor: '#FFFDF9',
    standColor: '#E2D3B8',
    toppingColor: '#E65C5C',
    description: 'Madagascar vanilla seed mousse, velvet white glaze, fresh wild berries',
    price: 62.00,
  },
  {
    id: 'pistachio-rose',
    name: 'Bronte Pistachio & Ispahan Rose',
    spongeColor: '#97A97C',
    glazeColor: '#C2D1A4',
    pipingColor: '#E07A86',
    standColor: '#B8860B',
    toppingColor: '#C93B57',
    description: 'Sicilian roasted pistachio sponge, rosewater buttercream, crushed pistachios',
    price: 66.00,
  },
  {
    id: 'cafe-caramel',
    name: 'Espresso Arabica & Salted Caramel',
    spongeColor: '#754B34',
    glazeColor: '#B36B39',
    pipingColor: '#E0AA6F',
    standColor: '#8C5E35',
    toppingColor: '#F0E6D2',
    description: 'Cold-brew coffee infused sponge, burnt amber caramel drizzle, chocolate pearls',
    price: 64.00,
  },
];

export const ThreeBakeryAtelier: React.FC<ThreeBakeryAtelierProps> = ({ onAddCustomCakeToCart }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedFinish, setSelectedFinish] = useState(FLAVOR_FINISHES[0]);
  const [tierCount, setTierCount] = useState<number>(3);
  const [explodedVal, setExplodedVal] = useState<number>(0);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [isDockCollapsed, setIsDockCollapsed] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'finish' | 'tiers' | 'layers'>('finish');

  // Mutable refs for 3D animation loop
  const animStateRef = useRef({
    exploded: 0,
    targetExploded: 0,
    isRotating: true,
  });

  const partsRef = useRef<{
    stand: THREE.Mesh;
    tier1Group: THREE.Group;
    tier2Group: THREE.Group;
    tier3Group: THREE.Group;
    glaze1: THREE.Mesh;
    glaze2: THREE.Mesh;
    toppingGroup: THREE.Group;
    materials: {
      spongeMat: THREE.MeshStandardMaterial;
      glazeMat: THREE.MeshPhysicalMaterial;
      pipingMat: THREE.MeshStandardMaterial;
      standMat: THREE.MeshStandardMaterial;
      toppingMat: THREE.MeshStandardMaterial;
      goldLeafMat: THREE.MeshPhysicalMaterial;
    };
  } | null>(null);

  useEffect(() => {
    animStateRef.current.targetExploded = explodedVal;
  }, [explodedVal]);

  useEffect(() => {
    animStateRef.current.isRotating = isAutoRotating;
  }, [isAutoRotating]);

  // Update materials when finish changes
  useEffect(() => {
    if (!partsRef.current) return;
    const { materials } = partsRef.current;
    materials.spongeMat.color.set(selectedFinish.spongeColor);
    materials.glazeMat.color.set(selectedFinish.glazeColor);
    materials.pipingMat.color.set(selectedFinish.pipingColor);
    materials.standMat.color.set(selectedFinish.standColor);
    materials.toppingMat.color.set(selectedFinish.toppingColor);
  }, [selectedFinish]);

  // Update visibility of tiers
  useEffect(() => {
    if (!partsRef.current) return;
    const { tier2Group, tier3Group } = partsRef.current;
    tier2Group.visible = tierCount >= 2;
    tier3Group.visible = tierCount >= 3;
  }, [tierCount]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL as per threejs skill
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#1B0D07');
    scene.fog = new THREE.FogExp2('#1B0D07', 0.04);

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(3.8, 3.2, 5.0);

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 4. OrbitControls with smooth damping
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 3.2;
    controls.maxDistance = 9.0;
    controls.maxPolarAngle = Math.PI / 2 + 0.05; // Don't flip below pedestal
    controls.target.set(0, 1.3, 0);

    // 5. Studio Environment Reflection (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // 6. Lighting Rig: Warm key light + cool hemisphere fill + rim light
    const keyLight = new THREE.DirectionalLight('#FFF3DB', 3.5);
    keyLight.position.set(4, 7, 5);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const fillLight = new THREE.HemisphereLight('#FFF9F0', '#2B170E', 1.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight('#F3D082', 1.8);
    rimLight.position.set(-4, 4, -4);
    scene.add(rimLight);

    // 7. Ground Plane with Soft Contact Shadow
    const groundGeo = new THREE.PlaneGeometry(16, 16);
    const groundMat = new THREE.MeshStandardMaterial({
      color: '#150A05',
      roughness: 0.9,
      metalness: 0.1,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = !isSoftwareGl;
    scene.add(ground);

    // Contact shadow under cake stand
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d')!;
    const gradient = sCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0.7)');
    gradient.addColorStop(0.5, 'rgba(0, 0, 0, 0.35)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    sCtx.fillStyle = gradient;
    sCtx.fillRect(0, 0, 256, 256);
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
    });
    const contactShadow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), shadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.01;
    scene.add(contactShadow);

    // 8. Composite 3D Procedural Model Assembly (Cake Stand + Tiers + Frosting + Garnishes)
    const cakeRoot = new THREE.Group();
    scene.add(cakeRoot);

    // Materials
    const spongeMat = new THREE.MeshStandardMaterial({
      color: selectedFinish.spongeColor,
      roughness: 0.85,
      metalness: 0.02,
    });

    const glazeMat = new THREE.MeshPhysicalMaterial({
      color: selectedFinish.glazeColor,
      roughness: 0.15,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const pipingMat = new THREE.MeshStandardMaterial({
      color: selectedFinish.pipingColor,
      roughness: 0.5,
      metalness: 0.0,
    });

    const standMat = new THREE.MeshStandardMaterial({
      color: selectedFinish.standColor,
      roughness: 0.25,
      metalness: 0.85,
    });

    const toppingMat = new THREE.MeshStandardMaterial({
      color: selectedFinish.toppingColor,
      roughness: 0.3,
      metalness: 0.05,
    });

    const goldLeafMat = new THREE.MeshPhysicalMaterial({
      color: '#FFD700',
      metalness: 0.95,
      roughness: 0.1,
      reflectivity: 1.0,
    });

    // 1. Pedestal Stand (Turned marble/brass base with fluted stem and beveled platter)
    const standGroup = new THREE.Group();
    const standBase = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 0.14, 48), standMat);
    standBase.position.y = 0.07;
    standBase.castShadow = !isSoftwareGl;
    standGroup.add(standBase);

    const standStem = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.65, 32), standMat);
    standStem.position.y = 0.42;
    standStem.castShadow = !isSoftwareGl;
    standGroup.add(standStem);

    const standPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.75, 0.12, 64), standMat);
    standPlate.position.y = 0.78;
    standPlate.castShadow = !isSoftwareGl;
    standPlate.receiveShadow = !isSoftwareGl;
    standGroup.add(standPlate);

    cakeRoot.add(standGroup);

    // 2. Tier 1 (Base Tier)
    const tier1Group = new THREE.Group();
    tier1Group.position.y = 0.84;

    const t1Sponge = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.75, 64), spongeMat);
    t1Sponge.position.y = 0.375;
    t1Sponge.castShadow = !isSoftwareGl;
    t1Sponge.receiveShadow = !isSoftwareGl;
    tier1Group.add(t1Sponge);

    const glaze1 = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.52, 0.12, 64), glazeMat);
    glaze1.position.y = 0.75;
    glaze1.castShadow = !isSoftwareGl;
    tier1Group.add(glaze1);

    // Piped pearls around tier 1 base
    const pearlsCount = 28;
    const pearlGeo = new THREE.SphereGeometry(0.065, 16, 16);
    for (let i = 0; i < pearlsCount; i++) {
      const angle = (i / pearlsCount) * Math.PI * 2;
      const pearl = new THREE.Mesh(pearlGeo, pipingMat);
      pearl.position.set(Math.cos(angle) * 1.51, 0.06, Math.sin(angle) * 1.51);
      tier1Group.add(pearl);
    }
    cakeRoot.add(tier1Group);

    // 3. Tier 2 (Middle Tier)
    const tier2Group = new THREE.Group();
    tier2Group.position.y = 1.65;

    const t2Sponge = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.65, 56), spongeMat);
    t2Sponge.position.y = 0.325;
    t2Sponge.castShadow = !isSoftwareGl;
    t2Sponge.receiveShadow = !isSoftwareGl;
    tier2Group.add(t2Sponge);

    const glaze2 = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.1, 56), glazeMat);
    glaze2.position.y = 0.65;
    glaze2.castShadow = !isSoftwareGl;
    tier2Group.add(glaze2);

    // Piped rosettes
    const rosettesCount = 20;
    const rosetteGeo = new THREE.TorusGeometry(0.05, 0.03, 12, 24);
    for (let i = 0; i < rosettesCount; i++) {
      const angle = (i / rosettesCount) * Math.PI * 2;
      const rosette = new THREE.Mesh(rosetteGeo, pipingMat);
      rosette.rotation.x = Math.PI / 2;
      rosette.position.set(Math.cos(angle) * 1.11, 0.05, Math.sin(angle) * 1.11);
      tier2Group.add(rosette);
    }
    cakeRoot.add(tier2Group);

    // 4. Tier 3 (Top Tier)
    const tier3Group = new THREE.Group();
    tier3Group.position.y = 2.38;

    const t3Sponge = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.55, 48), spongeMat);
    t3Sponge.position.y = 0.275;
    t3Sponge.castShadow = !isSoftwareGl;
    t3Sponge.receiveShadow = !isSoftwareGl;
    tier3Group.add(t3Sponge);

    const t3Glaze = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.74, 0.08, 48), glazeMat);
    t3Glaze.position.y = 0.55;
    t3Glaze.castShadow = !isSoftwareGl;
    tier3Group.add(t3Glaze);
    cakeRoot.add(tier3Group);

    // 5. Crown Topping: Macarons & Fresh Berries & 24k Gold Flakes
    const toppingGroup = new THREE.Group();
    toppingGroup.position.y = 3.01;

    // Center Macaron
    const macaronGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.08, 24);
    const macaron = new THREE.Mesh(macaronGeo, toppingMat);
    macaron.castShadow = !isSoftwareGl;
    toppingGroup.add(macaron);

    // Berries cluster around top
    const berryCount = 5;
    const berryGeo = new THREE.SphereGeometry(0.11, 24, 24);
    for (let i = 0; i < berryCount; i++) {
      const angle = (i / berryCount) * Math.PI * 2;
      const berry = new THREE.Mesh(berryGeo, toppingMat);
      berry.scale.set(1, 1.25, 1);
      berry.position.set(Math.cos(angle) * 0.38, 0.08, Math.sin(angle) * 0.38);
      berry.castShadow = !isSoftwareGl;
      toppingGroup.add(berry);
    }

    // Gold Leaf Flakes
    const leafGeo = new THREE.PlaneGeometry(0.09, 0.09);
    for (let i = 0; i < 7; i++) {
      const leaf = new THREE.Mesh(leafGeo, goldLeafMat);
      leaf.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      leaf.position.set(
        (Math.random() - 0.5) * 0.6,
        0.14 + Math.random() * 0.05,
        (Math.random() - 0.5) * 0.6
      );
      toppingGroup.add(leaf);
    }
    cakeRoot.add(toppingGroup);

    // Store references
    partsRef.current = {
      stand: standPlate,
      tier1Group,
      tier2Group,
      tier3Group,
      glaze1,
      glaze2,
      toppingGroup,
      materials: {
        spongeMat,
        glazeMat,
        pipingMat,
        standMat,
        toppingMat,
        goldLeafMat,
      },
    };

    // 9. Lossless 60fps Animation Loop with Exponential Damping
    let frameId = 0;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      frameId = requestAnimationFrame(animate);

      const delta = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      // Smooth exponential damping for exploded view
      const anim = animStateRef.current;
      anim.exploded = THREE.MathUtils.damp(anim.exploded, anim.targetExploded, 8, delta);

      // Apply vertical exploded layer separation
      const exp = anim.exploded;
      tier1Group.position.y = 0.84 + exp * 0.35;
      tier2Group.position.y = 1.65 + exp * 0.95;
      tier3Group.position.y = 2.38 + exp * 1.65;
      toppingGroup.position.y = 3.01 + exp * 2.35;

      // Auto rotation
      if (anim.isRotating) {
        cakeRoot.rotation.y += delta * 0.45;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(animate);

    // 10. Resize handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      scene.clear();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleOrderCustomCake = () => {
    const customCake: Product = {
      id: `custom-3d-cake-${selectedFinish.id}-${tierCount}tier`,
      name: `Custom Atelier 3D Cake (${tierCount} Tiers)`,
      frenchName: selectedFinish.name,
      category: 'cakes',
      price: selectedFinish.price + (tierCount - 1) * 22,
      description: `Bespoke handcrafted celebration cake in ${selectedFinish.name}. Includes ${tierCount} tiers with fresh berries, macarons, and edible gold leaf.`,
      ingredients: ['French Pastry Flour', 'Normandy AOP Butter', 'Valrhona Chocolate', 'Tahitian Vanilla', 'Gold Leaf'],
      allergens: ['Gluten', 'Dairy', 'Eggs'],
      image: '/videos/chocolate-cake.jpg',
      bakingNotes: 'Sculpted in our 3D Atelier, fresh hearth-baked with 48h notice.',
    };
    onAddCustomCakeToCart(customCake);
  };

  return (
    <section id="atelier-3d" className="relative w-full bg-[#120703] text-[#FAF6F0] py-16 overflow-hidden border-t border-[#D4A373]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#F3D082] font-semibold mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Interactive 3D Pastry Workshop</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#FAF6F0]">
              The 3D Artisan Atelier
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#FAF6F0]/75 max-w-md font-light leading-relaxed">
            Rotate, explode, and customize your celebration cake in real-time 3D before placing your bespoke bakery order.
          </p>
        </div>
      </div>

      {/* 3D Scene Viewport Container */}
      <div className="relative w-full h-[640px] sm:h-[720px] bg-[#1B0D07] overflow-hidden select-none">
        {/* Stable WebGL Canvas Mount */}
        <div ref={mountRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Minimal Spec Watermark (Top Left) */}
        <div className="absolute top-5 left-5 z-10 pointer-events-none bg-[#1B0D07]/75 backdrop-blur-md px-4 py-2.5 rounded-sm border border-[#D4A373]/30 text-xs">
          <p className="text-[10px] uppercase tracking-widest text-[#F3D082] font-semibold">Active Design</p>
          <p className="font-serif text-sm font-medium text-[#FAF6F0]">{selectedFinish.name}</p>
          <p className="text-[11px] text-[#FAF6F0]/70 mt-0.5">
            {tierCount} Tiers · ${(selectedFinish.price + (tierCount - 1) * 22).toFixed(2)}
          </p>
        </div>

        {/* Collapsible Ergonomic Bottom Control Dock (<= 15% viewport footprint) */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 w-[94%] max-w-[820px]">
          {/* Collapse Toggle Handle */}
          <div className="flex justify-center mb-1">
            <button
              onClick={() => setIsDockCollapsed(!isDockCollapsed)}
              className="px-3 py-1 bg-[#1B0D07]/90 text-[#F3D082] hover:text-white rounded-t-sm text-[11px] font-medium border-t border-x border-[#D4A373]/40 flex items-center gap-1.5 backdrop-blur-sm cursor-pointer shadow-md"
            >
              {isDockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              <span>{isDockCollapsed ? 'Show Atelier Controls' : 'Hide Controls (Zen Mode)'}</span>
            </button>
          </div>

          {!isDockCollapsed && (
            <div className="bg-[#1B0D07]/95 border border-[#D4A373]/40 rounded-sm shadow-2xl p-4 backdrop-blur-md text-[#FAF6F0]">
              {/* Tab Selector & Actions Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div className="flex items-center gap-1.5 p-1 bg-[#2B170E] rounded-sm">
                  <button
                    onClick={() => setActiveTab('finish')}
                    className={`px-3 py-1 text-xs font-medium rounded-xs transition-colors cursor-pointer ${
                      activeTab === 'finish' ? 'bg-[#C59B27] text-[#1B0D07] font-semibold' : 'text-[#FAF6F0]/70 hover:text-white'
                    }`}
                  >
                    Finish & Flavor
                  </button>
                  <button
                    onClick={() => setActiveTab('tiers')}
                    className={`px-3 py-1 text-xs font-medium rounded-xs transition-colors cursor-pointer ${
                      activeTab === 'tiers' ? 'bg-[#C59B27] text-[#1B0D07] font-semibold' : 'text-[#FAF6F0]/70 hover:text-white'
                    }`}
                  >
                    Tiers & Scale
                  </button>
                  <button
                    onClick={() => setActiveTab('layers')}
                    className={`px-3 py-1 text-xs font-medium rounded-xs transition-colors cursor-pointer ${
                      activeTab === 'layers' ? 'bg-[#C59B27] text-[#1B0D07] font-semibold' : 'text-[#FAF6F0]/70 hover:text-white'
                    }`}
                  >
                    Exploded View
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsAutoRotating(!isAutoRotating)}
                    aria-label="Toggle auto rotation"
                    className={`px-2.5 py-1 text-xs rounded-xs border transition-colors flex items-center gap-1 cursor-pointer ${
                      isAutoRotating
                        ? 'bg-[#C59B27]/20 border-[#C59B27] text-[#F3D082]'
                        : 'border-white/20 text-[#FAF6F0]/60 hover:text-white'
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isAutoRotating ? 'Rotating' : 'Paused'}</span>
                  </button>

                  <button
                    onClick={handleOrderCustomCake}
                    className="px-4 py-1.5 bg-[#C59B27] hover:bg-[#D4A373] text-[#1B0D07] text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Order Design · ${(selectedFinish.price + (tierCount - 1) * 22).toFixed(2)}</span>
                  </button>
                </div>
              </div>

              {/* Tab Contents */}
              <div className="pt-3">
                {activeTab === 'finish' && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {FLAVOR_FINISHES.map((finish) => (
                      <button
                        key={finish.id}
                        onClick={() => setSelectedFinish(finish)}
                        className={`p-2.5 rounded-sm border text-left transition-all cursor-pointer ${
                          selectedFinish.id === finish.id
                            ? 'bg-[#2B170E] border-[#C59B27] shadow-sm'
                            : 'bg-white/5 border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-white/30 shrink-0"
                            style={{ backgroundColor: finish.glazeColor }}
                          />
                          <p className="text-xs font-medium text-[#FAF6F0] truncate">{finish.name}</p>
                        </div>
                        <p className="text-[10px] text-[#FAF6F0]/60 line-clamp-1">{finish.description}</p>
                      </button>
                    ))}
                  </div>
                )}

                {activeTab === 'tiers' && (
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs text-[#FAF6F0]/80">Select cake height & tiers:</p>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3].map((count) => (
                        <button
                          key={count}
                          onClick={() => setTierCount(count)}
                          className={`px-4 py-2 text-xs font-semibold rounded-xs border transition-colors cursor-pointer ${
                            tierCount === count
                              ? 'bg-[#C59B27] text-[#1B0D07] border-[#C59B27]'
                              : 'bg-white/5 border-white/20 text-[#FAF6F0] hover:bg-white/10'
                          }`}
                        >
                          {count} {count === 1 ? 'Tier' : 'Tiers'}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'layers' && (
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#FAF6F0]/80 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#F3D082]" />
                        <span>Exploded Layer Separation</span>
                      </span>
                      <span className="font-mono text-[#F3D082]">{Math.round(explodedVal * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={explodedVal}
                      onChange={(e) => setExplodedVal(parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-[#2B170E] rounded-lg appearance-none cursor-pointer accent-[#C59B27]"
                    />
                    <div className="flex justify-between text-[10px] text-[#FAF6F0]/50">
                      <span>Assembled Cake</span>
                      <span>Exploded Anatomy Inspection</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
