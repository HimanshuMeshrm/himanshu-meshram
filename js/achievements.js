/**
 * Gamer Profile, Real-Time XP & Secret Achievements System
 * Konami Code detection, toast notification stack, and progression.
 */

class AchievementSystem {
  constructor() {
    this.toastContainer = document.getElementById('achievement-toast-container');
    this.levelBadge = document.getElementById('gamer-level-badge');
    this.xpFill = document.getElementById('gamer-xp-fill');

    this.xp = parseInt(localStorage.getItem('gamedev_xp') || '120', 10);
    this.unlocked = JSON.parse(localStorage.getItem('gamedev_achievements') || '{}');
    this.themesTried = new Set();
    this.konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    this.konamiIndex = 0;

    this.init();
  }

  init() {
    this.updateXPUI();
    this.bindKonamiCode();

    // Unlock First Contact after short delay
    setTimeout(() => {
      this.unlock("FIRST_CONTACT", "First Contact", "Booted up the Game Developer Portfolio OS!");
    }, 1200);
  }

  calculateLevel() {
    return Math.floor(Math.sqrt(this.xp / 50)) + 1;
  }

  addXP(amount) {
    const oldLevel = this.calculateLevel();
    this.xp += amount;
    localStorage.setItem('gamedev_xp', this.xp.toString());
    const newLevel = this.calculateLevel();

    this.updateXPUI();

    if (newLevel > oldLevel) {
      if (window.soundFX) window.soundFX.playUpgrade();
      this.showToast("LEVEL UP! 🚀", `Congratulations! You reached Level ${newLevel}!`);
    }
  }

  updateXPUI() {
    const level = this.calculateLevel();
    const currentLevelBaseXP = Math.pow(level - 1, 2) * 50;
    const nextLevelXP = Math.pow(level, 2) * 50;
    const progress = Math.min(100, Math.max(5, ((this.xp - currentLevelBaseXP) / (nextLevelXP - currentLevelBaseXP)) * 100));

    if (this.levelBadge) this.levelBadge.textContent = `LVL ${level}`;
    if (this.xpFill) this.xpFill.style.width = `${progress}%`;
  }

  unlock(id, title, desc) {
    if (this.unlocked[id]) return;
    this.unlocked[id] = true;
    localStorage.setItem('gamedev_achievements', JSON.stringify(this.unlocked));

    this.addXP(100);
    if (window.soundFX) window.soundFX.playAchievement();
    this.showToast(`🏆 ACHIEVEMENT: ${title}`, desc);
  }

  showToast(title, desc) {
    if (!this.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'achievement-toast';
    toast.innerHTML = `
      <div class="achievement-icon-box">⭐</div>
      <div>
        <div class="achievement-title-line">${title}</div>
        <div class="achievement-desc-line">${desc}</div>
      </div>
    `;

    this.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 350);
    }, 4500);
  }

  checkThemeAchievement(theme) {
    this.themesTried.add(theme);
    if (this.themesTried.size >= 4) {
      this.unlock("MULTIVERSE_EXPLORER", "Engine Polyglot", "Tested all 4 Visual Engine themes!");
    }
  }

  checkShaderAchievement() {
    this.unlock("SHADER_ARCHITECT", "Shader Wizard", "Synthesized real-time WebGL shaders in the VFX Lab!");
  }

  enableGodMode() {
    this.xp = 99999;
    this.updateXPUI();
    this.unlock("GODMODE_MASTER", "God Mode Ascended", "Invoked the ultimate console cheat code!");
  }

  bindKonamiCode() {
    window.addEventListener('keydown', (e) => {
      if (e.code === this.konamiSequence[this.konamiIndex]) {
        this.konamiIndex++;
        if (this.konamiIndex === this.konamiSequence.length) {
          this.konamiIndex = 0;
          this.unlock("KONAMI_MASTER", "Retro Gamer Extraordinaire", "Entered the legendary 30-Lives Konami Code!");
          if (window.gameCursor) {
            for (let i = 0; i < 50; i++) {
              window.gameCursor.particles.push({
                x: window.innerWidth / 2 + (Math.random() - 0.5) * 500,
                y: window.innerHeight / 2 + (Math.random() - 0.5) * 400,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                size: Math.random() * 5 + 2,
                life: 1.0,
                color: '#39ff14'
              });
            }
          }
        }
      } else {
        this.konamiIndex = 0;
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.achievementSystem = new AchievementSystem();
});
