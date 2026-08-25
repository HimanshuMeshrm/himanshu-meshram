/**
 * Himanshu Meshram - Mobile Game Showcase & GDD Controller
 * Stasis Run (Freeze Run) Gameplay Showcase
 */

class MobileShowcaseController {
  constructor() {
    this.video = document.getElementById('stasis-gameplay-video');
    this.phoneContainer = document.getElementById('stasis-phone-mockup');
    this.playBtn = document.getElementById('btn-phone-play');
    this.freezeBtn = document.getElementById('btn-phone-freeze');
    this.audioBtn = document.getElementById('btn-phone-audio');
    this.restartBtn = document.getElementById('btn-phone-restart');

    // GDD Modal elements
    this.openGddBtns = document.querySelectorAll('.btn-open-gdd-modal');
    this.gddModal = document.getElementById('gdd-modal-overlay');
    this.closeGddBtn = document.getElementById('btn-close-gdd-modal');

    this.isFrozen = false;
    this.init();
  }

  init() {
    this.bindVideoControls();
    this.bindGddModal();
  }

  bindVideoControls() {
    if (!this.video) return;

    // Auto-play muted loop on page load
    this.video.play().catch(() => {
      console.log("Autoplay waiting for user interaction");
    });

    // Play / Pause toggle
    if (this.playBtn) {
      this.playBtn.addEventListener('click', () => {
        if (this.video.paused) {
          this.video.play();
          this.playBtn.innerHTML = '⏸️ PAUSE';
          this.playBtn.classList.add('active');
        } else {
          this.video.pause();
          this.playBtn.innerHTML = '▶️ PLAY';
          this.playBtn.classList.remove('active');
        }
        if (window.soundFX) window.soundFX.playClick();
      });
    }

    // Freeze Time Simulation Toggle
    if (this.freezeBtn) {
      this.freezeBtn.addEventListener('click', () => {
        this.toggleTimeFreeze();
      });

      // Also allow holding on the phone screen itself to freeze time (just like the real mobile game!)
      if (this.phoneContainer) {
        this.phoneContainer.addEventListener('mousedown', () => this.setTimeFreeze(true));
        window.addEventListener('mouseup', () => this.setTimeFreeze(false));
        this.phoneContainer.addEventListener('touchstart', (e) => {
          e.preventDefault();
          this.setTimeFreeze(true);
        }, { passive: false });
        window.addEventListener('touchend', () => this.setTimeFreeze(false));
      }
    }

    // Audio SFX Toggle
    if (this.audioBtn) {
      this.audioBtn.addEventListener('click', () => {
        this.video.muted = !this.video.muted;
        this.audioBtn.classList.toggle('active', !this.video.muted);
        this.audioBtn.innerHTML = this.video.muted ? '🔇 MUTED' : '🔊 AUDIO';
        if (window.soundFX) window.soundFX.playClick();
      });
    }

    // Restart Video
    if (this.restartBtn) {
      this.restartBtn.addEventListener('click', () => {
        this.video.currentTime = 0;
        this.video.play();
        if (window.soundFX) window.soundFX.playClick();
      });
    }
  }

  setTimeFreeze(freeze) {
    if (!this.video || !this.phoneContainer) return;
    this.isFrozen = freeze;
    if (freeze) {
      this.video.playbackRate = 0.08; // Dramatic ultra slow motion
      this.phoneContainer.classList.add('freeze-active');
      if (this.freezeBtn) {
        this.freezeBtn.classList.add('active');
        this.freezeBtn.innerHTML = '❄️ TIME FROZEN';
      }
      if (window.soundFX) window.soundFX.playLaser();
    } else {
      this.video.playbackRate = 1.0;
      this.phoneContainer.classList.remove('freeze-active');
      if (this.freezeBtn) {
        this.freezeBtn.classList.remove('active');
        this.freezeBtn.innerHTML = '❄️ FREEZE TIME';
      }
      if (window.soundFX) window.soundFX.playClick();
    }
  }

  toggleTimeFreeze() {
    this.setTimeFreeze(!this.isFrozen);
  }

