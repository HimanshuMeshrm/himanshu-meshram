/**
 * Gameplay Video Showcase Controller
 * Interactive simulated video player with gameplay breakdown notes and timestamp navigation.
 */

const VIDEO_SHOWCASE_DATA = [
  {
    id: "video-ai-navmesh",
    title: "Enemy AI & NavMesh State Machine",
    duration: "0:45",
    tags: ["Unity", "NavMesh", "FSM", "Sensory Detection"],
    desc: "Demonstration of modular state-driven enemy AI transitioning between Patrol, Field-of-View Detection, Flanking maneuvers, and Attack animations with zero pathfinding lag.",
    canvasType: "ai"
  },
  {
    id: "video-inventory",
    title: "Grid Inventory & Item Inspection",
    duration: "0:30",
    tags: ["C# Events", "UI Toolkit", "Drag & Drop", "ScriptableObjects"],
    desc: "Grid inventory system supporting item rotation (1x2, 2x2, 3x3), real-time weight limits, quick-slot hotkeys, and ScriptableObject item definition.",
    canvasType: "inventory"
  },
  {
    id: "video-character-controller",
    title: "Kinematic 3D Character Controller & Cinemachine",
    duration: "0:40",
    tags: ["Unity Input System", "Cinemachine", "Wall Running", "Time Dash"],
    desc: "Custom physics-driven movement with snappy ground checks, slope sliding, wall-running momentum, and Cinemachine camera impulse responses.",
    canvasType: "character"
  },
  {
    id: "video-object-pool",
    title: "High-Volume Object Pooling & Particle VFX",
    duration: "0:35",
    tags: ["Object Pooling", "Optimization", "0 GC Allocations", "VFX"],
    desc: "Stress test spawning 600+ concurrent projectiles and explosion particles per second at locked 60 FPS on mobile with 0 Garbage Collection spikes.",
    canvasType: "pool"
  }
];

class VideoShowcase {
  constructor() {
    this.container = document.getElementById('video-showcase-grid');
    this.init();
  }

  init() {
    if (!this.container) return;
    this.renderVideos();
  }

  renderVideos() {
    this.container.innerHTML = '';

    VIDEO_SHOWCASE_DATA.forEach(v => {
      const card = document.createElement('div');
      card.className = 'cyber-card';
      card.style.display = 'flex';
      card.style.flexDirection = 'column';
      card.innerHTML = `
        <div style="position: relative; width: 100%; height: 200px; background: #070a0f; border-radius: 4px; overflow: hidden; border: 1px solid var(--border-color); margin-bottom: 1rem;">
          <canvas class="video-preview-canvas" data-type="${v.canvasType}" style="width: 100%; height: 100%; display: block;"></canvas>
          <div style="position: absolute; bottom: 0.75rem; right: 0.75rem; background: rgba(0,0,0,0.8); color: var(--accent-primary); font-family: var(--font-mono); font-size: 0.75rem; padding: 0.2rem 0.5rem; border-radius: 3px; border: 1px solid var(--accent-primary);">
            ▶ ${v.duration} DEMO
          </div>
          <div style="position: absolute; top: 0.75rem; left: 0.75rem; background: rgba(0,0,0,0.7); font-family: var(--font-mono); font-size: 0.7rem; color: #ffffff; padding: 0.2rem 0.5rem; border-radius: 3px;">
            60 FPS RECORDING
          </div>
        </div>

        <h4 style="font-family: var(--font-display); font-size: 1.1rem; color: var(--text-primary); margin-bottom: 0.5rem;">${v.title}</h4>
        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1rem; flex-grow: 1;">${v.desc}</p>
        
        <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
          ${v.tags.map(t => `<span class="tech-pill">${t}</span>`).join('')}
        </div>
      `;

      this.container.appendChild(card);
    });

    this.initVideoCanvases();
  }

  initVideoCanvases() {
    const canvases = this.container.querySelectorAll('.video-preview-canvas');
    canvases.forEach(cvs => {
      const ctx = cvs.getContext('2d');
      cvs.width = cvs.parentElement.clientWidth || 360;
      cvs.height = cvs.parentElement.clientHeight || 200;
      const type = cvs.dataset.type;
      let tick = 0;

      const render = () => {
        tick += 0.03;
        ctx.fillStyle = '#06080d';
        ctx.fillRect(0, 0, cvs.width, cvs.height);

        // Grid lines
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.06)';
        for (let x = 0; x < cvs.width; x += 20) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, cvs.height);
          ctx.stroke();
        }

        ctx.save();
        if (type === 'ai') {
          // AI Patrol & Detection Cone
          const agentX = cvs.width / 2 + Math.sin(tick) * 60;
          const agentY = cvs.height / 2;

          ctx.fillStyle = '#ff0055';
          ctx.beginPath();
          ctx.arc(agentX, agentY, 8, 0, Math.PI * 2);
          ctx.fill();

          // Field of view cone
          ctx.fillStyle = 'rgba(255, 0, 85, 0.15)';
          ctx.beginPath();
          ctx.moveTo(agentX, agentY);
          ctx.arc(agentX, agentY, 55, -0.5 + Math.sin(tick * 1.5) * 0.3, 0.5 + Math.sin(tick * 1.5) * 0.3);
          ctx.closePath();
          ctx.fill();

          // Target Player
          ctx.fillStyle = '#00f0ff';
          ctx.beginPath();
          ctx.arc(cvs.width / 2 + 50, cvs.height / 2 - 30, 7, 0, Math.PI * 2);
          ctx.fill();
        } else if (type === 'inventory') {
          // Grid slots
          ctx.strokeStyle = '#ff7700';
          ctx.lineWidth = 1.5;
          for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 5; c++) {
              ctx.strokeRect(cvs.width / 2 - 80 + c * 32, cvs.height / 2 - 45 + r * 30, 28, 26);
            }
          }
          // Highlighted selected item
          ctx.fillStyle = 'rgba(255, 119, 0, 0.4)';
          ctx.fillRect(cvs.width / 2 - 80 + (Math.floor(tick) % 5) * 32, cvs.height / 2 - 45, 28, 26);
        } else if (type === 'character') {
          // Character Jump Arc & Dash Trail
          const px = cvs.width / 2 + Math.cos(tick) * 70;
          const py = cvs.height / 2 + Math.abs(Math.sin(tick * 2)) * -40;

          // Ghost trails
          ctx.fillStyle = 'rgba(0, 240, 255, 0.3)';
          ctx.fillRect(px - 15, py - 6, 12, 12);

          ctx.fillStyle = '#00f0ff';
          ctx.fillRect(px, py, 14, 14);

          // Floor
          ctx.strokeStyle = '#39ff14';
          ctx.beginPath();
          ctx.moveTo(30, cvs.height / 2 + 10);
          ctx.lineTo(cvs.width - 30, cvs.height / 2 + 10);
          ctx.stroke();
        } else {
          // Object Pool Projectile storm
          for (let i = 0; i < 15; i++) {
            const angle = tick + (i * Math.PI * 2) / 15;
            const dist = (tick * 40 + i * 12) % 90;
            const x = cvs.width / 2 + Math.cos(angle) * dist;
            const y = cvs.height / 2 + Math.sin(angle) * dist;

            ctx.fillStyle = '#ffaa00';
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      };

      setInterval(render, 40);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.videoShowcase = new VideoShowcase();
});
