/**
 * Himanshu Meshram - Game Developer Portfolio Database
 * Featured projects, in-depth GDD case studies, technical breakdowns, and problem-solving metrics.
 */

const PROJECTS_DATA = [
  {
    id: "stasis-run",
    title: "Stasis Run (Freeze Run)",
    genre: "Casual / Arcade / Time-Control Mobile Runner",
    badge: "SOLO MOBILE RELEASE // 60 FPS",
    engine: "Unity 3D / C#",
    role: "Solo Gameplay Programmer & Systems Designer",
    team: "Solo Project (Design & Code)",
    duration: "Solo Project",
    platform: "Android (Mobile)",
    desc: "A strategic time-control endless runner where the player automatically moves forward and controls time itself by holding the screen to navigate through hazardous moving obstacles.",
    tags: ["Unity 3D", "C#", "Mobile (Android)", "Time.timeScale", "One-Touch Input", "Energy System", "Object Pooling", "GDD Included"],
    githubUrl: "https://github.com/HimanshuMeshrm",
    demoUrl: "#projects-section",
    itchUrl: "https://himanshumeshrm.itch.io/",
    videoUrl: "assets/videos/stasis_run_gameplay.mp4",
    thumbnail: "assets/stasis_run_thumbnail.jpg",
    actionThumbnail: "assets/stasis_run_action.jpg",
    gddDocxUrl: "assets/docs/STASIS_RUN_GAME_CONCEPT_DOCUMENT.docx",
    canvasEffect: "drift",
    stats: {
      fps: "60 FPS Locked on Android",
      codeLines: "Clean modular C# scripts",
      entities: "Dynamic obstacle patterns & energy pool"
    },
    whatIBuilt: [
      "Strategic Time-Freeze Mechanic: Hold screen to freeze time and observe moving obstacles; release to resume forward motion.",
      "Energy Limitation System: Freezing drains an energy bar; energy regenerates on release. Reaching 0% forces time resume to prevent cheese.",
      "Predictable Timing-Based Obstacles: Left-right oscillating hazard blocks, rotating hammers, and sliding gates with deterministic safety gaps.",
      "Dynamic Difficulty Scaling: Progressive obstacle speed acceleration, tighter timing windows, and faster energy drain as distance increases.",
      "Minimalist High-Contrast Aesthetics: Cyan player capsule/ball, Red hazard geometry, and blue post-process chromatic tint during freeze state.",
      "Complete Game Design Document: Authored full GDD covering core loop, mechanics, state machines, and mathematical energy formulas."
    ],
    technicalBreakdown: {
      title: "Time-Freeze & Energy Management Engine (C#)",
      explanation: "Uses Unity Time.timeScale and deltaTime sub-stepping with an energy drain loop to ensure smooth physics transitions without jitter.",
      code: `// Stasis Run - Time Control & Energy Manager
public class TimeFreezeController : MonoBehaviour {
    [Header("Energy Settings")]
    [SerializeField] private float maxEnergy = 100f;
    [SerializeField] private float drainRate = 35f;      // Energy consumed per sec while frozen
    [SerializeField] private float regenRate = 20f;      // Energy recovered per sec when moving
    [SerializeField] private float frozenTimeScale = 0.05f; // Slowdown multiplier

    private float currentEnergy;
    private bool isHoldingScreen = false;

    public void OnHoldStarted() => isHoldingScreen = true;
    public void OnHoldEnded() => isHoldingScreen = false;

    private void Update() {
        if (isHoldingScreen && currentEnergy > 0f) {
            Time.timeScale = frozenTimeScale;
            Time.fixedDeltaTime = 0.02f * Time.timeScale;
            currentEnergy -= drainRate * Time.unscaledDeltaTime;
            
            if (currentEnergy <= 0f) {
                currentEnergy = 0f;
                ResumeTime(); // Force resume on energy depletion
            }
        } else {
            ResumeTime();
            currentEnergy = Mathf.Min(maxEnergy, currentEnergy + (regenRate * Time.unscaledDeltaTime));
        }
    }

    private void ResumeTime() {
        Time.timeScale = 1.0f;
        Time.fixedDeltaTime = 0.02f;
    }
}`
    },
    challengeSolution: {
      problem: "Freezing Time.timeScale caused physics rigidbodies to lose interpolation precision, and naive touch input led to instantaneous jerky resumes.",
      solution: "Decoupled input processing to unscaledDeltaTime with fixedDeltaTime recalculation, and added a soft 0.05s ease-in timescale lerp.",
      result: "Silky smooth 60 FPS mobile time-manipulation with zero collision clipping and responsive one-touch hold responsiveness."
    }
  },
  {
    id: "dont-look-back",
    title: "Don't Look Back",
    genre: "First-Person Psychological Horror / Suspense",
    badge: "UNREAL ENGINE 5 // BLUEPRINT",
    engine: "Unreal Engine 5 (UE5)",
    role: "Solo Gameplay & Level Designer / Blueprint Programmer",
    team: "Solo Project (Story, Design & Blueprints)",
    duration: "Solo Project",
    platform: "PC (Windows)",
    desc: "A story-driven first-person corridor horror game where the player must escape an abandoned underground research facility while being relentlessly pursued by a shadow entity. Light safe zones act as the only sanctuary to stall the entity.",
    tags: ["Unreal Engine 5", "Blueprints", "Horror", "AI Enemy Chase", "Lumen Lighting", "Spotlight Safe Zones", "Trigger Boxes", "GDD Included"],
    githubUrl: "https://github.com/HimanshuMeshrm",
    demoUrl: "#projects-section",
    itchUrl: "https://himanshumeshrm.itch.io/",
    videoUrl: "assets/videos/dont_look_back_gameplay.mp4",
    thumbnail: "assets/dont_look_back_thumbnail.jpg",
    actionThumbnail: "assets/dont_look_back_thumb_2.jpg",
    gddPdfUrl: "assets/docs/DONT_LOOK_BACK_GDD.pdf",
    canvasEffect: "vulkan",
    stats: {
      fps: "60 FPS on PC",
      codeLines: "Visual Blueprint Graphs",
      entities: "AI Chase Entity & Safe Zones"
    },
    whatIBuilt: [
      "Atmospheric Corridor Level Design: Dark subterranean research facility with flickering emergency lighting and spatial whispers.",
      "Shadow Entity AI Navigation: Relentless pursuit state machine that stalks the player and accelerates in Level 2.",
      "Dynamic Light Zone Sanctuary: Engineered trigger volume overlaps where spotlights weaken and completely halt the shadow entity.",
      "First-Person Kinematic Interaction: Responsive corridor locomotion, environmental doors, and level transition trigger volumes.",
      "UMG Widget UI & Audio Ambience: Main menu, pause states, procedural heartbeat/whisper cues, and dynamic Game Over loop.",
      "Complete Game Design Document: Comprehensive 14-section GDD outlining narrative premise, win/loss triggers, and mechanics."
    ],
    technicalBreakdown: {
      title: "Spotlight Safe Zone & AI Interruption Blueprint Logic",
      explanation: "Uses UE5 Trigger Box collision volumes attached to Spotlights. When Player enters the Overlap Volume, the Shadow Entity AI is commanded to Stop Movement and enter a weakened idling state.",
      code: `// Unreal Engine 5 Blueprint Execution Structure
// Event: OnComponentBeginOverlap (LightTriggerBox)
void ALightSafeZone::OnTriggerOverlap(AActor* OtherActor) {
    if (OtherActor == PlayerCharacter) {
        // Player entered light sanctuary
        ShadowEntityAI->SetAIState(EEnemyState::StunnedInLight);
        ShadowEntityAI->StopMovementImmediate();
        PlayAudioCue(LightHummingSound);
    }
}

// Event: OnComponentEndOverlap (LightTriggerBox)
void ALightSafeZone::OnTriggerEndOverlap(AActor* OtherActor) {
    if (OtherActor == PlayerCharacter) {
        // Player stepped back into darkness
        ShadowEntityAI->SetAIState(EEnemyState::Chasing);
        ShadowEntityAI->MoveToActor(PlayerCharacter);
    }
}`
    },
    challengeSolution: {
      problem: "Shadow AI entity continued moving through spotlight volumes due to async NavMesh path following inertia.",
      solution: "Implemented a hard 'Clear Focus & Abort Move' task in the AI Controller on Light Trigger Overlap, coupled with an active safety flag check in the player character.",
      result: "Instantaneous, reliable sanctuary inside light zones with zero unintended player deaths under lit spotlights."
    }
  },
  {
    id: "time-shards",
    title: "Time Shards",
    genre: "3D Isometric Puzzle-Action / Time Manipulation",
    badge: "UNITY 3D // ISOMETRIC PC",
    engine: "Unity 3D / C#",
    role: "Solo Gameplay Programmer & Level / Puzzle Designer",
    team: "Solo Project (Design, Code & GDD)",
    duration: "Solo Project",
    platform: "PC (Windows)",
    desc: "A futuristic 3D isometric puzzle-action game built around controlling time to manipulate the environment. Freeze rotating blade hazards, stop moving platforms in mid-air, defeat mechanical enemies, and collect three Time Shards to unlock the final security laser.",
    tags: ["Unity 3D", "C#", "Isometric", "Time Manipulation", "Puzzle-Action", "Combat", "Moving Platforms", "GDD Included"],
    githubUrl: "https://github.com/HimanshuMeshrm",
    demoUrl: "#projects-section",
    itchUrl: "https://himanshumeshrm.itch.io/",
    videoUrl: "assets/videos/time_shards_gameplay.mp4",
    thumbnail: "assets/time_shards_thumbnail.jpg",
    actionThumbnail: "assets/time_shards_thumb_3.jpg",
    gddPdfUrl: "assets/docs/TIME_SHARDS_GDD.pdf",
    canvasEffect: "drift",
    stats: {
      fps: "60 FPS on PC",
      codeLines: "Modular C# Controllers",
      entities: "Hazards, Platforms & Shards"
    },
    whatIBuilt: [
      "Hazard Time Freezing (Q): Programmed an interface-driven time manipulation system that freezes high-speed rotating saw blades on command.",
      "Platform Manipulation (E): Built dynamic moving platform controllers that can be halted mid-flight to construct player pathways.",
      "3-Shard Objective & Progression: Integrated progression tracking requiring players to collect 3 Time Shards across distinct hazard zones.",
      "Combat Arena & Enemy Counter: Implemented mechanical drone combat encounters with real-time UI enemy counter feedback.",
      "Laser Security Puzzle (F): Designed environmental terminal puzzles requiring players to disable laser barriers and press the red button.",
      "Full 50-Section Game Design Document: Authored complete GDD detailing mechanics, level pacing, progression, and design philosophy."
    ],
    technicalBreakdown: {
      title: "Environmental Time Manipulation Interface (C#)",
      explanation: "Uses an ITimeManipulatable interface pattern. Saw blades, platforms, and laser hazards subscribe to state broadcasts, decoupling hazard physics from player input.",
      code: `// Time Shards - Modular Time Manipulation Architecture
public interface ITimeManipulatable {
    void FreezeTime();
    void ResumeTime();
    bool IsFrozen { get; }
}

public class SawBladeHazard : MonoBehaviour, ITimeManipulatable {
    [SerializeField] private float rotationSpeed = 360f;
    private bool isFrozen = false;

    public bool IsFrozen => isFrozen;

    public void FreezeTime() => isFrozen = true;
    public void ResumeTime() => isFrozen = false;

    private void Update() {
        if (!isFrozen) {
            transform.Rotate(Vector3.up, rotationSpeed * Time.deltaTime);
        }
    }
}`
    },
    challengeSolution: {
      problem: "Stopping moving platforms while the player was standing on them caused player character jitter due to asynchronous transform parent updates.",
      solution: "Architected a Kinematic Character Controller kinematic link that transfers platform delta movement directly to player position via fixedUpdate physics ticks.",
      result: "Silky smooth platform stopping and traversal with 100% reliable player contact physics."
    }
  },
  {
    id: "echoes-of-the-past",
    title: "Echoes of the Past",
    genre: "First-Person Psychological Horror / Investigation",
    badge: "UNITY 3D // TEAM OF 4 (PROGRAMMER & LEVEL DESIGNER)",
    engine: "Unity 3D / C#",
    role: "Programmer & Level Designer",
    team: "Team Badies (4 Devs: Himanshu Meshram, Advait Rege, Shreyash Shejwal, Shubham Gurav)",
    duration: "Team Project (4 Developers)",
    platform: "PC (Windows)",
    desc: "A first-person psychological horror and investigation experience set in the abandoned St. Aurora Restoration Clinic where reality is unstable. Using a specialized Reality Lock Camera, detect impossible anomalies and choose which version of the past becomes real.",
    tags: ["Unity 3D", "C#", "Psychological Horror", "Reality Lock Camera", "Investigation", "Level Design", "Team of 4", "GDD Included"],
    githubUrl: "https://github.com/HimanshuMeshrm",
    demoUrl: "#projects-section",
    itchUrl: "https://himanshumeshrm.itch.io/",
    videoUrl: "assets/videos/echoes_of_the_past_gameplay.mp4",
    thumbnail: "assets/echoes_of_the_past_thumbnail.jpg",
    actionThumbnail: "assets/echoes_thumb_2.jpg",
    gddPdfUrl: "assets/docs/ECHOES_OF_THE_PAST_GDD.pdf",
    canvasEffect: "vulkan",
    stats: {
      fps: "60 FPS on PC",
      codeLines: "Modular C# Reality Systems",
      entities: "8 Anomaly States & 3 Clinic Zones"
    },
    whatIBuilt: [
      "Reality Lock Camera (USP): Programmed the primary investigation camera allowing players to detect anomalies, capture evidence, and permanently lock object states.",
      "3-Zone Clinic Level Design: Designed the layout and player guidance across Entrance + Reception (Tutorial), Patient Ward (Investigation), and Echo Room (Finale).",
      "Dynamic Anomaly State Engine: Built 6-8 distinct environmental, perceptual, and impossible anomalies (duplicate items, flickering lights, wrong reflections, blood apparitions).",
      "Memory Echo & Reactive Audio: Engineered reactive audio cues (whispers, static, echoed dialogue) that modulate intensity based on player anomaly choices.",
      "First-Person Interaction System: Developed smooth player movement, note/evidence examination, interactive doors, and contextual UI tooltips.",
      "Complete 11-Section Game Design Document: Authored comprehensive GDD outlining core fantasy, puzzle architecture, 3-act narrative, and strict scope limits."
    ],
    technicalBreakdown: {
      title: "Reality Lock Anomaly State Controller (C#)",
      explanation: "Manages dual-state object entities (State A: Normal, State B: Anomaly). When photographed via the Reality Camera, the selected state is permanently locked into the scene hierarchy with audio-visual glitch feedbacks.",
      code: `// Echoes of the Past - Reality Lock Anomaly Engine
public class RealityAnomalyNode : MonoBehaviour {
    [Header("State Geometry & Materials")]
    [SerializeField] private GameObject stateANormal;
    [SerializeField] private GameObject stateBAnomaly;
    [SerializeField] private AudioSource distortionAudio;
    [SerializeField] private ParticleSystem glitchVFX;

    private bool isLocked = false;
    private bool currentIsAnomaly = false;

    public bool IsLocked => isLocked;

    // Called when captured through the Investigation Camera
    public void LockCurrentRealityState() {
        if (isLocked) return;
        isLocked = true;

        if (distortionAudio) distortionAudio.Play();
        if (glitchVFX) glitchVFX.Play();

        // Permanentize chosen state
        stateANormal.SetActive(!currentIsAnomaly);
        stateBAnomaly.SetActive(currentIsAnomaly);

        RealityManager.Instance.OnAnomalyResolved(this, currentIsAnomaly);
    }

    public void ToggleStatePreview(bool showAnomaly) {
        if (isLocked) return;
        currentIsAnomaly = showAnomaly;
        stateANormal.SetActive(!showAnomaly);
        stateBAnomaly.SetActive(showAnomaly);
    }
}`
    },
    challengeSolution: {
        problem: "Simultaneous dual-mesh state toggling caused lightmap baking seams and sudden shadow pop-in during camera zoom inspection.",
        solution: "Implemented asynchronous material alpha dithering shaders and unified reflection probes across anomaly bounds, preventing visual jarring.",
        result: "Seamless, unsettling reality shifts that maintain high atmospheric tension without rendering artifacts."
    }
  },
  {
    id: "plateformer",
    title: "PlateFormer",
    genre: "2.5D Puzzle-Platformer / Dimension Shifter",
    badge: "HACKATHON GAME JAM // 48-HR SPRINT",
    engine: "Unity 3D / C#",
    role: "Gameplay Programmer & Systems Designer",
    team: "Game Jam Team (4 Devs: Himanshu Meshram, Shreyas, Sujal, Harsh Kumar)",
    duration: "Game Jam Prototype (48 Hours)",
    platform: "PC (Controller / Keyboard)",
    desc: "A fast-paced 2.5D puzzle-platformer set in a giant kitchen where reality becomes unstable. An Unstable Dimension Timer counts down, periodically shifting the environment into alternate dimensional configurations with new platforms, hazards, and traversal routes.",
    tags: ["Unity 3D", "C#", "Game Jam", "Hackathon", "Dimension Switching", "2.5D Platformer", "Giant Kitchen", "GDD Included"],
    githubUrl: "https://github.com/HimanshuMeshrm",
    demoUrl: "#projects-section",
    itchUrl: "https://himanshumeshrm.itch.io/",
    videoUrl: "assets/videos/plateformer_gameplay.mp4",
    thumbnail: "assets/plateformer_thumbnail.jpg",
    actionThumbnail: "assets/plateformer_thumb_2.jpg",
    gddPdfUrl: "assets/docs/PLATEFORMER_GDD.pdf",
    canvasEffect: "drift",
    stats: {
      fps: "60 FPS on PC",
      codeLines: "Modular C# Dimension Engine",
      entities: "3 Dimension Configurations & Kitchen Hazards"
    },
    whatIBuilt: [
      "Unstable Dimension Switching Engine: Programmed the central countdown manager that alternates between Dimensions A, B, and C with screen glitch shaders and audio cues.",
      "2.5D Responsive Kinematic Controller: Built fluid player locomotion, jump curves, grounded raycasts, and joystick controller support.",
      "Giant Kitchen Level Traversal: Collaborated on oversized environment layout utilizing kettles, stoves, bottles, and countertops as platform structures.",
      "Dimension State Transition Handler: Managed active level hierarchy swapping to cleanly activate/deactivate platform geometry without physics hiccups.",
      "Game Jam Rapid Prototyping: Delivered a complete, polished, and playable build with Start/End/Credits menus within the 48-hour sprint.",
      "Comprehensive 12-Page GDD: Co-authored technical GDD covering core vision, dimension design, difficulty curve, and camera systems."
    ],
    technicalBreakdown: {
      title: "Dimension Shifter & Unstable Timer Manager (C#)",
      explanation: "Manages periodic countdown cycles that smoothly alternate active level dimension configurations (Dimension A, B, and C) while maintaining player kinematic state.",
      code: `// PlateFormer - Unstable Dimension Manager
public class DimensionManager : MonoBehaviour {
    [Header("Dimension Configurations")]
    [SerializeField] private GameObject[] dimensionRoots;
    [SerializeField] private float dimensionDuration = 10.0f;
    [SerializeField] private AudioSource dimensionGlitchSFX;

    private float currentTimer;
    private int currentDimensionIndex = 0;

    private void Start() {
        currentTimer = dimensionDuration;
        ActivateDimension(0);
    }

    private void Update() {
        currentTimer -= Time.deltaTime;
        UIManager.Instance.UpdateTimerDisplay(currentTimer);

        if (currentTimer <= 0f) {
            SwitchToNextDimension();
            currentTimer = dimensionDuration;
        }
    }

    private void SwitchToNextDimension() {
        if (dimensionGlitchSFX) dimensionGlitchSFX.Play();
        currentDimensionIndex = (currentDimensionIndex + 1) % dimensionRoots.Length;
        ActivateDimension(currentDimensionIndex);
    }

    private void ActivateDimension(int index) {
        for (int i = 0; i < dimensionRoots.Length; i++) {
            dimensionRoots[i].SetActive(i == index);
        }
    }
}`
    },
    challengeSolution: {
      problem: "Switching dimensions while the player was mid-air could deactivate the platform beneath them, causing unfair instant deaths.",
      solution: "Implemented a 1.5s visual glitch warning and a grace-period raycast check that slightly delays platform removal until player apex or landing.",
      result: "Fair, frantic, and satisfying platforming with zero unintended clipping."
    }
  },
  {
    id: "supermarket-tycoon",
    title: "SuperMarket Tycoon",
    genre: "Business Management / Idle Tycoon Simulator",
    badge: "HACKATHON GAME JAM // BUSINESS SIMULATOR",
    engine: "Unity 3D / C#",
    role: "Gameplay Programmer & Systems Designer",
    team: "Game Jam Project (Design & Code)",
    duration: "Game Jam Prototype",
    platform: "PC / Mobile",
    desc: "A vibrant 3D business management tycoon game where players grow a mini-mart into a bustling shopping hub. Collect stock from storage, restock shelves in real-time, serve dynamic customer queues, collect cashier profits, and reinvest into store expansions and staff.",
    tags: ["Unity 3D", "C#", "Game Jam", "Hackathon", "Tycoon Simulator", "AI Customer Queues", "Economy System", "GDD Included"],
    githubUrl: "https://github.com/HimanshuMeshrm",
    demoUrl: "#projects-section",
    itchUrl: "https://himanshumeshrm.itch.io/",
    videoUrl: "assets/videos/supermarket_tycoon_gameplay.mp4",
    thumbnail: "assets/supermarket_thumbnail.jpg",
    actionThumbnail: "assets/supermarket_thumb_2.jpg",
    gddPdfUrl: "assets/docs/SUPERMARKET_TYCOON_GDD.pdf",
    canvasEffect: "vulkan",
    stats: {
      fps: "60 FPS Locked",
      codeLines: "Modular C# Economy & AI Queues",
      entities: "Restock Loop, Cashier & NPC Shoppers"
    },
    whatIBuilt: [
      "Core Tycoon Gameplay Loop: Programmed pickup mechanics from storage boxes to empty shelf restocking with visual stack counters.",
      "AI Customer & Queue System: Built autonomous shopper navigation (entering store, browsing stocked items, moving to checkout, and paying).",
      "Cashier Profit & Currency Manager: Engineered dynamic currency pickup, transaction settlement, and floating cash particles.",
      "Store Expansion & Upgrade Tree: Implemented unlockable frozen food / electronics sections, helper assistants, and stocking speed multipliers.",
      "Dual Control Input Scheme: Designed seamless PC (WASD + Click) and Mobile (virtual joystick + tap) support.",
      "Official Game Design Brief: Authored comprehensive GDD covering economy balancing, progression milestones, and low-poly art direction."
    ],
    technicalBreakdown: {
      title: "Shelf Restocking & Customer Queue Controller (C#)",
      explanation: "Handles item stack pickup from warehouse storage crates, inventory stacking, and automated shelf transfer with event-driven customer checkout dispatching.",
      code: `// SuperMarket Tycoon - Shelf Stocking Controller
public class SupermarketShelf : MonoBehaviour {
    [Header("Shelf Inventory")]
    [SerializeField] private string productID;
    [SerializeField] private int maxCapacity = 10;
    [SerializeField] private Transform[] itemSlotTransforms;

    private int currentStock = 0;
    public bool HasStock => currentStock > 0;
    public bool IsFull => currentStock >= maxCapacity;

    public bool TryAddStock() {
        if (IsFull) return false;
        currentStock++;
        UpdateVisualDisplay();
        return true;
    }

    public bool TryTakeStock() {
        if (currentStock <= 0) return false;
        currentStock--;
        UpdateVisualDisplay();
        return true;
    }

    private void UpdateVisualDisplay() {
        for (int i = 0; i < itemSlotTransforms.Length; i++) {
            itemSlotTransforms[i].gameObject.SetActive(i < currentStock);
        }
    }
}`
    },
    challengeSolution: {
      problem: "High volume of customer pathfinding to popular shelves caused NavMesh agent logjams at aisle intersections.",
      solution: "Architected a staggered queue slot registry with localized agent avoidance priorities and non-blocking shelf interaction cones.",
      result: "Smooth customer traffic flow through checkout counters even during peak store upgrade volumes."
    }
  }
];

