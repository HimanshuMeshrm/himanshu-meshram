/**
 * Transmission Terminal (Contact Portal & CV Downloader)
 * Tailored for Himanshu Meshram - Game Programmer & Unity Developer
 */

class TransmissionPortal {
  constructor() {
    this.form = document.getElementById('transmission-form');
    this.freqSlider = document.getElementById('freq-slider');
    this.freqDisplay = document.getElementById('freq-display');
    this.downloadCvBtn = document.getElementById('btn-download-cv');
    this.statusElem = document.getElementById('transmission-status');

    this.init();
  }

  init() {
    if (this.freqSlider) {
      this.freqSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value).toFixed(2);
        if (this.freqDisplay) this.freqDisplay.textContent = `${val} GHz`;
        if (window.soundFX) window.soundFX.playHover();
      });
    }

    if (this.form) {
      this.form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.submitTransmission();
      });
    }

    if (this.downloadCvBtn) {
      this.downloadCvBtn.addEventListener('click', () => {
        this.openResumeModal();
      });
    }

    // Bind In-Browser Resume Modal controls
    const resumeModal = document.getElementById('resume-modal');
    const closeResumeBtn = document.getElementById('btn-close-resume-modal');
    const downloadPdfBtn = document.getElementById('btn-modal-download-pdf');

    if (closeResumeBtn && resumeModal) {
      closeResumeBtn.addEventListener('click', () => {
        this.closeResumeModal();
      });
      resumeModal.addEventListener('click', (e) => {
        if (e.target === resumeModal) this.closeResumeModal();
      });
    }

    if (downloadPdfBtn) {
      downloadPdfBtn.addEventListener('click', () => {
        this.downloadPDFResume();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && resumeModal && resumeModal.classList.contains('open')) {
        this.closeResumeModal();
      }
    });
  }

  openResumeModal() {
    const modal = document.getElementById('resume-modal');
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (window.soundFX) window.soundFX.playModalOpen();
      if (window.achievementSystem) {
        window.achievementSystem.addXP(25);
        window.achievementSystem.showToast("Resume Inspected", "Viewing Himanshu Meshram's Technical Resume.");
      }
    }
  }

  closeResumeModal() {
    const modal = document.getElementById('resume-modal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
      if (window.soundFX) window.soundFX.playModalClose();
    }
  }

  downloadPDFResume() {
    if (window.soundFX) window.soundFX.playClick();
    const a = document.createElement('a');
    a.href = 'assets/docs/Himanshu_Meshram_Resume.pdf';
    a.download = 'Himanshu_Meshram_Resume.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    if (window.achievementSystem) {
      window.achievementSystem.addXP(50);
      window.achievementSystem.showToast("PDF Downloaded", "Official PDF Resume saved to your device!");
    }
  }

  submitTransmission() {
    const codename = document.getElementById('tx-codename').value.trim();
    const email = document.getElementById('tx-email').value.trim();
    const msg = document.getElementById('tx-message').value.trim();

    if (!codename || !email || !msg) {
      alert("Please fill in all transmission fields (Name, Email, and Message).");
      return;
    }

    if (this.statusElem) {
      this.statusElem.textContent = "SENDING DIRECTLY TO HIMANSHU'S GMAIL...";
      this.statusElem.style.color = "var(--accent-primary)";
    }

    if (window.soundFX) window.soundFX.playAchievement();

    const payload = {
      name: codename,
      email: email,
      message: msg,
      _subject: `New Game Dev Portfolio Message from ${codename}`,
      _template: "table"
    };

    fetch("https://formsubmit.co/ajax/himanshumeshram.gamedev@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    })
    .then(response => response.json())
    .then(data => {
      if (this.statusElem) {
        this.statusElem.textContent = "MESSAGE DELIVERED TO HIMANSHU'S GMAIL INBOX! 🚀";
        this.statusElem.style.color = "#39ff14";
      }

      if (window.achievementSystem) {
        window.achievementSystem.addXP(50);
        window.achievementSystem.showToast("Message Sent", `Delivered to himanshumeshram.gamedev@gmail.com`);
      }

      this.form.reset();
    })
    .catch(error => {
      console.warn("Direct API fallback to web Gmail:", error);
      // Fallback: Open Gmail Web directly in browser (no Outlook desktop app)
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=himanshumeshram.gamedev@gmail.com&su=${encodeURIComponent("Game Dev Opportunity / Inquiry from " + codename)}&body=${encodeURIComponent("Hi Himanshu,\n\n" + msg + "\n\nFrom: " + codename + " (" + email + ")")}`;
      window.open(gmailUrl, "_blank");

      if (this.statusElem) {
        this.statusElem.textContent = "OPENED GMAIL IN BROWSER! ✅";
        this.statusElem.style.color = "#39ff14";
      }

      this.form.reset();
    });
  }

  generateAndDownloadCV() {
    if (window.soundFX) window.soundFX.playClick();
    if (window.achievementSystem) window.achievementSystem.addXP(30);

    const cvText = `=====================================================
HIMANSHU MESHRAM - CURRICULUM VITAE
Game Programmer | Unity Developer
=====================================================
Email: himanshumeshram.gamedev@gmail.com
Location: Mumbai, India
GitHub: https://github.com/HimanshuMeshrm
LinkedIn: https://www.linkedin.com/in/himanshu-meshram-2782b4313/
Itch.io: https://himanshumeshrm.itch.io/
YouTube: https://www.youtube.com/@GameDevHimshu

-----------------------------------------------------
PROFILE SUMMARY
-----------------------------------------------------
Game Development student specializing in gameplay programming, systems design, and interactive experiences across Unity (C#) and Unreal Engine 5 (Blueprints). Experienced in architecting state-driven AI, object pooling systems, custom physics controllers, and modular game architectures.

-----------------------------------------------------
EDUCATION
-----------------------------------------------------
Bachelor of Computer Applications (BCA) — Game Development
Seamedu School of Pro-Expressionism, Mumbai, India
2024 – 2027

-----------------------------------------------------
TECHNICAL SKILLS
-----------------------------------------------------
• Game Development: Unity Engine, C#, Unity Input System, Physics & Kinematics, Animation Controllers, AI & NavMesh, UI Toolkit & Canvas, Game State Machines, Object Pooling Systems
• Programming & Concepts: C#, C++, Object-Oriented Programming (OOP), Polymorphism, Inheritance, Interfaces, Events & Delegates, Collections & LINQ, Design Patterns (FSM, Object Pool, Singleton, Command), Data Structures & Algorithms
• Tools & Software: Git, GitHub, Visual Studio, Rider, Blender, Photoshop, Figma
• Currently Expanding: Advanced C# Performance, Unity Burst/DOTS Optimization, Netcode for GameObjects (Multiplayer), Unreal Engine 5 C++

-----------------------------------------------------
FEATURED PROJECTS & CASE STUDIES
-----------------------------------------------------
1. Stasis Run (Freeze Run) — Unity 3D / C# / Android Mobile
   Role: Solo Gameplay Programmer & Systems Designer
   • Designed and implemented signature Time-Freeze mechanic on tap/hold using Time.timeScale.
   • Built energy depletion and regeneration tension loop forcing strategic temporal decision-making.
   • Programmed deterministic timing obstacles (oscillating blocks, rotating hammers, sliding gates).
   • Authored full 14-chapter Game Concept Document (GDD) covering mathematical difficulty scaling.
   • Optimized for locked 60 FPS mobile performance with zero runtime garbage collection spikes.

2. Don't Look Back — Unreal Engine 5 / Blueprints / PC
   Role: Solo Gameplay & Level Designer / Blueprint Programmer
   • Built first-person corridor psychological horror experience in Unreal Engine 5.
   • Programmed shadow entity AI chase mechanics and dynamic spotlight safe zone stun triggers.
   • Designed claustrophobic subterranean research facility with Lumen lighting and spatial audio.
   • Authored comprehensive 14-chapter Game Design Document covering mechanics, loop, and win/loss flow.

3. Time Shards — Unity 3D / C# / PC (3D Isometric)
   Role: Solo Gameplay Programmer & Level / Puzzle Designer
   • Developed 3D isometric puzzle-action game around environmental time-manipulation mechanics.
   • Programmed saw blade time-freezing (Q) and moving platform kinematic mid-air stopping (E).
   • Implemented mechanical drone combat encounters and 3-shard level progression objective loop.
   • Authored complete 50-section Game Design Document outlining puzzle design and technical specs.

4. Echoes of the Past — Unity 3D / C# / PC (Psychological Horror)
   Role: Programmer & Level Designer (Team of 4 — Team Badies)
   • Engineered core Reality Lock Camera detecting dual-state anomalies and permanently locking reality states.
   • Co-designed 3-zone clinic environment (Reception, Patient Ward, Echo Room) with controlled tension pacing.
   • Programmed dynamic anomaly state-switching, reactive audio distortion, and first-person kinematic controllers.
   • Co-authored complete 11-section Game Design Document detailing reality manipulation pillars and puzzles.

5. PlateFormer — Unity 3D / C# / PC (2.5D Dimension Platformer)
   Role: Gameplay Programmer & Systems Designer (48-Hr Game Jam — Team of 4)
   • Programmed Unstable Dimension Timer managing level hierarchy swapping across 3 alternating configurations.
   • Engineered 2.5D player kinematics, variable jumps, grounded raycasts, and joystick controller mapping.
   • Shipped complete playable hackathon build with menus, audio glitch feedback, and credits.

6. SuperMarket Tycoon — Unity 3D / C# / PC & Mobile (Business Sim)
   Role: Gameplay & Economy Programmer (Hackathon Game Jam)
   • Programmed real-time inventory restock loop: warehouse box fetching, item stacking, and shelf transfer.
   • Engineered autonomous customer shopping AI, aisle browsing, cart filling, and checkout queuing logic.
   • Implemented currency settlement, store expansion tiers, and automated worker helpers.

-----------------------------------------------------
ACADEMIC & JAM ACHIEVEMENTS
-----------------------------------------------------
• Published 6+ playable indie builds across PC & Android on Itch.io and GitHub
• Game Jam 1: Shipped "PlateFormer" (48-Hour Hackathon Dimension Switcher Platformer)
• Game Jam 2: Shipped "SuperMarket Tycoon" (Hackathon Business Management Simulator)
• Winner of College Game Design Showcase (2025)
=====================================================`;

    const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Himanshu_Meshram_Game_Programmer_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    if (window.achievementSystem) {
      window.achievementSystem.showToast("Resume Downloaded", "Himanshu Meshram's Resume coordinates saved to disk.");
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.transmission = new TransmissionPortal();
});
