/**
 * CYBER-BREACH 2088: Playable Arcade Mini-Game
 * Realtime canvas 2D shooter with physics, particles, boss fights, and powerups.
 */

class MiniGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.startScreen = document.getElementById('game-start-screen');
    this.gameOverScreen = document.getElementById('game-over-screen');
    this.startBtn = document.getElementById('btn-start-game');
    this.restartBtn = document.getElementById('btn-restart-game');
    this.finalScoreElem = document.getElementById('final-score');
    this.highScoreElem = document.getElementById('high-score-val');

    this.state = 'MENU'; // 'MENU', 'PLAYING', 'GAMEOVER'
    this.score = 0;
    this.highScore = parseInt(localStorage.getItem('cyberbreach_highscore') || '0', 10);
    this.wave = 1;
    this.lives = 3;
    this.keys = {};
    this.mouse = { x: 0, y: 0, isDown: false };

    // Game Entities
    this.player = null;
    this.bullets = [];
    this.enemyBullets = [];
    this.enemies = [];
    this.particles = [];
    this.powerups = [];
    this.boss = null;

    this.spawnTimer = 0;
    this.lastFrameTime = performance.now();
    this.shakeDuration = 0;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.bindControls();
    if (this.highScoreElem) this.highScoreElem.textContent = this.highScore;

    if (this.startBtn) {
      this.startBtn.addEventListener('click', () => this.startGame());
    }
    if (this.restartBtn) {
      this.restartBtn.addEventListener('click', () => this.startGame());
    }
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (parent) {
      this.canvas.width = parent.clientWidth;
      this.canvas.height = parent.clientHeight || 480;
    }
  }

  bindControls() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;
      if (e.code === 'Space' && this.state === 'PLAYING') {
        e.preventDefault();
        this.firePlayerBullet();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    });

    this.canvas.addEventListener('mousedown', (e) => {
      this.mouse.isDown = true;
      if (this.state === 'PLAYING') {
        this.firePlayerBullet();
      }
    });

    window.addEventListener('mouseup', () => {
      this.mouse.isDown = false;
    });
  }

  startGame() {
    this.resize();
    this.state = 'PLAYING';
    this.score = 0;
    this.wave = 1;
    this.lives = 3;
    this.bullets = [];
    this.enemyBullets = [];
    this.enemies = [];
    this.particles = [];
    this.powerups = [];
    this.boss = null;
    this.spawnTimer = 0;

    this.player = {
      x: this.canvas.width / 2,
      y: this.canvas.height - 60,
      vx: 0,
      vy: 0,
      size: 18,
      speed: 6.5,
      angle: -Math.PI / 2,
      weaponLevel: 1,
      shield: 100,
      hasNaniteShield: false,
      lastShootTime: 0
    };

    if (this.startScreen) this.startScreen.classList.add('hidden');
    if (this.gameOverScreen) this.gameOverScreen.classList.add('hidden');

    if (window.achievementSystem) {
      window.achievementSystem.addXP(10);
    }

    this.lastFrameTime = performance.now();
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  firePlayerBullet() {
    if (!this.player || this.state !== 'PLAYING') return;
    const now = performance.now();
    if (now - this.player.lastShootTime < 130) return;
    this.player.lastShootTime = now;

    if (window.soundFX) window.soundFX.playLaser();

    if (this.player.weaponLevel === 1) {
      this.bullets.push({
        x: this.player.x,
        y: this.player.y - 12,
        vx: 0,
        vy: -11,
        color: '#00f0ff'
      });
    } else if (this.player.weaponLevel >= 2) {
      // Dual & Tri-shot
      [-0.15, 0, 0.15].forEach(angle => {
        this.bullets.push({
          x: this.player.x,
          y: this.player.y - 12,
          vx: Math.sin(angle) * 11,
          vy: -Math.cos(angle) * 11,
          color: '#ff0055'
        });
      });
    }
  }

  triggerScreenShake(duration = 200) {
    this.shakeDuration = duration;
    const wrapper = this.canvas.parentElement;
    if (wrapper) {
      wrapper.classList.add('shake-active');
      setTimeout(() => wrapper.classList.remove('shake-active'), duration);
    }
  }

  spawnEnemy() {
    const types = ['bug', 'glitch', 'drone'];
    const type = types[Math.floor(Math.random() * types.length)];
    const x = 30 + Math.random() * (this.canvas.width - 60);

    let enemy = {
      x: x,
      y: -20,
      type: type,
      hp: type === 'glitch' ? 3 : 1,
      maxHp: type === 'glitch' ? 3 : 1,
      size: type === 'glitch' ? 22 : 15,
      vx: (Math.random() - 0.5) * 3,
      vy: Math.random() * 2 + 1.5,
      color: type === 'bug' ? '#39ff14' : (type === 'glitch' ? '#ff0055' : '#ffaa00'),
      shootCooldown: Math.random() * 100 + 60
    };

    this.enemies.push(enemy);
  }

  spawnBoss() {
    this.boss = {
      x: this.canvas.width / 2,
      y: 80,
      targetY: 80,
      hp: 60,
      maxHp: 60,
      size: 55,
      vx: 3,
      name: "NULL_PTR_EXCEPTION",
      shootTimer: 0,
      color: '#ff0055'
    };

    if (window.achievementSystem) {
      window.achievementSystem.showToast("BOSS ALERT", "NullPointerException has entered the arena!");
    }
  }

  createExplosion(x, y, color = '#ff7700', count = 18) {
    if (window.soundFX) window.soundFX.playExplosion();
    this.triggerScreenShake(150);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 2;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 3 + 2,
        life: 1.0,
        decay: Math.random() * 0.03 + 0.02,
        color: color
      });
    }
  }

  update(dt) {
    if (this.state !== 'PLAYING') return;

    // Player input & velocity
    const p = this.player;
    if (this.keys['KeyA'] || this.keys['ArrowLeft']) p.vx = -p.speed;
    else if (this.keys['KeyD'] || this.keys['ArrowRight']) p.vx = p.speed;
    else p.vx *= 0.8;

    if (this.keys['KeyW'] || this.keys['ArrowUp']) p.vy = -p.speed;
    else if (this.keys['KeyS'] || this.keys['ArrowDown']) p.vy = p.speed;
    else p.vy *= 0.8;

    p.x += p.vx;
    p.y += p.vy;

    // Constrain player
    p.x = Math.max(p.size, Math.min(this.canvas.width - p.size, p.x));
    p.y = Math.max(p.size, Math.min(this.canvas.height - p.size, p.y));

    // Player Bullets
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.x += b.vx;
      b.y += b.vy;
      if (b.y < -20 || b.x < -20 || b.x > this.canvas.width + 20) {
        this.bullets.splice(i, 1);
      }
    }

    // Enemy Bullets
    for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
      const eb = this.enemyBullets[i];
      eb.x += eb.vx;
      eb.y += eb.vy;

      // Hit Player
      const dist = Math.hypot(eb.x - p.x, eb.y - p.y);
      if (dist < p.size) {
        this.enemyBullets.splice(i, 1);
        this.hitPlayer(25);
        continue;
      }

      if (eb.y > this.canvas.height + 20) {
        this.enemyBullets.splice(i, 1);
      }
    }

    // Boss Spawning check
    if (this.score >= 500 && !this.boss && this.wave === 1) {
      this.wave = 2;
      this.spawnBoss();
    }

    // Boss Behavior
    if (this.boss) {
      const b = this.boss;
      b.x += b.vx;
      if (b.x < b.size + 20 || b.x > this.canvas.width - b.size - 20) {
        b.vx *= -1;
      }

      b.shootTimer++;
      if (b.shootTimer % 45 === 0) {
        for (let angle = -0.4; angle <= 0.4; angle += 0.2) {
          this.enemyBullets.push({
            x: b.x,
            y: b.y + b.size / 2,
            vx: Math.sin(angle) * 4.5,
            vy: Math.cos(angle) * 4.5,
            color: '#ff0055'
          });
        }
      }

      // Check Boss hit by bullets
      for (let i = this.bullets.length - 1; i >= 0; i--) {
        const bul = this.bullets[i];
        if (Math.hypot(bul.x - b.x, bul.y - b.y) < b.size) {
          this.bullets.splice(i, 1);
          b.hp -= 1;
          this.createExplosion(bul.x, bul.y, '#ff0055', 4);

          if (b.hp <= 0) {
            this.createExplosion(b.x, b.y, '#ffaa00', 50);
            this.score += 1000;
            this.boss = null;
            if (window.achievementSystem) {
              window.achievementSystem.unlock("BUG_SLAYER", "Null Pointer Exterminator", "Defeated the boss in Cyber-Breach 2088!");
            }
            break;
          }
        }
      }
    }

    // Spawning regular enemies
    this.spawnTimer++;
    if (this.spawnTimer % 60 === 0 && !this.boss) {
      this.spawnEnemy();
    }

    // Update Enemies
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.x += e.vx;
      e.y += e.vy;

      if (e.x < e.size || e.x > this.canvas.width - e.size) e.vx *= -1;

      // Enemy shooting
      e.shootCooldown--;
      if (e.shootCooldown <= 0 && e.type === 'glitch') {
        e.shootCooldown = 120;
        this.enemyBullets.push({
          x: e.x,
          y: e.y + 10,
          vx: (p.x - e.x) * 0.02,
          vy: 4,
          color: '#39ff14'
        });
      }

      // Collision with player bullets
      for (let j = this.bullets.length - 1; j >= 0; j--) {
        const bul = this.bullets[j];
        if (Math.hypot(bul.x - e.x, bul.y - e.y) < e.size + 5) {
          this.bullets.splice(j, 1);
          e.hp -= 1;
          this.createExplosion(bul.x, bul.y, e.color, 6);

          if (e.hp <= 0) {
            this.createExplosion(e.x, e.y, e.color, 16);
            this.score += e.type === 'glitch' ? 150 : 50;

            // Chance to drop powerup
            if (Math.random() < 0.25) {
              this.powerups.push({
                x: e.x,
                y: e.y,
                type: Math.random() < 0.5 ? 'weapon' : 'shield',
                vy: 1.8
              });
            }

            this.enemies.splice(i, 1);
            break;
          }
        }
      }

      // Enemy off screen
      if (e.y > this.canvas.height + 40) {
        this.enemies.splice(i, 1);
      }
    }

    // Powerups
    for (let i = this.powerups.length - 1; i >= 0; i--) {
      const pow = this.powerups[i];
      pow.y += pow.vy;

      if (Math.hypot(pow.x - p.x, pow.y - p.y) < p.size + 15) {
        if (pow.type === 'weapon') {
          p.weaponLevel = 2;
          if (window.soundFX) window.soundFX.playUpgrade();
        } else {
          p.shield = Math.min(100, p.shield + 40);
          p.hasNaniteShield = true;
          if (window.soundFX) window.soundFX.playUpgrade();
        }
        this.createExplosion(pow.x, pow.y, '#00f0ff', 12);
        this.powerups.splice(i, 1);
        continue;
      }

      if (pow.y > this.canvas.height + 20) {
        this.powerups.splice(i, 1);
      }
    }

    // Update Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const part = this.particles[i];
      part.x += part.vx;
      part.y += part.vy;
      part.life -= part.decay;
      if (part.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  hitPlayer(dmg) {
    this.createExplosion(this.player.x, this.player.y, '#ff0055', 20);
    this.player.shield -= dmg;
    if (this.player.shield <= 0) {
      this.lives -= 1;
      this.player.shield = 100;
      this.player.weaponLevel = 1;

      if (this.lives <= 0) {
        this.gameOver();
      }
    }
  }

  gameOver() {
    this.state = 'GAMEOVER';
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem('cyberbreach_highscore', this.highScore.toString());
      if (this.highScoreElem) this.highScoreElem.textContent = this.highScore;
    }
    if (this.finalScoreElem) this.finalScoreElem.textContent = this.score;
    if (this.gameOverScreen) this.gameOverScreen.classList.remove('hidden');

    if (window.achievementSystem) {
      window.achievementSystem.addXP(Math.floor(this.score / 10));
    }
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Dynamic Starfield background in canvas
    ctx.fillStyle = '#05070e';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Grid lines
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x < this.canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.canvas.height);
      ctx.stroke();
    }

    if (this.state !== 'PLAYING') return;

    // Draw Particles
    this.particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Draw Powerups
    this.powerups.forEach(pow => {
      ctx.save();
      ctx.shadowBlur = 15;
      ctx.shadowColor = pow.type === 'weapon' ? '#ff0055' : '#00f0ff';
      ctx.fillStyle = pow.type === 'weapon' ? '#ff0055' : '#00f0ff';
      ctx.fillRect(pow.x - 8, pow.y - 8, 16, 16);
      ctx.restore();
    });

    // Draw Player Bullets
    this.bullets.forEach(b => {
      ctx.save();
      ctx.shadowBlur = 12;
      ctx.shadowColor = b.color;
      ctx.fillStyle = b.color;
      ctx.fillRect(b.x - 2.5, b.y - 10, 5, 16);
      ctx.restore();
    });

    // Draw Enemy Bullets
    this.enemyBullets.forEach(eb => {
      ctx.save();
      ctx.shadowBlur = 10;
      ctx.shadowColor = eb.color;
      ctx.fillStyle = eb.color;
      ctx.beginPath();
      ctx.arc(eb.x, eb.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Draw Enemies
    this.enemies.forEach(e => {
      ctx.save();
      ctx.translate(e.x, e.y);
      ctx.shadowBlur = 12;
      ctx.shadowColor = e.color;
      ctx.fillStyle = e.color;

      if (e.type === 'bug') {
        // Triangle bug
        ctx.beginPath();
        ctx.moveTo(0, e.size);
        ctx.lineTo(-e.size, -e.size);
        ctx.lineTo(e.size, -e.size);
        ctx.closePath();
        ctx.fill();
      } else {
        // Glitch Polygon
        ctx.fillRect(-e.size / 2, -e.size / 2, e.size, e.size);
      }
      ctx.restore();
    });

    // Draw Boss
    if (this.boss) {
      const b = this.boss;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.shadowBlur = 25;
      ctx.shadowColor = b.color;
      ctx.fillStyle = '#1a0510';
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 3;

      ctx.beginPath();
      ctx.arc(0, 0, b.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Boss Health Bar
      ctx.fillStyle = 'rgba(255, 0, 85, 0.3)';
      ctx.fillRect(-b.size, -b.size - 20, b.size * 2, 8);
      ctx.fillStyle = '#ff0055';
      ctx.fillRect(-b.size, -b.size - 20, (b.size * 2) * (b.hp / b.maxHp), 8);
      ctx.restore();
    }

    // Draw Player Ship
    const p = this.player;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#00f0ff';

    // Ship Hull
    ctx.fillStyle = '#00f0ff';
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.lineTo(-p.size, p.size);
    ctx.lineTo(0, p.size * 0.5);
    ctx.lineTo(p.size, p.size);
    ctx.closePath();
    ctx.fill();

    // Shield Aura
    if (p.shield < 100) {
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, p.size + 8, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Top HUD inside canvas
    ctx.font = '700 14px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`SCORE: ${this.score}`, 20, 30);
    ctx.fillText(`LIVES: ${'❤️ '.repeat(Math.max(0, this.lives))}`, 20, 52);

    // Shield bar
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.fillRect(this.canvas.width - 160, 20, 140, 10);
    ctx.fillStyle = '#00f0ff';
    ctx.fillRect(this.canvas.width - 160, 20, 140 * (p.shield / 100), 10);
  }

  gameLoop(timestamp) {
    const dt = timestamp - this.lastFrameTime;
    this.lastFrameTime = timestamp;

    this.update(dt);
    this.draw();

    if (this.state === 'PLAYING') {
      requestAnimationFrame((t) => this.gameLoop(t));
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.miniGame = new MiniGame();
});