class ProjectsManager {
  constructor() {
    this.grid = document.getElementById('projects-grid');
    this.filterBtns = document.querySelectorAll('.filter-btn');
    this.modal = document.getElementById('project-modal');
    this.modalTitle = document.getElementById('project-modal-title');
    this.modalGenre = document.getElementById('project-modal-genre');
    this.modalBody = document.getElementById('project-modal-body');
    this.modalCloseBtn = document.getElementById('project-modal-close');

    this.currentFilter = 'all';
    this.init();
  }

  init() {
    this.renderCards();
    this.bindFilters();
    this.bindModalEvents();
  }

  bindFilters() {
    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = btn.dataset.filter;
        this.renderCards();
      });
    });
  }

  renderCards() {
    if (!this.grid) return;
    this.grid.innerHTML = '';

    const filtered = this.currentFilter === 'all' 
      ? PROJECTS_DATA 
      : PROJECTS_DATA.filter(p => {
          if (this.currentFilter === 'unity') return p.engine.toLowerCase().includes('unity');
          if (this.currentFilter === 'unreal') return p.engine.toLowerCase().includes('unreal');
          if (this.currentFilter === 'mobile') return p.platform.toLowerCase().includes('android') || p.platform.toLowerCase().includes('mobile');
          if (this.currentFilter === 'pc') return p.platform.toLowerCase().includes('pc');
          if (this.currentFilter === 'team') return p.team.toLowerCase().includes('team') || p.tags.some(t => t.toLowerCase().includes('team'));
          if (this.currentFilter === 'jam') return p.tags.some(t => t.toLowerCase().includes('jam') || t.toLowerCase().includes('hackathon'));
          return true;
        });

    filtered.forEach(p => {
      const card = document.createElement('div');
      card.className = 'project-card';
      
      const mediaHTML = p.thumbnail 
        ? `<div class="project-media-wrapper" style="position: relative; overflow: hidden; height: 220px;">
             <img src="${p.thumbnail}" alt="${p.title}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease;" />
             <span class="project-badge-tag">${p.badge}</span>
             <div style="position: absolute; bottom: 0.75rem; right: 0.75rem; background: rgba(0,0,0,0.85); color: #00d2ff; font-family: var(--font-mono); font-size: 0.72rem; padding: 0.25rem 0.55rem; border-radius: 4px; border: 1px solid #00d2ff;">▶ VIDEO DEMO</div>
           </div>`
        : `<div class="project-media-wrapper">
             <canvas class="project-canvas-preview" data-effect="${p.canvasEffect}"></canvas>
             <span class="project-badge-tag">${p.badge}</span>
           </div>`;

      card.innerHTML = `
        ${mediaHTML}
        <div class="project-body">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.35rem;">
            <h3 class="project-title">${p.title}</h3>
            <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--accent-secondary); background: rgba(0, 210, 255, 0.1); padding: 0.15rem 0.45rem; border-radius: 3px;">${p.platform}</span>
          </div>
          <span class="project-genre">${p.genre}</span>
          <p class="project-desc">${p.desc}</p>
          
          <div class="project-tech-tags">
            ${p.tags.map(t => `<span class="tech-pill">${t}</span>`).join('')}
          </div>

          <div class="project-card-footer" style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
            <button class="cyber-btn btn-view-project" data-id="${p.id}" style="padding: 0.45rem 0.9rem; font-size: 0.75rem; flex: 1;">
              CASE STUDY 📖
            </button>
            <a href="${p.demoUrl}" class="cyber-btn btn-secondary" style="padding: 0.45rem 0.8rem; font-size: 0.75rem; text-decoration: none;">
              SHOWCASE 🕹️
            </a>
            <a href="${p.githubUrl}" target="_blank" class="cyber-btn btn-secondary" style="padding: 0.45rem 0.8rem; font-size: 0.75rem; text-decoration: none;">
              GITHUB 💻
            </a>
          </div>
        </div>
      `;

      this.grid.appendChild(card);
    });

    const viewBtns = this.grid.querySelectorAll('.btn-view-project');
    viewBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const proj = PROJECTS_DATA.find(p => p.id === id);
        if (proj) this.openModal(proj);
      });
    });

    this.initCardCanvases();
  }

  initCardCanvases() {
    const canvases = this.grid.querySelectorAll('.project-canvas-preview');
    canvases.forEach(cvs => {
      const ctx = cvs.getContext('2d');
      cvs.width = cvs.parentElement.clientWidth || 380;
      cvs.height = cvs.parentElement.clientHeight || 220;

      const effect = cvs.dataset.effect;
      let angle = 0;

      const renderPreview = () => {
        angle += 0.025;
        ctx.fillStyle = '#090c12';
        ctx.fillRect(0, 0, cvs.width, cvs.height);

        ctx.strokeStyle = 'rgba(255, 119, 0, 0.08)';
        ctx.lineWidth = 1;
        const gridSize = 20;
        for (let x = 0; x < cvs.width; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, cvs.height);
          ctx.stroke();
        }
        for (let y = 0; y < cvs.height; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(cvs.width, y);
          ctx.stroke();
        }

        const cx = cvs.width / 2;
        const cy = cvs.height / 2;

        ctx.save();
        ctx.translate(cx, cy);

        if (effect === 'chrono') {
          ctx.rotate(angle);
          ctx.strokeStyle = '#00d2ff';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, 45, 0, Math.PI * 1.5);
          ctx.stroke();
        } else if (effect === 'drift') {
          ctx.rotate(-angle * 1.5);
          ctx.strokeStyle = '#ff6b00';
          ctx.lineWidth = 2;
          ctx.strokeRect(-35, -35, 70, 70);
        } else {
          ctx.rotate(angle);
          ctx.strokeStyle = '#ffa600';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, 35, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      };

      setInterval(renderPreview, 50);
    });
  }

  bindModalEvents() {
    if (this.modalCloseBtn) {
      this.modalCloseBtn.addEventListener('click', () => this.closeModal());
    }
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) this.closeModal();
      });
    }
  }

  openModal(proj) {
    if (window.soundFX) window.soundFX.playClick();
    if (window.achievementSystem) window.achievementSystem.addXP(25);

    if (this.modalTitle) this.modalTitle.textContent = `${proj.title} // Full Case Study`;
    if (this.modalGenre) this.modalGenre.textContent = `${proj.engine} • Role: ${proj.role} • Team: ${proj.team} • Time: ${proj.duration}`;

    const builtListHTML = proj.whatIBuilt.map(item => `<li>${item}</li>`).join('');

    const gddDownloadBtn = proj.gddDocxUrl
      ? `<a href="${proj.gddDocxUrl}" download="${proj.title.toUpperCase().replace(/\s+/g, '_')}_GDD.docx" class="cyber-btn" style="background: rgba(0, 210, 255, 0.15); border-color: #00d2ff; color: #00d2ff; text-decoration: none;">
           DOWNLOAD GDD (.DOCX) 📄
         </a>`
      : proj.gddPdfUrl
      ? `<a href="${proj.gddPdfUrl}" download="${proj.title.toUpperCase().replace(/\s+/g, '_')}_GDD.pdf" class="cyber-btn" style="background: rgba(255, 170, 0, 0.15); border-color: #ffaa00; color: #ffbb33; text-decoration: none;">
           DOWNLOAD GDD (.PDF) 📄
         </a>`
      : '';

    const maxVideoW = (proj.id === 'dont-look-back' || proj.id === 'time-shards') ? '680px' : '360px';
    const videoPreviewHTML = proj.videoUrl
      ? `<div style="margin-bottom: 1.5rem; border: 1px solid var(--border-color); border-radius: 8px; overflow: hidden; background: #000; max-width: ${maxVideoW}; margin-inline: auto;">
           <video src="${proj.videoUrl}" poster="${proj.thumbnail || ''}" controls loop playsinline style="width: 100%; display: block; max-height: 480px;"></video>
         </div>`
      : '';

    const htmlContent = `
      ${videoPreviewHTML}
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; background: var(--bg-tertiary); padding: 1rem; border-radius: 6px; border: 1px solid var(--border-color);">
        <div>
          <span style="font-family: var(--font-mono); font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase;">ENGINE & TOOLS</span>
          <div style="font-weight: 700; font-size: 0.9rem; color: var(--accent-primary);">${proj.engine}</div>
        </div>
        <div>
          <span style="font-family: var(--font-mono); font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase;">PLATFORM</span>
          <div style="font-weight: 700; font-size: 0.9rem; color: var(--text-primary);">${proj.platform}</div>
        </div>
        <div>
          <span style="font-family: var(--font-mono); font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase;">PROJECT STATUS</span>
          <div style="font-weight: 700; font-size: 0.9rem; color: var(--accent-secondary);">${proj.badge}</div>
        </div>
      </div>

      <h3 style="color: var(--accent-primary); font-family: var(--font-display); font-size: 1.15rem; margin-top: 1.25rem;">// Project Overview</h3>
      <p style="color: var(--text-secondary); margin-bottom: 1.25rem; font-size: 0.95rem;">${proj.desc}</p>

      <h3 style="color: var(--accent-primary); font-family: var(--font-display); font-size: 1.15rem; margin-top: 1.5rem;">🧠 What I Built (Gameplay Systems)</h3>
      <ul style="color: var(--text-secondary); padding-left: 1.25rem; line-height: 1.8; margin-bottom: 1.5rem; font-size: 0.92rem;">
        ${builtListHTML}
      </ul>

      <h3 style="color: var(--accent-primary); font-family: var(--font-display); font-size: 1.15rem; margin-top: 1.5rem;">💻 Technical Breakdown: ${proj.technicalBreakdown.title}</h3>
      <p style="color: var(--text-secondary); margin-bottom: 0.75rem; font-size: 0.92rem;">${proj.technicalBreakdown.explanation}</p>
      <pre class="code-preview-box"><code>${proj.technicalBreakdown.code}</code></pre>

      <h3 style="color: var(--accent-primary); font-family: var(--font-display); font-size: 1.15rem; margin-top: 1.5rem;">🧩 Challenges & Solutions (Problem Solving)</h3>
      <div style="background: rgba(255, 107, 0, 0.05); border-left: 3px solid var(--accent-primary); padding: 1rem 1.25rem; border-radius: 0 4px 4px 0; margin-bottom: 1.5rem;">
        <div style="margin-bottom: 0.5rem;"><strong style="color: #ff5555;">⚠️ Problem:</strong> <span style="color: var(--text-secondary);">${proj.challengeSolution.problem}</span></div>
        <div style="margin-bottom: 0.5rem;"><strong style="color: var(--accent-secondary);">💡 Solution:</strong> <span style="color: var(--text-secondary);">${proj.challengeSolution.solution}</span></div>
        <div><strong style="color: #39ff14;">🚀 Result:</strong> <span style="color: var(--text-primary); font-weight: 600;">${proj.challengeSolution.result}</span></div>
      </div>

      <div style="display: flex; gap: 1rem; margin-top: 2rem; border-top: 1px solid var(--border-color); padding-top: 1.25rem; flex-wrap: wrap;">
        <a href="${proj.githubUrl}" target="_blank" class="cyber-btn" style="text-decoration: none;">
          VIEW GITHUB REPO 💻
        </a>
        <a href="${proj.demoUrl}" class="cyber-btn btn-secondary" style="text-decoration: none;">
          SHOWCASE / PLAY ⚡
        </a>
        <a href="${proj.itchUrl}" target="_blank" class="cyber-btn btn-secondary" style="text-decoration: none;">
          ITCH.IO 🕹️
        </a>
        ${gddDownloadBtn}
      </div>
    `;

    if (this.modalBody) this.modalBody.innerHTML = htmlContent;
    if (this.modal) this.modal.classList.add('open');
  }

  closeModal() {
    if (this.modal) this.modal.classList.remove('open');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.projectsManager = new ProjectsManager();
});