  bindGddModal() {
    if (this.openGddBtns) {
      this.openGddBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          if (this.gddModal) {
            this.gddModal.classList.add('open');
            document.body.style.overflow = 'hidden';
            if (window.soundFX) window.soundFX.playPowerUp();
          }
        });
      });
    }

    if (this.closeGddBtn && this.gddModal) {
      this.closeGddBtn.addEventListener('click', () => {
        this.gddModal.classList.remove('open');
        document.body.style.overflow = '';
        if (window.soundFX) window.soundFX.playClick();
      });

      this.gddModal.addEventListener('click', (e) => {
        if (e.target === this.gddModal) {
          this.gddModal.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    }

    // Don't Look Back GDD Modal
    const openDlbGddBtns = document.querySelectorAll('.btn-open-dont-look-back-gdd');
    const dlbGddModal = document.getElementById('dont-look-back-gdd-modal');
    const closeDlbGddBtn = document.getElementById('btn-close-dont-look-back-gdd');

    if (openDlbGddBtns) {
      openDlbGddBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          if (dlbGddModal) {
            dlbGddModal.classList.add('open');
            document.body.style.overflow = 'hidden';
            if (window.soundFX) window.soundFX.playPowerUp();
          }
        });
      });
    }

    if (closeDlbGddBtn && dlbGddModal) {
      closeDlbGddBtn.addEventListener('click', () => {
        dlbGddModal.classList.remove('open');
        document.body.style.overflow = '';
        if (window.soundFX) window.soundFX.playClick();
      });

      dlbGddModal.addEventListener('click', (e) => {
        if (e.target === dlbGddModal) {
          dlbGddModal.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    }

    // UE5 Don't Look Back Video Controls
    const ue5Video = document.getElementById('dont-look-back-video');
    const ue5PlayBtn = document.getElementById('btn-ue5-play');
    const ue5AudioBtn = document.getElementById('btn-ue5-audio');
    const ue5RestartBtn = document.getElementById('btn-ue5-restart');

    if (ue5Video) {
      ue5Video.play().catch(() => {
        console.log("UE5 Autoplay waiting for interaction");
      });

      if (ue5PlayBtn) {
        ue5PlayBtn.addEventListener('click', () => {
          if (ue5Video.paused) {
            ue5Video.play();
            ue5PlayBtn.innerHTML = '⏸️ PAUSE';
            ue5PlayBtn.classList.add('active');
          } else {
            ue5Video.pause();
            ue5PlayBtn.innerHTML = '▶️ PLAY';
            ue5PlayBtn.classList.remove('active');
          }
          if (window.soundFX) window.soundFX.playClick();
        });
      }

      if (ue5AudioBtn) {
        ue5AudioBtn.addEventListener('click', () => {
          ue5Video.muted = !ue5Video.muted;
          ue5AudioBtn.classList.toggle('active', !ue5Video.muted);
          ue5AudioBtn.innerHTML = ue5Video.muted ? '🔇 MUTED' : '🔊 AUDIO';
          if (window.soundFX) window.soundFX.playClick();
        });
      }

      if (ue5RestartBtn) {
        ue5RestartBtn.addEventListener('click', () => {
          ue5Video.currentTime = 0;
          ue5Video.play();
          if (window.soundFX) window.soundFX.playClick();
        });
      }
    }

    // Time Shards GDD Modal
    const openTsGddBtns = document.querySelectorAll('.btn-open-time-shards-gdd');
    const tsGddModal = document.getElementById('time-shards-gdd-modal');
    const closeTsGddBtn = document.getElementById('btn-close-time-shards-gdd');

    if (openTsGddBtns) {
      openTsGddBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          if (tsGddModal) {
            tsGddModal.classList.add('open');
            document.body.style.overflow = 'hidden';
            if (window.soundFX) window.soundFX.playPowerUp();
          }
        });
      });
    }

    if (closeTsGddBtn && tsGddModal) {
      closeTsGddBtn.addEventListener('click', () => {
        tsGddModal.classList.remove('open');
        document.body.style.overflow = '';
        if (window.soundFX) window.soundFX.playClick();
      });

      tsGddModal.addEventListener('click', (e) => {
        if (e.target === tsGddModal) {
          tsGddModal.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    }

    // Time Shards Video Controls
    const tsVideo = document.getElementById('time-shards-video');
    const tsPlayBtn = document.getElementById('btn-ts-play');
    const tsAudioBtn = document.getElementById('btn-ts-audio');
    const tsRestartBtn = document.getElementById('btn-ts-restart');

    if (tsVideo) {
      tsVideo.play().catch(() => {
        console.log("Time Shards Autoplay waiting for interaction");
      });

      if (tsPlayBtn) {
        tsPlayBtn.addEventListener('click', () => {
          if (tsVideo.paused) {
            tsVideo.play();
            tsPlayBtn.innerHTML = '⏸️ PAUSE';
            tsPlayBtn.classList.add('active');
          } else {
            tsVideo.pause();
            tsPlayBtn.innerHTML = '▶️ PLAY';
            tsPlayBtn.classList.remove('active');
          }
          if (window.soundFX) window.soundFX.playClick();
        });
      }

      if (tsAudioBtn) {
        tsAudioBtn.addEventListener('click', () => {
          tsVideo.muted = !tsVideo.muted;
          tsAudioBtn.classList.toggle('active', !tsVideo.muted);
          tsAudioBtn.innerHTML = tsVideo.muted ? '🔇 MUTED' : '🔊 AUDIO';
          if (window.soundFX) window.soundFX.playClick();
        });
      }

      if (tsRestartBtn) {
        tsRestartBtn.addEventListener('click', () => {
          tsVideo.currentTime = 0;
          tsVideo.play();
          if (window.soundFX) window.soundFX.playClick();
        });
      }
    }

    // Echoes of the Past GDD Modal
    const openEchoesGddBtns = document.querySelectorAll('.btn-open-echoes-gdd');
    const echoesGddModal = document.getElementById('echoes-gdd-modal');
    const closeEchoesGddBtn = document.getElementById('btn-close-echoes-gdd');

    if (openEchoesGddBtns) {
      openEchoesGddBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          if (echoesGddModal) {
            echoesGddModal.classList.add('open');
            document.body.style.overflow = 'hidden';
            if (window.soundFX) window.soundFX.playPowerUp();
          }
        });
      });
    }

    if (closeEchoesGddBtn && echoesGddModal) {
      closeEchoesGddBtn.addEventListener('click', () => {
        echoesGddModal.classList.remove('open');
        document.body.style.overflow = '';
        if (window.soundFX) window.soundFX.playClick();
      });

      echoesGddModal.addEventListener('click', (e) => {
        if (e.target === echoesGddModal) {
          echoesGddModal.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    }

    // Echoes of the Past Video Controls
    const echoesVideo = document.getElementById('echoes-video');
    const echoesPlayBtn = document.getElementById('btn-echoes-play');
    const echoesAudioBtn = document.getElementById('btn-echoes-audio');
    const echoesRestartBtn = document.getElementById('btn-echoes-restart');

    if (echoesVideo) {
      echoesVideo.play().catch(() => {
        console.log("Echoes Autoplay waiting for interaction");
      });

      if (echoesPlayBtn) {
        echoesPlayBtn.addEventListener('click', () => {
          if (echoesVideo.paused) {
            echoesVideo.play();
            echoesPlayBtn.innerHTML = '⏸️ PAUSE';
            echoesPlayBtn.classList.add('active');
          } else {
            echoesVideo.pause();
            echoesPlayBtn.innerHTML = '▶️ PLAY';
            echoesPlayBtn.classList.remove('active');
          }
          if (window.soundFX) window.soundFX.playClick();
        });
      }

      if (echoesAudioBtn) {
        echoesAudioBtn.addEventListener('click', () => {
          echoesVideo.muted = !echoesVideo.muted;
          echoesAudioBtn.classList.toggle('active', !echoesVideo.muted);
          echoesAudioBtn.innerHTML = echoesVideo.muted ? '🔇 MUTED' : '🔊 AUDIO';
          if (window.soundFX) window.soundFX.playClick();
        });
      }

      if (echoesRestartBtn) {
        echoesRestartBtn.addEventListener('click', () => {
          echoesVideo.currentTime = 0;
          echoesVideo.play();
          if (window.soundFX) window.soundFX.playClick();
        });
      }
    }

    // PlateFormer GDD Modal
    const openPfGddBtns = document.querySelectorAll('.btn-open-plateformer-gdd');
    const pfGddModal = document.getElementById('plateformer-gdd-modal');
    const closePfGddBtn = document.getElementById('btn-close-plateformer-gdd');

    if (openPfGddBtns) {
      openPfGddBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          if (pfGddModal) {
            pfGddModal.classList.add('open');
            document.body.style.overflow = 'hidden';
            if (window.soundFX) window.soundFX.playPowerUp();
          }
        });
      });
    }

    if (closePfGddBtn && pfGddModal) {
      closePfGddBtn.addEventListener('click', () => {
        pfGddModal.classList.remove('open');
        document.body.style.overflow = '';
        if (window.soundFX) window.soundFX.playClick();
      });

      pfGddModal.addEventListener('click', (e) => {
        if (e.target === pfGddModal) {
          pfGddModal.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    }

    // PlateFormer Video Controls
    const pfVideo = document.getElementById('plateformer-video');
    const pfPlayBtn = document.getElementById('btn-pf-play');
    const pfAudioBtn = document.getElementById('btn-pf-audio');
    const pfRestartBtn = document.getElementById('btn-pf-restart');

    if (pfVideo) {
      pfVideo.play().catch(() => {
        console.log("PlateFormer Autoplay waiting for interaction");
      });

      if (pfPlayBtn) {
        pfPlayBtn.addEventListener('click', () => {
          if (pfVideo.paused) {
            pfVideo.play();
            pfPlayBtn.innerHTML = '⏸️ PAUSE';
            pfPlayBtn.classList.add('active');
          } else {
            pfVideo.pause();
            pfPlayBtn.innerHTML = '▶️ PLAY';
            pfPlayBtn.classList.remove('active');
          }
          if (window.soundFX) window.soundFX.playClick();
        });
      }

      if (pfAudioBtn) {
        pfAudioBtn.addEventListener('click', () => {
          pfVideo.muted = !pfVideo.muted;
          pfAudioBtn.classList.toggle('active', !pfVideo.muted);
          pfAudioBtn.innerHTML = pfVideo.muted ? '🔇 MUTED' : '🔊 AUDIO';
          if (window.soundFX) window.soundFX.playClick();
        });
      }

      if (pfRestartBtn) {
        pfRestartBtn.addEventListener('click', () => {
          pfVideo.currentTime = 0;
          pfVideo.play();
          if (window.soundFX) window.soundFX.playClick();
        });
      }
    }

    // SuperMarket Tycoon GDD Modal
    const openSmGddBtns = document.querySelectorAll('.btn-open-supermarket-gdd');
    const smGddModal = document.getElementById('supermarket-gdd-modal');
    const closeSmGddBtn = document.getElementById('btn-close-supermarket-gdd');

    if (openSmGddBtns) {
      openSmGddBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          if (smGddModal) {
            smGddModal.classList.add('open');
            document.body.style.overflow = 'hidden';
            if (window.soundFX) window.soundFX.playPowerUp();
          }
        });
      });
    }

    if (closeSmGddBtn && smGddModal) {
      closeSmGddBtn.addEventListener('click', () => {
        smGddModal.classList.remove('open');
        document.body.style.overflow = '';
        if (window.soundFX) window.soundFX.playClick();
      });

      smGddModal.addEventListener('click', (e) => {
        if (e.target === smGddModal) {
          smGddModal.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    }

    // SuperMarket Tycoon Video Controls
    const smVideo = document.getElementById('supermarket-video');
    const smPlayBtn = document.getElementById('btn-sm-play');
    const smAudioBtn = document.getElementById('btn-sm-audio');
    const smRestartBtn = document.getElementById('btn-sm-restart');

    if (smVideo) {
      smVideo.play().catch(() => {
        console.log("SuperMarket Autoplay waiting for interaction");
      });

      if (smPlayBtn) {
        smPlayBtn.addEventListener('click', () => {
          if (smVideo.paused) {
            smVideo.play();
            smPlayBtn.innerHTML = '⏸️ PAUSE';
            smPlayBtn.classList.add('active');
          } else {
            smVideo.pause();
            smPlayBtn.innerHTML = '▶️ PLAY';
            smPlayBtn.classList.remove('active');
          }
          if (window.soundFX) window.soundFX.playClick();
        });
      }

      if (smAudioBtn) {
        smAudioBtn.addEventListener('click', () => {
          smVideo.muted = !smVideo.muted;
          smAudioBtn.classList.toggle('active', !smVideo.muted);
          smAudioBtn.innerHTML = smVideo.muted ? '🔇 MUTED' : '🔊 AUDIO';
          if (window.soundFX) window.soundFX.playClick();
        });
      }

      if (smRestartBtn) {
        smRestartBtn.addEventListener('click', () => {
          smVideo.currentTime = 0;
          smVideo.play();
          if (window.soundFX) window.soundFX.playClick();
        });
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.mobileShowcase = new MobileShowcaseController();
});
