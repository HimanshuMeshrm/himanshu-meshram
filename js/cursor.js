/**
 * Custom Sci-Fi Game Cursor with Recoil, State Shifts, and Spark Trail
 */

class GameCursor {
  constructor() {
    this.cursor = document.getElementById('custom-cursor');
    this.mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    this.pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    this.particles = [];
    this.canvas = null;
    this.ctx = null;
    this.isHovered = false;

    this.initCanvas();
    this.bindEvents();
    this.render();
  }

  initCanvas() {
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'cursor-trail-canvas';
    this.canvas.style.position = 'fixed';
    this.canvas.style.inset = '0';
    this.canvas.style.pointerEvents = 'none';
    this.canvas.style.zIndex = '99998';
    document.body.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  bindEvents() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;

      // Spawn subtle particle sparks
      if (Math.random() < 0.3) {
        this.particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          size: Math.random() * 2 + 1,
          life: 1.0,
          color: getComputedStyle(document.documentElement).getPropertyValue('--cursor-color').trim() || '#ff7700'
        });
      }
    });

    window.addEventListener('mousedown', (e) => {
      if (this.cursor) this.cursor.classList.add('cursor-click');
      // Spawn burst of particles on click
      const color = getComputedStyle(document.documentElement).getPropertyValue('--cursor-color').trim() || '#ff7700';
      for (let i = 0; i < 8; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1.5;
        this.particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 3 + 1.5,
          life: 1.0,
          color: color
        });
      }
    });

    window.addEventListener('mouseup', () => {
      if (this.cursor) this.cursor.classList.remove('cursor-click');
    });

    // Check hover states
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('button, a, .skill-node, .project-card, .hud-icon-btn, .canvas-tag-btn, .filter-btn, input, textarea')) {
        if (this.cursor) this.cursor.classList.add('cursor-hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest('button, a, .skill-node, .project-card, .hud-icon-btn, .canvas-tag-btn, .filter-btn, input, textarea')) {
        if (this.cursor) this.cursor.classList.remove('cursor-hover');
      }
    });
  }

  render() {
    // Smooth lerp cursor position
    this.pos.x += (this.mouse.x - this.pos.x) * 0.45;
    this.pos.y += (this.mouse.y - this.pos.y) * 0.45;

    if (this.cursor) {
      this.cursor.style.left = `${this.pos.x}px`;
      this.cursor.style.top = `${this.pos.y}px`;
    }

    // Render & update trail particles
    if (this.ctx) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.035;

        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }

        this.ctx.save();
        this.ctx.globalAlpha = p.life;
        this.ctx.fillStyle = p.color;
        this.ctx.shadowBlur = 8;
        this.ctx.shadowColor = p.color;
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
      }
    }

    requestAnimationFrame(() => this.render());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.gameCursor = new GameCursor();
});
