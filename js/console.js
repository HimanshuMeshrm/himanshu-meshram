/**
 * Quake-Style In-Game Developer Console (`~` or HUD trigger)
 * Rich CLI with cheat codes, matrix overlays, and system controls.
 */

class DevConsole {
  constructor() {
    this.modal = document.getElementById('dev-console-modal');
    this.output = document.getElementById('console-output');
    this.input = document.getElementById('console-input');
    this.isOpen = false;

    this.history = [];
    this.historyIndex = -1;

    this.commands = {
      help: "List all available console commands",
      skills: "Display developer skill arsenal and masteries",
      projects: "Show shipped game projects",
      play: "Launch and focus the Cyber-Breach 2088 arcade mini-game",
      theme: "Switch engine theme (Usage: theme <unreal|cyberpunk|retro|elden>)",
      godmode: "⚡ CHEAT: Max out XP to Level 99 and unlock all achievements",
      matrix: "Toggle green Matrix digital rain overlay",
      noclip: "Toggle zero-gravity floating effect on UI cards",
      spawnparticles: "Spawn celebratory plasma particle burst",
      stats: "Display live render telemetry and memory stats",
      clear: "Clear the console log",
      contact: "Jump straight to the Transmission Terminal",
      whoami: "Print game developer profile overview"
    };

    this.init();
  }

  init() {
    this.bindEvents();
    this.print("SYSTEM READY. Press '~' or click HUD icon to toggle console.", "system");
    this.print("Type 'help' to view available commands.", "system");
  }

  bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        this.toggle();
      }
      if (this.isOpen && e.key === 'Escape') {
        this.close();
      }
    });

    if (this.input) {
      this.input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const val = this.input.value.trim();
          if (val) {
            this.execute(val);
            this.history.push(val);
            this.historyIndex = this.history.length;
            this.input.value = '';
          }
        } else if (e.key === 'ArrowUp') {
          if (this.historyIndex > 0) {
            this.historyIndex--;
            this.input.value = this.history[this.historyIndex];
          }
        } else if (e.key === 'ArrowDown') {
          if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.input.value = this.history[this.historyIndex];
          } else {
            this.historyIndex = this.history.length;
            this.input.value = '';
          }
        } else if (e.key === 'Tab') {
          e.preventDefault();
          this.autocomplete(this.input.value);
        }
      });
    }
  }

  toggle() {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.modal.classList.add('open');
      setTimeout(() => this.input.focus(), 100);
      if (window.soundFX) window.soundFX.playClick();
      if (window.achievementSystem) {
        window.achievementSystem.unlock("CONSOLE_HACKER", "Terminal Hacker", "Accessed the Quake Developer Console!");
      }
    } else {
      this.modal.classList.remove('open');
    }
  }

  close() {
    this.isOpen = false;
    this.modal.classList.remove('open');
  }

  print(text, type = "normal") {
    if (!this.output) return;
    const line = document.createElement('div');
    line.className = `console-line ${type}`;
    line.textContent = text;
    this.output.appendChild(line);
    this.output.scrollTop = this.output.scrollHeight;
  }

  autocomplete(val) {
    const keys = Object.keys(this.commands);
    const match = keys.find(k => k.startsWith(val.toLowerCase()));
    if (match) {
      this.input.value = match;
    }
  }

  execute(cmdStr) {
    this.print(`> ${cmdStr}`, "user");
    const parts = cmdStr.split(' ');
    const cmd = parts[0].toLowerCase();
    const arg = parts[1] ? parts[1].toLowerCase() : null;

    if (window.achievementSystem) window.achievementSystem.addXP(10);

    switch (cmd) {
      case 'help':
        this.print("--- AVAILABLE COMMANDS ---", "system");
        Object.entries(this.commands).forEach(([k, desc]) => {
          this.print(`  ${k.padEnd(16, ' ')} : ${desc}`, "normal");
        });
        break;

      case 'skills':
        this.print("--- CORE ARSENAL ---", "success");
        this.print("  [C++20/23]        : Level 5/5 (Master)", "normal");
        this.print("  [Unreal Engine 5] : Level 5/5 (GAS, MassEntity, Chaos)", "normal");
        this.print("  [HLSL / Shaders]  : Level 5/5 (Raymarching, Compute)", "normal");
        this.print("  [Multiplayer]     : Level 4/5 (Rollback Netcode)", "normal");
        this.print("  [AI & GOAP]       : Level 4/5 (Behavior Trees)", "normal");
        break;

      case 'projects':
        this.print("--- FEATURED PROJECTS ---", "success");
        this.print("  • Stasis Run (Freeze Run) — Unity 3D / C# Mobile", "normal");
        this.print("  • More upcoming games in active development!", "normal");
        break;

      case 'play':
        this.print("Navigating to Stasis Run Showcase...", "success");
        const gameSec = document.getElementById('stasis-run-showcase');
        if (gameSec) gameSec.scrollIntoView({ behavior: 'smooth' });
        this.close();
        break;

      case 'theme':
        if (['unreal', 'cyberpunk', 'retro', 'elden'].includes(arg)) {
          if (window.hud) window.hud.setTheme(arg);
          this.print(`Theme switched to: ${arg.toUpperCase()}`, "success");
        } else {
          this.print("Invalid theme. Options: unreal, cyberpunk, retro, elden", "error");
        }
        break;

      case 'godmode':
        this.print("⚡ GODMODE ENABLED: XP maxed to 9999, all achievements unlocked!", "success");
        if (window.soundFX) window.soundFX.playAchievement();
        if (window.achievementSystem) {
          window.achievementSystem.enableGodMode();
        }
        break;

      case 'matrix':
        this.toggleMatrix();
        break;

      case 'noclip':
        document.querySelectorAll('.cyber-card, .project-card').forEach(el => {
          el.classList.toggle('float-effect');
        });
        this.print("Noclip gravity status toggled.", "success");
        break;

      case 'spawnparticles':
        this.print("Plasma fireworks ignited!", "success");
        if (window.gameCursor) {
          for (let i = 0; i < 40; i++) {
            window.gameCursor.particles.push({
              x: window.innerWidth / 2 + (Math.random() - 0.5) * 400,
              y: window.innerHeight / 2 + (Math.random() - 0.5) * 300,
              vx: (Math.random() - 0.5) * 8,
              vy: (Math.random() - 0.5) * 8,
              size: Math.random() * 4 + 2,
              life: 1.0,
              color: '#00f0ff'
            });
          }
        }
        break;

      case 'stats':
        const fps = window.hud ? window.hud.fps : 60;
        this.print(`Render FPS: ${fps} | Active Viewport: ${window.innerWidth}x${window.innerHeight}`, "normal");
        this.print(`WebGL Context: Available | Web Audio: Active`, "normal");
        break;

      case 'clear':
        if (this.output) this.output.innerHTML = '';
        break;

      case 'contact':
        const cSec = document.getElementById('contact-section');
        if (cSec) cSec.scrollIntoView({ behavior: 'smooth' });
        this.close();
        break;

      case 'whoami':
        this.print("Game Developer & Engine Programmer. 7+ Years Experience across AAA & Indie.", "success");
        this.print("Specialized in low-level C++, Unreal Engine 5, HLSL Shaders, and High-Performance Netcode.", "normal");
        break;

      default:
        this.print(`Unknown command: '${cmd}'. Type 'help' for available commands.`, "error");
        break;
    }
  }

  toggleMatrix() {
    let cvs = document.getElementById('matrix-canvas');
    if (!cvs) {
      cvs = document.createElement('canvas');
      cvs.id = 'matrix-canvas';
      document.body.appendChild(cvs);
      this.initMatrixRain(cvs);
    }
    cvs.classList.toggle('matrix-active');
    const isActive = cvs.classList.contains('matrix-active');
    this.print(`Matrix digital rain: ${isActive ? "ACTIVE" : "DISABLED"}`, "success");
  }

  initMatrixRain(cvs) {
    const ctx = cvs.getContext('2d');
    cvs.width = window.innerWidth;
    cvs.height = window.innerHeight;
    const cols = Math.floor(cvs.width / 20);
    const drops = Array(cols).fill(1);
    const chars = "01010101アイウエオカキクケコサシスセソタチツテト0123456789";

    setInterval(() => {
      if (!cvs.classList.contains('matrix-active')) return;
      ctx.fillStyle = 'rgba(5, 5, 10, 0.08)';
      ctx.fillRect(0, 0, cvs.width, cvs.height);

      ctx.fillStyle = '#00f0ff';
      ctx.font = '14px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * 20, drops[i] * 20);
        if (drops[i] * 20 > cvs.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 40);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.devConsole = new DevConsole();
});
