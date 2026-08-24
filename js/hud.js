/**
 * Minimal Cyber HUD Controller
 */

class HUDController {
  constructor() {
    this.audioToggleBtn = document.getElementById('btn-audio-toggle');
    this.musicToggleBtn = document.getElementById('btn-music-toggle');
    this.crtToggleBtn = document.getElementById('btn-crt-toggle');
    this.consoleToggleBtn = document.getElementById('btn-console-toggle');

    this.init();
  }

  init() {
    this.bindEvents();
  }

  bindEvents() {
    // Audio SFX Mute/Unmute
    if (this.audioToggleBtn) {
      this.audioToggleBtn.addEventListener('click', () => {
        const isMuted = window.soundFX ? window.soundFX.toggleMute() : false;
        this.audioToggleBtn.classList.toggle('active', !isMuted);
        this.audioToggleBtn.title = isMuted ? "Sound: MUTED" : "Sound: ON";
      });
    }

    // Synth Ambient Music Toggle
    if (this.musicToggleBtn) {
      this.musicToggleBtn.addEventListener('click', () => {
        if (window.soundFX) {
          const isPlaying = window.soundFX.toggleAmbient();
          this.musicToggleBtn.classList.toggle('active', isPlaying);
          this.musicToggleBtn.title = isPlaying ? "Ambient Synth: ON" : "Ambient Synth: OFF";
        }
      });
    }

    // CRT Scanlines Toggle
    if (this.crtToggleBtn) {
      this.crtToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('crt-active');
        const isActive = document.body.classList.contains('crt-active');
        this.crtToggleBtn.classList.toggle('active', isActive);
      });
    }

    // Dev Console Button
    if (this.consoleToggleBtn) {
      this.consoleToggleBtn.addEventListener('click', () => {
        if (window.devConsole) {
          window.devConsole.toggle();
        }
      });
    }

    // Mobile Navigation Drawer Toggle
    const mobileMenuBtn = document.getElementById('btn-mobile-menu');
    const hudNav = document.querySelector('.hud-nav');

    if (mobileMenuBtn && hudNav) {
      mobileMenuBtn.addEventListener('click', () => {
        hudNav.classList.toggle('mobile-open');
        const isOpen = hudNav.classList.contains('mobile-open');
        mobileMenuBtn.innerHTML = isOpen ? '✕' : '☰';
        mobileMenuBtn.classList.toggle('active', isOpen);
        if (window.soundFX) window.soundFX.playClick();
      });

      // Close mobile menu when a nav link is clicked
      const navLinks = hudNav.querySelectorAll('.nav-link');
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          if (hudNav.classList.contains('mobile-open')) {
            hudNav.classList.remove('mobile-open');
            mobileMenuBtn.innerHTML = '☰';
            mobileMenuBtn.classList.remove('active');
          }
        });
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.hud = new HUDController();
});
