/**
 * Technical Screenshot & System Gallery Controller
 * Lightbox viewer, technical captions, and Unity Editor inspector showcases.
 */

const GALLERY_DATA = [
  {
    title: "NavMesh AI Detection Gizmos & State Visualizer",
    category: "ai",
    tech: "Unity Editor / Custom Gizmos",
    caption: "Custom in-editor debug gizmos drawing enemy visual cones, path waypoint vectors, and current FSM state above actor heads in real time.",
    canvasPattern: "gizmo"
  },
  {
    title: "Stasis Run Time-Freeze Post-Processing Volume",
    category: "gameplay",
    tech: "URP / Volume Profiles / Shaders",
    caption: "Color grading shift, chromatic aberration distortion, and radial motion blur activated during temporal freeze sequences.",
    canvasPattern: "vignette"
  },
  {
    title: "Unity Profiler: Before vs After Object Pooling",
    category: "profiler",
    tech: "Unity Profiler / Deep Profiling",
    caption: "Demonstrating GC Alloc reduction from 14.8 KB/frame down to 0.0 B/frame after replacing Instantiate/Destroy with Generic Object Pools.",
    canvasPattern: "profiler"
  },
  {
    title: "Submarine Hydrodynamics & Water Caustics Mesh",
    category: "environment",
    tech: "Shader Graph / Physics",
    caption: "Dynamic buoyancy force vectors plotted against procedural ocean wave height displacement.",
    canvasPattern: "water"
  }
];

class GalleryManager {
  constructor() {
    this.container = document.getElementById('gallery-grid');
    this.init();
  }

  init() {
    if (!this.container) return;
    this.render();
  }

  render() {
    this.container.innerHTML = '';

    GALLERY_DATA.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'cyber-card';
      card.style.cursor = 'pointer';
      card.innerHTML = `
        <div style="position: relative; width: 100%; height: 180px; background: #06090e; border-radius: 4px; overflow: hidden; border: 1px solid var(--border-color); margin-bottom: 0.75rem;">
          <canvas class="gallery-preview-canvas" data-pattern="${item.canvasPattern}" style="width: 100%; height: 100%; display: block;"></canvas>
          <span style="position: absolute; top: 0.6rem; left: 0.6rem; background: rgba(0,0,0,0.75); border: 1px solid var(--accent-primary); color: var(--accent-primary); font-family: var(--font-mono); font-size: 0.7rem; padding: 0.2rem 0.5rem; border-radius: 3px;">
            ${item.tech}
          </span>
        </div>
        <h4 style="font-family: var(--font-display); font-size: 1rem; color: var(--text-primary); margin-bottom: 0.35rem;">${item.title}</h4>
        <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.4;">${item.caption}</p>
      `;

      this.container.appendChild(card);
    });

    this.initCanvases();
  }

  initCanvases() {
    const canvases = this.container.querySelectorAll('.gallery-preview-canvas');
    canvases.forEach(cvs => {
      const ctx = cvs.getContext('2d');
      cvs.width = cvs.parentElement.clientWidth || 320;
      cvs.height = cvs.parentElement.clientHeight || 180;
      const pattern = cvs.dataset.pattern;

      ctx.fillStyle = '#0a0d14';
      ctx.fillRect(0, 0, cvs.width, cvs.height);

      if (pattern === 'gizmo') {
        // Draw AI Gizmo wires
        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cvs.width / 2, cvs.height / 2, 40, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#ff0055';
        ctx.beginPath();
        ctx.moveTo(cvs.width / 2, cvs.height / 2);
        ctx.lineTo(cvs.width / 2 + 50, cvs.height / 2 - 30);
        ctx.stroke();
      } else if (pattern === 'profiler') {
        // Profiler graph bars
        ctx.fillStyle = 'rgba(57, 255, 20, 0.4)';
        for (let i = 0; i < 20; i++) {
          const h = 20 + Math.sin(i * 0.5) * 15;
          ctx.fillRect(20 + i * 14, cvs.height - h - 20, 10, h);
        }
        ctx.strokeStyle = '#39ff14';
        ctx.beginPath();
        ctx.moveTo(20, cvs.height - 40);
        ctx.lineTo(cvs.width - 20, cvs.height - 40);
        ctx.stroke();
      } else if (pattern === 'vignette') {
        const grad = ctx.createRadialGradient(cvs.width / 2, cvs.height / 2, 10, cvs.width / 2, cvs.height / 2, 90);
        grad.addColorStop(0, '#ff7700');
        grad.addColorStop(1, '#05070c');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cvs.width, cvs.height);
      } else {
        // Water curves
        ctx.strokeStyle = '#00d2ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x < cvs.width; x += 5) {
          const y = cvs.height / 2 + Math.sin(x * 0.05) * 15;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.galleryManager = new GalleryManager();
});
