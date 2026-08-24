/**
 * Interactive 3D Hero Scene with Three.js
 * Cybernetic Core, dynamic vertex displacement, particle vortex, and camera modes.
 */

class HeroScene3D {
  constructor() {
    this.container = document.querySelector('.hero-3d-wrapper');
    this.canvas = document.getElementById('three-canvas');
    if (!this.canvas || !window.THREE) return;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.coreGroup = null;
    this.innerMesh = null;
    this.outerRings = [];
    this.orbitShards = [];
    this.particles = null;
    this.pointLight = null;

    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.isDragging = false;
    this.previousMousePosition = { x: 0, y: 0 };
    this.rotationVelocity = { x: 0.002, y: 0.003 };

    this.mode = 'orbit'; // 'orbit', 'explode', 'wireframe', 'cinematic'
    this.explodeFactor = 0;
    this.isWireframe = false;

    this.init();
  }

  init() {
    const THREE = window.THREE;
    const width = this.container.clientWidth || 600;
    const height = this.container.clientHeight || 500;

    // Scene
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x0a0c10, 0.04);

    // Camera
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.set(0, 0, 14);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lights
    const ambientLight = new THREE.AmbientLight(0x223344, 1.2);
    this.scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xff7700, 2.5);
    dirLight1.position.set(10, 10, 10);
    this.scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x00d2ff, 2.0);
    dirLight2.position.set(-10, -10, -10);
    this.scene.add(dirLight2);

    this.pointLight = new THREE.PointLight(0xffaa00, 3, 20);
    this.pointLight.position.set(0, 0, 5);
    this.scene.add(this.pointLight);

    // Build Construct
    this.createCyberCore();
    this.createParticleField();
    this.bindEvents();
    this.animate();
  }

  createCyberCore() {
    const THREE = window.THREE;
    this.coreGroup = new THREE.Group();

    // 1. Inner Glowing Icosahedron
    const innerGeo = new THREE.IcosahedronGeometry(2.2, 1);
    this.innerMat = new THREE.MeshStandardMaterial({
      color: 0x111625,
      emissive: 0xff5500,
      emissiveIntensity: 0.35,
      roughness: 0.2,
      metalness: 0.85,
      wireframe: false
    });
    this.innerMesh = new THREE.Mesh(innerGeo, this.innerMat);
    this.coreGroup.add(this.innerMesh);

    // 2. High-Tech Gimbal Rings
    const ringGeo1 = new THREE.TorusGeometry(3.2, 0.08, 16, 100);
    const ringGeo2 = new THREE.TorusGeometry(3.7, 0.06, 16, 100);
    const ringGeo3 = new THREE.TorusGeometry(4.2, 0.04, 16, 100);

    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x8899aa,
      metalness: 0.9,
      roughness: 0.1,
      wireframe: false
    });

    const r1 = new THREE.Mesh(ringGeo1, ringMat);
    const r2 = new THREE.Mesh(ringGeo2, ringMat);
    const r3 = new THREE.Mesh(ringGeo3, ringMat);

    this.coreGroup.add(r1);
    this.coreGroup.add(r2);
    this.coreGroup.add(r3);
    this.outerRings = [r1, r2, r3];

    // 3. Orbiting Sci-Fi Shards
    this.orbitShards = [];
    for (let i = 0; i < 24; i++) {
      const shardGeo = new THREE.ConeGeometry(0.25, 0.9, 4);
      const shardMat = new THREE.MeshStandardMaterial({
        color: 0x00d2ff,
        emissive: 0x004488,
        emissiveIntensity: 0.4,
        roughness: 0.3,
        metalness: 0.8
      });
      const shard = new THREE.Mesh(shardGeo, shardMat);
      
      const phi = Math.acos(-1 + (2 * i) / 24);
      const theta = Math.sqrt(24 * Math.PI) * phi;
      const radius = 4.8;

      shard.position.set(
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi)
      );
      shard.lookAt(0, 0, 0);
      shard.userData = {
        basePos: shard.position.clone(),
        rotSpeed: Math.random() * 0.02 + 0.01,
        orbitRadius: radius
      };

      this.coreGroup.add(shard);
      this.orbitShards.push(shard);
    }

    this.scene.add(this.coreGroup);
  }

  createParticleField() {
    const THREE = window.THREE;
    const count = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const c1 = new THREE.Color(0xff7700);
    const c2 = new THREE.Color(0x00d2ff);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = 5 + Math.random() * 15;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      positions[i3] = radius * Math.cos(theta) * Math.cos(phi);
      positions[i3 + 1] = radius * Math.sin(phi);
      positions[i3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      const mixed = c1.clone().lerp(c2, Math.random());
      colors[i3] = mixed.r;
      colors[i3 + 1] = mixed.g;
      colors[i3 + 2] = mixed.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
  }

  bindEvents() {
    window.addEventListener('resize', () => this.onResize());

    this.container.addEventListener('mousemove', (e) => {
      const rect = this.container.getBoundingClientRect();
      this.mouse.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    });

    this.container.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      const deltaX = e.clientX - this.previousMousePosition.x;
      const deltaY = e.clientY - this.previousMousePosition.y;

      if (this.coreGroup) {
        this.coreGroup.rotation.y += deltaX * 0.008;
        this.coreGroup.rotation.x += deltaY * 0.008;
      }

      this.previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    // Tag button controls
    const tagBtns = document.querySelectorAll('.canvas-tag-btn');
    tagBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        tagBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.mode;
        this.setMode(mode);
      });
    });
  }

  setMode(mode) {
    this.mode = mode;
    if (mode === 'wireframe') {
      this.isWireframe = !this.isWireframe;
      this.innerMat.wireframe = this.isWireframe;
      this.outerRings.forEach(r => r.material.wireframe = this.isWireframe);
      if (window.achievementSystem) window.achievementSystem.addXP(15);
    } else if (mode === 'explode') {
      this.explodeFactor = this.explodeFactor > 0 ? 0 : 2.5;
      if (window.achievementSystem) window.achievementSystem.addXP(20);
    } else if (mode === 'orbit') {
      this.explodeFactor = 0;
      this.innerMat.wireframe = false;
      this.isWireframe = false;
      this.outerRings.forEach(r => r.material.wireframe = false);
    } else if (mode === 'cinematic') {
      this.explodeFactor = 0.5;
    }
  }

  onResize() {
    if (!this.renderer || !this.camera) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const time = performance.now() * 0.001;

    // Smooth mouse lerp
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.08;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.08;

    if (this.coreGroup && !this.isDragging) {
      if (this.mode === 'cinematic') {
        this.coreGroup.rotation.y = Math.sin(time * 0.6) * 0.8;
        this.coreGroup.rotation.x = Math.cos(time * 0.4) * 0.5;
        this.camera.position.x = Math.sin(time * 0.5) * 3;
        this.camera.position.y = Math.cos(time * 0.3) * 2;
        this.camera.lookAt(0, 0, 0);
      } else {
        this.coreGroup.rotation.y += 0.006 + this.mouse.x * 0.01;
        this.coreGroup.rotation.x += 0.003 - this.mouse.y * 0.01;
      }
    }

    // Rings independent rotation
    if (this.outerRings.length === 3) {
      this.outerRings[0].rotation.x += 0.012;
      this.outerRings[0].rotation.y += 0.008;

      this.outerRings[1].rotation.y += 0.015;
      this.outerRings[1].rotation.z += 0.009;

      this.outerRings[2].rotation.z += 0.008;
      this.outerRings[2].rotation.x += 0.011;
    }

    // Orbiting shards with explode factor
    this.orbitShards.forEach((shard, idx) => {
      const base = shard.userData.basePos;
      const targetRadius = shard.userData.orbitRadius + this.explodeFactor;
      const normalized = base.clone().normalize();
      shard.position.lerp(normalized.multiplyScalar(targetRadius), 0.1);
      shard.rotation.x += shard.userData.rotSpeed;
      shard.rotation.y += shard.userData.rotSpeed;
    });

    // Particle field slow swirl
    if (this.particles) {
      this.particles.rotation.y = time * 0.05;
      this.particles.rotation.x = Math.sin(time * 0.02) * 0.1;
    }

    // Point Light follows mouse
    if (this.pointLight) {
      this.pointLight.position.x = this.mouse.x * 6;
      this.pointLight.position.y = this.mouse.y * 6;
    }

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Init when THREE is loaded
  if (window.THREE) {
    window.heroScene = new HeroScene3D();
  } else {
    window.addEventListener('load', () => {
      if (window.THREE) window.heroScene = new HeroScene3D();
    });
  }
});
