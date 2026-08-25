/**
 * Himanshu Meshram - Game Developer Portfolio Database
 * Featured projects, in-depth GDD case studies, technical breakdowns, and problem-solving metrics.
 */

const PROJECTS_DATA = [
  {
    id: "stasis-run",
    title: "Stasis Run (Freeze Run)",
    isFeatured: true,
    genre: "Casual / Arcade / Time-Control Mobile Runner",
    badge: "SOLO MOBILE RELEASE // 60 FPS",
    engine: "Unity 3D / C#",
    role: "Solo Gameplay Programmer & Systems Designer",
    team: "Solo Project (Design & Code)",
    duration: "Solo Project",
    platform: "Android (Mobile)",
    desc: "A strategic time-control endless runner where the player automatically moves forward and controls time itself by holding the screen to navigate through hazardous moving obstacles.",
    tags: ["Unity 3D", "C#", "Mobile (Android)", "Time.timeScale", "One-Touch Input", "Energy System", "Object Pooling", "GDD Included"],
    githubUrl: "https://github.com/HimanshuMeshrm/Statis-Run-Mobile-Ball-Runner-Game",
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
      problem: "Standard Time.timeScale modification caused erratic physics stuttering when unfreezing while moving across high-velocity obstacle colliders.",
      solution: "Synchronized Time.fixedDeltaTime dynamically alongside Time.timeScale and decoupled kinematic interpolation using unscaled delta accumulation.",
      result: "Silky-smooth 60 FPS mobile transitions with zero physics clipping or tunnel-through glitches."
    }
  },
  {
    id: "dont-look-back",
    title: "Don't Look Back",
    isFeatured: true,
    genre: "First-Person Atmospheric / Psychological Horror",
    badge: "UNREAL ENGINE 5 // BLUEPRINTS",
    engine: "Unreal Engine 5",
    role: "Solo Gameplay & Level Designer / Blueprint Programmer",
    team: "Solo Project (Design, Art & Code)",
    duration: "Solo Project",
    platform: "PC (Windows)",
    desc: "A tense first-person corridor horror game where players explore a dimly lit subterranean facility, navigating around an entity that hunts in darkness and only freezes under direct, safe illumination.",
    tags: ["Unreal Engine 5", "Blueprints", "PC (Windows)", "Lumen Lighting", "AI Behavior Tree", "Spatial Audio", "Horror", "GDD Included"],
    githubUrl: "https://github.com/HimanshuMeshrm/Dont-Look-Back-Unreal-Game",
    demoUrl: "#projects-section",
    itchUrl: "https://himanshumeshrm.itch.io/",
    videoUrl: "assets/videos/dont_look_back_gameplay.mp4",
    thumbnail: "assets/dont_look_back_thumbnail.jpg",
    actionThumbnail: "assets/dont_look_back_action.jpg",
    gddPdfUrl: "assets/docs/DONT_LOOK_BACK_GDD.pdf",
    canvasEffect: "matrix",
    stats: {
      fps: "60 FPS with Lumen High",
      codeLines: "Visual Blueprint Nodes & FSM",
      entities: "Dynamic Shadow Entity AI & Safe Zones"
    },
    whatIBuilt: [
      "Light-Sensitive Shadow Entity AI: Pursues the player through dark corridors; halts, stuns, and recoils when entering designated safe spotlight zones.",
      "Tension Pacing & Heartbeat Audio: Spatial proximity triggers that dynamically scale auditory heartbeat frequency and screen chromatic aberration.",
      "Claustrophobic Modular Level Geometry: Built modular subterranean facility corridors with low ambient lighting and volumetric dust fog.",
      "Modular Collision Trigger Architecture: Lightweight Blueprint Trigger Volumes managing door sequences, ambient jump scares, and safety zones.",
      "Loss & Victory Conditions: Proximity-based instant capture jumpscare, alongside a fuse-box unlocking sequence for facility escape.",
      "Comprehensive 14-Chapter GDD: Authored full GDD covering atmosphere pillars, AI state flowcharts, audio mechanics, and lighting design."
    ],
    technicalBreakdown: {
      title: "Shadow Entity Safe-Zone Detection (Blueprint Logic)",
      explanation: "Uses Blueprint Interface triggers and line-of-sight checks to calculate whether the entity is inside light radius, adjusting movement speed and aggressive state.",
      code: `// Unreal Engine 5 - Entity AI Light Detection Logic (Blueprint Pseudocode)
Event OnOverlapBegin (OverlappedComponent, OtherActor) {
    if (OtherActor.ImplementsInterface(BPI_LightSource)) {
        AIController.SetMovementSpeed(0.0f); // Freeze movement in light
        PlayStunAudioCue();
        TriggerScreenDistortion(Intensity = 0.8f);
        SetCurrentState(EEntityState::Blinded);
    }
}

Event OnOverlapEnd (OverlappedComponent, OtherActor) {
    if (OtherActor.ImplementsInterface(BPI_LightSource)) {
        AIController.SetMovementSpeed(DefaultChaseSpeed * 1.25f); // Enraged chase
        SetCurrentState(EEntityState::Hunting);
    }
}`
    },
    challengeSolution: {
      problem: "Real-time shadow casting from moving AI entities inside Lumen dynamic lights caused severe frame-time spikes in narrow corridors.",
      solution: "Switched secondary fill lights to stationary non-shadow-casting point lights and restricted dynamic shadow evaluation strictly to primary spotlight frustums.",
      result: "Maintained solid 60 FPS in UE5 across all corridor encounter zones without compromising spooky volumetric visuals."
    }
  },
  {
    id: "time-shards",
    title: "Time Shards",
    isFeatured: true,
    genre: "3D Isometric / Puzzle-Action & Combat",
    badge: "FEATURED PC TITLE // 60 FPS",
    engine: "Unity 3D / C#",
    role: "Solo Gameplay Programmer & Level / Puzzle Designer",
    team: "Solo Project (Design & Code)",
    duration: "Solo Project",
    platform: "PC (3D Isometric)",
    desc: "A futuristic 3D isometric puzzle-action game where the player manipulates local time fields to freeze deadly saw blades, halt moving platforms mid-flight, defeat enemy drones, and collect energy shards.",
    tags: ["Unity 3D", "C#", "PC (3D Isometric)", "Time Manipulation", "Puzzle Mechanics", "Enemy AI Patrol", "URP Lighting", "GDD Included"],
    githubUrl: "https://github.com/HimanshuMeshrm/SciFi-Isometric-Game",
    demoUrl: "#projects-section",
    itchUrl: "https://himanshumeshrm.itch.io/",
    videoUrl: "assets/videos/time_shards_gameplay.mp4",
    thumbnail: "assets/time_shards_thumbnail.jpg",
    actionThumbnail: "assets/time_shards_action.jpg",
    gddPdfUrl: "assets/docs/TIME_SHARDS_GDD.pdf",
    canvasEffect: "vulkan",
    stats: {
      fps: "60 FPS on PC URP",
      codeLines: "Clean modular C# systems",
      entities: "Dynamic hazards, 3 Time Shards, Drone AI"
    },
    whatIBuilt: [
      "Saw Blade Stasis Ability (Q): Target nearby rotating saw blades to halt their rotation and trajectory, allowing safe traversal across narrow catwalks.",
      "Moving Platform Freezing (E): Freeze moving platforms mid-air to create custom bridge steps and leap across impassable laser chasms.",
      "3-Shard Objective & Energy Barrier: Collect 3 distributed Chrono-Shards across the research facility to deactivate the security shield and reach the extraction pad.",
      "Mechanical Drone Combat AI: Patrol-to-combat enemy drones with custom raycast projectile shooting and player health depletion.",
      "Modular Time Manipulation Architecture: Built polymorphic ITimeManipulatable interface for seamless addition of new time-responsive objects.",
      "Complete 50-Section GDD: Authored full GDD with isometric camera specs, hazard timelines, enemy balance tables, and environmental art direction."
    ],
    technicalBreakdown: {
      title: "Polymorphic Time-Stasis Interface (C#)",
      explanation: "Decouples time manipulation from specific object classes using an interface that preserves physics velocities for resumption.",
      code: `// Time Shards - Universal Time Stasis Interface
public interface ITimeManipulatable {
    void FreezeTime();
    void ResumeTime();
    bool IsFrozen { get; }
}

public class StasisPlatform : MonoBehaviour, ITimeManipulatable {
    [SerializeField] private Vector3 moveVelocity;
    private Vector3 cachedVelocity;
    public bool IsFrozen { get; private set; }

    public void FreezeTime() {
        if (IsFrozen) return;
        IsFrozen = true;
        cachedVelocity = GetComponent<Rigidbody>().linearVelocity;
        GetComponent<Rigidbody>().isKinematic = true; // Lock position mid-air
    }

    public void ResumeTime() {
        if (!IsFrozen) return;
        IsFrozen = false;
        GetComponent<Rigidbody>().isKinematic = false;
        GetComponent<Rigidbody>().linearVelocity = cachedVelocity;
    }
}`
    },
    challengeSolution: {
      problem: "Freezing platforms while the player was standing on them caused the character controller to slide off or inherit infinite residual velocity.",
      solution: "Parented player transform to frozen platform during stasis and implemented kinematic velocity zeroing before unfreezing.",
      result: "Precise, platforming feel with reliable mid-air stepping and zero player drift."
    }
  },
  {
    id: "echoes-of-the-past",
    title: "Echoes of the Past",
    isFeatured: true,
    genre: "First-Person Psychological Horror & Reality Shifting",
    badge: "TEAM PROJECT // REALITY LOCK CAMERA",
    engine: "Unity 3D / C#",
    role: "Programmer & Level Designer",
    team: "Team of 4 (Himanshu Meshram, Advait Rege, Shreyash Shejwal, Shubham Gurav)",
    duration: "Academic / Team Showcase",
    platform: "PC (First-Person 3D)",
    desc: "A first-person psychological horror investigation game where reality constantly shifts between normal and anomaly states. Players use an experimental Reality Lock Camera to document environmental distortions, reconstruct memory echoes, and permanently lock chosen reality configurations.",
    tags: ["Unity 3D", "C#", "First-Person Horror", "Reality Shifting", "Anomaly Detection", "Team of 4", "GDD Included"],
    githubUrl: "https://github.com/HimanshuMeshrm",
    demoUrl: "#projects-section",
    itchUrl: "https://himanshumeshrm.itch.io/",
    videoUrl: "assets/videos/echoes_of_the_past_gameplay.mp4",
    thumbnail: "assets/echoes_thumbnail.jpg",
    actionThumbnail: "assets/echoes_thumb_2.jpg",
    gddPdfUrl: "assets/docs/ECHOES_OF_THE_PAST_GDD.pdf",
    canvasEffect: "matrix",
    stats: {
      fps: "60 FPS Locked on PC",
      codeLines: "Decoupled Anomaly & Camera State C#",
      entities: "Dynamic Anomaly Controllers & Audio Distortions"
    },
    whatIBuilt: [
      "Reality Lock Camera Engine: Programmed the central mechanic that inspects dual-state anomaly meshes and permanently locks selected reality states.",
      "Dual-State Anomaly Objects: Developed architecture allowing environmental props to alternate between normal and decayed/corrupted anomaly versions.",
      "First-Person Kinematic Locomotion: Implemented responsive walking, crouching, flashlight mechanics, and smooth head-bob with Zero-GC profiling.",
      "Level Design & Tension Pacing: Co-designed 3 core zones (Reception Tutorial, Patient Ward, Echo Room) with controlled atmospheric lighting.",
      "Audio Distortion Systems: Integrated dynamic static, whispers, and distance-scaled audio effects triggering near unsolved anomalies.",
      "Comprehensive 11-Section GDD: Co-authored technical GDD covering core vision, reality manipulation pillars, puzzle diagrams, and progression."
    ],
    technicalBreakdown: {
      title: "Reality Lock Camera & Anomaly Resolver (C#)",
      explanation: "Inspects Raycast target anomalies within camera viewfinder frustum, validates anomaly state, and triggers permanent reality resolution.",
      code: `// Echoes of the Past - Reality Lock Controller
public class AnomalyObject : MonoBehaviour {
    [Header("Dual Reality Meshes")]
    [SerializeField] private GameObject stateANormal;
    [SerializeField] private GameObject stateBAnomaly;
    [SerializeField] private bool startsAsAnomaly = true;

    private bool currentIsAnomaly;
    private bool isLocked = false;

    public void ResolveAnomaly() {
        if (isLocked) return;
        isLocked = true;
        currentIsAnomaly = false;
        
        stateANormal.SetActive(true);
        stateBAnomaly.SetActive(false);

        RealityManager.Instance.OnAnomalyResolved(this);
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
    isFeatured: true,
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
    isFeatured: true,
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
  },
  {
    id: "advanced-parkour-system",
    title: "Advanced 3D Parkour System",
    isFeatured: false,
    genre: "Kinematic Locomotion / Procedural Traversal",
    badge: "PHYSICS & KINEMATICS // 3D PARKOUR",
    engine: "Unity 3D / C#",
    role: "Gameplay & Physics Systems Programmer",
    team: "Solo Project",
    duration: "Complete Engine System",
    platform: "PC / Console",
    desc: "A procedural 3D parkour and locomotion system featuring dynamic ledge detection raycasts, contextual obstacle vaulting, wall climbing, sliding, and root-motion kinematic blending.",
    tags: ["Unity 3D", "C#", "Parkour", "Character Controller", "Raycasting", "Root Motion", "Ledge Climbing", "GitHub Open Source"],
    githubUrl: "https://github.com/HimanshuMeshrm/Advanced-Parkour-System",
    demoUrl: "https://github.com/HimanshuMeshrm/Advanced-Parkour-System",
    itchUrl: "https://himanshumeshrm.itch.io/",
    canvasEffect: "drift",
    stats: {
      fps: "60 FPS Locked",
      codeLines: "Procedural C# Traversal Engine",
      entities: "Dynamic Ledge Scanning & Vault Nodes"
    },
    whatIBuilt: [
      "Procedural Ledge Detection: Dual raycast height and forward depth scanning predicting reachable grab edges.",
      "Contextual Obstacle Vaulting: Evaluates obstacle bounding thickness to dynamically choose between low-vault, hurdle leap, or high-mantle climb.",
      "Wall Running & Surface Normal Alignment: Vector projection aligning character trajectory across curved wall geometry.",
      "Kinematic Root Motion Blending: Seamless blending between standard kinematic movement and procedural climbing animations."
    ],
    technicalBreakdown: {
      title: "Procedural Ledge Detection Raycasting (C#)",
      explanation: "Casts forward and downward raycasts from the player character to detect climbable edges and calculate exact grab coordinates.",
      code: `// Advanced Parkour - Procedural Ledge Detection
public class ParkourController : MonoBehaviour {
    [SerializeField] private LayerMask obstacleLayer;
    [SerializeField] private float reachDistance = 1.2f;

    public bool TryFindLedge(out Vector3 grabPoint) {
        grabPoint = Vector3.zero;
        RaycastHit hit;
        // Forward eye raycast
        if (Physics.Raycast(transform.position + Vector3.up * 1.8f, transform.forward, out hit, reachDistance, obstacleLayer)) {
            // Downward raycast to find edge surface
            Vector3 origin = hit.point + transform.forward * 0.1f + Vector3.up * 0.5f;
            if (Physics.Raycast(origin, Vector3.down, out RaycastHit downHit, 1.0f, obstacleLayer)) {
                grabPoint = downHit.point;
                return true;
            }
        }
        return false;
    }
}`
    },
    challengeSolution: {
      problem: "Snapping to ledge coordinates during high-speed leaps caused jarring visual camera pops.",
      solution: "Applied Hermite curve interpolation and matched character velocity smoothly over 150ms before anchoring.",
      result: "Natural, AAA-feeling ledge grabs across arbitrary environment geometry."
    }
  },
  {
    id: "first-person-shooter",
    title: "FPS Controller & Weapon System",
    isFeatured: false,
    genre: "First-Person Shooter / Modular Ballistics",
    badge: "COMBAT FRAMEWORK // BALLISTICS",
    engine: "Unity 3D / C#",
    role: "Gameplay Systems Programmer",
    team: "Solo Project",
    duration: "Complete Framework",
    platform: "PC (Windows)",
    desc: "A modular first-person shooter framework featuring raycast hitscan ballistics, procedural weapon sway, recoil impulse patterns, dynamic crosshair bloom, and reload state handling.",
    tags: ["Unity 3D", "C#", "FPS", "Weapon Sway", "Recoil Patterns", "Hitscan Ballistics", "Object Pooling", "GitHub Open Source"],
    githubUrl: "https://github.com/HimanshuMeshrm/First-Person-Shooter",
    demoUrl: "https://github.com/HimanshuMeshrm/First-Person-Shooter",
    itchUrl: "https://himanshumeshrm.itch.io/",
    canvasEffect: "vulkan",
    stats: {
      fps: "120+ FPS",
      codeLines: "Modular Weapon Architecture",
      entities: "Raycast Hitscan & Particle Impacts"
    },
    whatIBuilt: [
      "Modular Weapon Architecture: ScriptableObject-driven weapon profiles (Fire rate, damage drop-off, recoil curves, ammo capacity).",
      "Procedural Weapon Sway & Recoil: Spring-damper physics generating realistic weapon kickback and rotational recovery.",
      "Hitscan Ballistics & Particle Spawning: Zero-allocation particle and bullet hole decal pooling via surface material tag detection.",
      "Dynamic Crosshair Bloom: Real-time UI crosshair expansion reflecting player movement speed and sustained fire spread."
    ],
    technicalBreakdown: {
      title: "Procedural Recoil Spring Physics (C#)",
      explanation: "Calculates procedural spring recoil displacement and rotational damping to simulate realistic firearm kick.",
      code: `// FPS Weapon - Procedural Recoil Spring
public class WeaponRecoil : MonoBehaviour {
    [SerializeField] private Vector3 recoilRotation = new Vector3(-2f, 0.5f, 0.5f);
    [SerializeField] private float snappiness = 10f;
    [SerializeField] private float returnSpeed = 6f;

    private Vector3 currentRotation, targetRotation;

    public void FireRecoil() {
        targetRotation += new Vector3(recoilRotation.x, Random.Range(-recoilRotation.y, recoilRotation.y), Random.Range(-recoilRotation.z, recoilRotation.z));
    }

    private void Update() {
        targetRotation = Vector3.Lerp(targetRotation, Vector3.zero, returnSpeed * Time.deltaTime);
        currentRotation = Vector3.Slerp(currentRotation, targetRotation, snappiness * Time.fixedDeltaTime);
        transform.localRotation = Quaternion.Euler(currentRotation);
    }
}`
    },
    challengeSolution: {
      problem: "Continuous firing caused rapid camera drift that threw off player mouse sensitivity.",
      solution: "Separated weapon mesh recoil spring from camera transform, applying only dampened vertical kick to the main camera.",
      result: "Satisfying weapon feel with crisp, controllable gunplay."
    }
  },
  {
    id: "enemy-ai-statemachine",
    title: "Enemy AI Finite State Machine",
    isFeatured: false,
    genre: "AI Architecture / Gameplay Systems",
    badge: "AI ARCHITECTURE // FSM",
    engine: "Unity 3D / C#",
    role: "AI Systems Programmer",
    team: "Solo Architecture",
    duration: "Core AI Framework",
    platform: "Unity Engine",
    desc: "A decoupled, hierarchical Finite State Machine (FSM) framework for intelligent enemy NPCs. Includes sensory perception cones, suspicious alert investigation, pathfinding patrol routes, and aggressive chase behaviors.",
    tags: ["Unity 3D", "C#", "Enemy AI", "Finite State Machine", "NavMesh", "Sensory Detection", "Decoupled Architecture", "GitHub Open Source"],
    githubUrl: "https://github.com/HimanshuMeshrm/EnemyAI_StateMachine",
    demoUrl: "https://github.com/HimanshuMeshrm/EnemyAI_StateMachine",
    itchUrl: "https://himanshumeshrm.itch.io/",
    canvasEffect: "matrix",
    stats: {
      fps: "Zero GC Allocations",
      codeLines: "Generic Interface FSM",
      entities: "Patrol, Alert, Chase & Attack States"
    },
    whatIBuilt: [
      "Generic State Machine Architecture: Decoupled state transition manager supporting entry, update, and exit lifecycle hooks.",
      "Sensory Perception System: Field-of-view angle checks, occlusion raycasts, and auditory sound stimulus triggers.",
      "Dynamic Investigation Behavior: Enemies inspect last known player positions before resuming patrol paths.",
      "NavMesh Integration: Smooth agent path recalculation with dynamic obstacle avoidance."
    ],
    technicalBreakdown: {
      title: "Decoupled Enemy AI State Interface (C#)",
      explanation: "Defines clean modular interface contracts for enemy behaviors without monolithic MonoBehaviour god-scripts.",
      code: `// Enemy AI - Generic State Machine Interface
public interface IEnemyState {
    void EnterState(EnemyAIContext context);
    void UpdateState(EnemyAIContext context);
    void ExitState(EnemyAIContext context);
}

public class ChaseState : IEnemyState {
    public void EnterState(EnemyAIContext context) {
        context.NavAgent.speed = context.ChaseSpeed;
        context.PlayAlertSFX();
    }
    public void UpdateState(EnemyAIContext context) {
        context.NavAgent.SetDestination(context.PlayerTransform.position);
        if (context.DistanceToPlayer <= context.AttackRange) {
            context.StateMachine.TransitionTo<AttackState>();
        }
    }
    public void ExitState(EnemyAIContext context) {}
}`
    },
    challengeSolution: {
      problem: "Multiple AI agents executing simultaneous raycasts every frame caused CPU spikes on large enemy packs.",
      solution: "Implemented time-sliced staggered sensory updates where perception checks run on alternate tick frames.",
      result: "Supported 50+ concurrent intelligent AI agents with zero frame drops."
    }
  },
  {
    id: "trash-collector",
    title: "Trash Collector",
    isFeatured: false,
    genre: "Physics-Based Action / Sorting Arcade",
    badge: "PHYSICS ARCADE // 3D",
    engine: "Unity 3D / C#",
    role: "Gameplay & Physics Programmer",
    team: "Solo Project",
    duration: "Arcade Release",
    platform: "PC / WebGL",
    desc: "An engaging physics-driven cleanup arcade game where players collect, sort, and process recyclable items across environmental hazards with multiplier scoring combos.",
    tags: ["Unity 3D", "C#", "Physics Rigidbody", "Arcade", "Object Sorting", "Combo System", "GitHub Open Source"],
    githubUrl: "https://github.com/HimanshuMeshrm/Trash-Collector",
    demoUrl: "https://github.com/HimanshuMeshrm/Trash-Collector",
    itchUrl: "https://himanshumeshrm.itch.io/",
    canvasEffect: "drift",
    stats: {
      fps: "60 FPS",
      codeLines: "Physics Trigger Handlers",
      entities: "Dynamic Item Spawners & Sorting Bins"
    },
    whatIBuilt: [
      "Rigidbody Item Physics: Physical mass, bouncing, and collision response for various scrap materials.",
      "Sorting Trigger Zones: Automated classification receptors allocating bonus score for accurate bin matching.",
      "Dynamic Combo Multiplier: Consecutive matching items escalate score multiplier with audio pitch feedback.",
      "Hazard Avoidance: Environmental barriers that deflect items or penalize inaccurate deposits."
    ],
    technicalBreakdown: {
      title: "Physics Sorting Trigger Manager (C#)",
      explanation: "Evaluates scrap object metadata upon trigger volume entry and rewards multiplier combos.",
      code: `// Trash Collector - Sorting Trigger
public class RecyclingBin : MonoBehaviour {
    [SerializeField] private TrashType acceptedType;
    [SerializeField] private int baseScore = 100;

    private void OnTriggerEnter(Collider other) {
        if (other.TryGetComponent<TrashItem>(out var item)) {
            if (item.Type == acceptedType) {
                ScoreManager.Instance.AddScore(baseScore * ScoreManager.Instance.CurrentMultiplier);
                ScoreManager.Instance.IncrementCombo();
                Destroy(other.gameObject);
            }
        }
    }
}`
    },
    challengeSolution: {
      problem: "High-speed thrown items occasionally tunneled through thin bin colliders.",
      solution: "Switched scrap items to Continuous Speculative collision detection and thickened trigger bounds.",
      result: "Flawless physical sorting detection regardless of player throw speed."
    }
  },
  {
    id: "save-the-tree",
    title: "Save the Tree",
    isFeatured: false,
    genre: "Environmental Action / Survival Defense",
    badge: "ACTION DEFENSE // SURVIVAL",
    engine: "Unity 3D / C#",
    role: "Solo Game Programmer & Designer",
    team: "Solo Project",
    duration: "Indie Prototype",
    platform: "PC (Windows)",
    desc: "An action survival defense game where players protect a sacred ancient tree from incoming environmental threats, gathering vital water resources and building defense perimeters.",
    tags: ["Unity 3D", "C#", "Action", "Tower Defense", "Resource Management", "Particle VFX", "GitHub Open Source"],
    githubUrl: "https://github.com/HimanshuMeshrm/Save-the-tree-game",
    demoUrl: "https://github.com/HimanshuMeshrm/Save-the-tree-game",
    itchUrl: "https://himanshumeshrm.itch.io/",
    canvasEffect: "vulkan",
    stats: {
      fps: "60 FPS",
      codeLines: "Wave Spawner & Defense Logic",
      entities: "Resource Nodes & Tree Health Matrix"
    },
    whatIBuilt: [
      "Resource Gathering Mechanics: Collect water and nutrient droplets to heal and nurture the central tree.",
      "Dynamic Enemy Waves: Progressive wave spawner deploying varied environmental blight creatures.",
      "Perimeter Defense Structures: Place protective barricades and sprinkler turrets using collected currency.",
      "Vitality Health Matrix: Tree visual growth stages reflecting current health percentage."
    ],
    technicalBreakdown: {
      title: "Tree Vitality & Wave Manager (C#)",
      explanation: "Coordinates tree health decay, restorative watering inputs, and enemy wave escalation.",
      code: `// Save The Tree - Vitality Controller
public class SacredTree : MonoBehaviour {
    [SerializeField] private float maxHealth = 500f;
    private float currentHealth;

    public void HealTree(float amount) {
        currentHealth = Mathf.Min(maxHealth, currentHealth + amount);
        UIManager.Instance.UpdateTreeHealth(currentHealth / maxHealth);
    }

    public void DamageTree(float damage) {
        currentHealth = Mathf.Max(0f, currentHealth - damage);
        UIManager.Instance.UpdateTreeHealth(currentHealth / maxHealth);
        if (currentHealth <= 0f) GameManager.Instance.TriggerGameOver();
    }
}`
    },
    challengeSolution: {
      problem: "Simultaneous enemy attacks on the central tree caused abrupt health drops without player warning.",
      solution: "Added an acoustic alarm heartbeat and directional damage indicator arrows pointing toward attacking mobs.",
      result: "Clear player situational awareness and tactical responsiveness during intense waves."
    }
  },
  {
    id: "rocket-shooter",
    title: "Rocket Shooter",
    isFeatured: false,
    genre: "Space Arcade / Bullet-Hell Combat",
    badge: "ARCADE SHOOTER // RETRO",
    engine: "Unity 3D / C#",
    role: "Gameplay Programmer",
    team: "Solo Project",
    duration: "Arcade Release",
    platform: "PC / WebGL",
    desc: "A high-octane retro space arcade shooter with responsive spaceship thrust kinematics, high-density projectile pooling, wave difficulty curves, and screen-shake explosions.",
    tags: ["Unity 3D", "C#", "Arcade Shooter", "Bullet-Hell", "Object Pooling", "Particle Thrusters", "GitHub Open Source"],
    githubUrl: "https://github.com/HimanshuMeshrm/Rocket-Shooter",
    demoUrl: "https://github.com/HimanshuMeshrm/Rocket-Shooter",
    itchUrl: "https://himanshumeshrm.itch.io/",
    canvasEffect: "vulkan",
    stats: {
      fps: "144 FPS Locked",
      codeLines: "Zero-GC Projectile Pooling",
      entities: "Waves of Target Drones & Powerups"
    },
    whatIBuilt: [
      "Inertial Spaceship Locomotion: Smooth acceleration and angular drag simulating zero-gravity flight.",
      "High-Density Projectile Pooling: Pre-warmed bullet pool handling hundreds of concurrent laser rounds.",
      "Wave Progression Spawner: Formations of alien fighter craft with distinct attack trajectories.",
      "Explosion VFX & Screen Shake: Procedural perlin camera shake upon impact."
    ],
    technicalBreakdown: {
      title: "Zero-Allocation Laser Pooling System (C#)",
      explanation: "Recycles projectile GameObjects via a circular FIFO queue to eliminate garbage collection hitching.",
      code: `// Rocket Shooter - Laser Pool
public class LaserPool : MonoBehaviour {
    [SerializeField] private GameObject laserPrefab;
    [SerializeField] private int poolSize = 100;
    private Queue<GameObject> pool = new Queue<GameObject>();

    private void Awake() {
        for (int i = 0; i < poolSize; i++) {
            var obj = Instantiate(laserPrefab, transform);
            obj.SetActive(false);
            pool.Enqueue(obj);
        }
    }

    public GameObject SpawnLaser(Vector3 position, Quaternion rotation) {
        var laser = pool.Dequeue();
        laser.transform.SetPositionAndRotation(position, rotation);
        laser.SetActive(true);
        pool.Enqueue(laser);
        return laser;
    }
}`
    },
    challengeSolution: {
      problem: "Spawning hundreds of laser particles per minute generated garbage collection spikes.",
      solution: "Implemented pooled particle emissions and circular projectile queues.",
      result: "Locked 144 FPS arcade performance even during heavy bullet-hell barrages."
    }
  },
  {
    id: "cat-runner",
    title: "Cat Runner 3D",
    isFeatured: false,
    genre: "Endless Runner / Mobile Arcade",
    badge: "3D RUNNER // CASUAL",
    engine: "Unity 3D / C#",
    role: "Gameplay Programmer",
    team: "Solo Project",
    duration: "Casual Release",
    platform: "Android (Mobile) / WebGL",
    desc: "A vibrant, fast-paced 3D endless runner featuring multi-lane swipe switching, double jumping, fish collectible streaks, and procedural track hazard generation.",
    tags: ["Unity 3D", "C#", "Mobile", "Endless Runner", "Swipe Gestures", "Procedural Track", "GitHub Open Source"],
    githubUrl: "https://github.com/HimanshuMeshrm/Cat-Runner",
    demoUrl: "https://github.com/HimanshuMeshrm/Cat-Runner",
    itchUrl: "https://himanshumeshrm.itch.io/",
    canvasEffect: "drift",
    stats: {
      fps: "60 FPS Locked on Mobile",
      codeLines: "Track Recycling Pipeline",
      entities: "Collectibles & Procedural Obstacles"
    },
    whatIBuilt: [
      "Multi-Lane Locomotion Controller: Snappy 3-lane lateral movement with touch swipe detection.",
      "Procedural Endless Track Generator: Seamless chunk recycling with dynamic obstacle spawns.",
      "Collectible Magnet & Multiplier Powers: Temporary powerup buffs boosting run scores.",
      "Fluid Animation States: Running, jumping, sliding, and collision stumble blend trees."
    ],
    technicalBreakdown: {
      title: "Procedural Track Chunk Recycler (C#)",
      explanation: "Recycles track segments ahead of the camera and respawns them at the forward horizon.",
      code: `// Cat Runner - Track Segment Recycler
public class TrackManager : MonoBehaviour {
    [SerializeField] private GameObject[] trackPrefabs;
    [SerializeField] private float segmentLength = 30f;
    [SerializeField] private int activeSegments = 5;

    private float spawnZ = 0f;
    private List<GameObject> activeList = new List<GameObject>();

    public void RecycleOldestChunk() {
        var oldChunk = activeList[0];
        activeList.RemoveAt(0);
        oldChunk.transform.position = Vector3.forward * spawnZ;
        spawnZ += segmentLength;
        activeList.Add(oldChunk);
    }
}`
    },
    challengeSolution: {
      problem: "Sudden lane changes near obstacles could cause player clipping through barrier corners.",
      solution: "Implemented capsule raycast pre-sweeps along the intended lane change path.",
      result: "Crisp and responsive mobile touch navigation with zero wall clipping."
    }
  },
  {
    id: "fruit-collector",
    title: "Fruit Collector Arcade",
    isFeatured: false,
    genre: "Catch & Score / Reflex Casual",
    badge: "CASUAL ARCADE // 2D/3D",
    engine: "Unity 3D / C#",
    role: "Gameplay Programmer",
    team: "Solo Project",
    duration: "Casual Prototype",
    platform: "PC / Mobile",
    desc: "An addictive reflex arcade game testing hand-eye coordination with physics-based falling fruits, hazardous bomb avoidance, combo multipliers, and high-score saves.",
    tags: ["Unity 3D", "C#", "Arcade", "Reflex Game", "Physics Falling Objects", "Combo Multiplier", "GitHub Open Source"],
    githubUrl: "https://github.com/HimanshuMeshrm/Fruit-Collector",
    demoUrl: "https://github.com/HimanshuMeshrm/Fruit-Collector",
    itchUrl: "https://himanshumeshrm.itch.io/",
    canvasEffect: "drift",
    stats: {
      fps: "60 FPS",
      codeLines: "Spawner & Score Manager",
      entities: "Fruit Physics & Streak Multiplier"
    },
    whatIBuilt: [
      "Dynamic Gravity Spawner: Staggered spawn rates accelerating with player survival duration.",
      "Basket Catch Physics: Responsive horizontal basket movement tracking mouse or touch positions.",
      "Hazard Bomb Differentiation: Distinguishing beneficial items from explosive score-draining hazards.",
      "High Score Persistence: Local PlayerPrefs high score tracking and combo multiplier feedback."
    ],
    technicalBreakdown: {
      title: "Catch Detection & Multiplier Tracker (C#)",
      explanation: "Evaluates caught item types and scales combo multipliers with visual popups.",
      code: `// Fruit Collector - Catch Receptor
public class BasketController : MonoBehaviour {
    private void OnTriggerEnter2D(Collider2D col) {
        if (col.CompareTag("Fruit")) {
            GameScoreManager.Instance.AddScore(50);
            Destroy(col.gameObject);
        } else if (col.CompareTag("Bomb")) {
            GameScoreManager.Instance.ResetCombo();
            Destroy(col.gameObject);
        }
    }
}`
    },
    challengeSolution: {
      problem: "Touch drag latency on mobile devices caused the basket to lag behind fast player finger movements.",
      solution: "Switched from Lerp positioning to direct ScreenToWorldPoint projection with clamping.",
      result: "Instantaneous 1-to-1 tactile response across all screen sizes."
    }
  },
  {
    id: "ball-dodge",
    title: "Ball Dodge Reflex",
    isFeatured: false,
    genre: "Survival Reflex / Arcade Action",
    badge: "REFLEX SURVIVAL // ARCADE",
    engine: "Unity 3D / C#",
    role: "Gameplay Programmer",
    team: "Solo Project",
    duration: "Arcade Prototype",
    platform: "PC / Mobile",
    desc: "A minimalist, hyper-responsive survival game where players navigate a bounded arena dodging geometric projectile barrages that accelerate over time.",
    tags: ["Unity 3D", "C#", "Survival", "Reflex Game", "Kinematic Physics", "Score Scaling", "GitHub Open Source"],
    githubUrl: "https://github.com/HimanshuMeshrm/Ball-Dodge",
    demoUrl: "https://github.com/HimanshuMeshrm/Ball-Dodge",
    itchUrl: "https://himanshumeshrm.itch.io/",
    canvasEffect: "vulkan",
    stats: {
      fps: "120+ FPS",
      codeLines: "Dynamic Projectile Emitters",
      entities: "Arena Bounds & Velocity Recalculation"
    },
    whatIBuilt: [
      "Omnidirectional Arena Emitters: Boundary cannons launching bouncing projectile hazards.",
      "Kinematic Dodge Mechanics: Responsive 360-degree player movement with instantaneous deceleration.",
      "Score Time Matrix: Survival timer converting active endurance seconds into high score rankings.",
      "Visual Shockwaves: Particle ripples triggered on near-miss obstacle dodges."
    ],
    technicalBreakdown: {
      title: "Reflex Velocity & Near-Miss Evaluator (C#)",
      explanation: "Monitors proximity between player and high-speed hazards to reward bonus near-miss adrenaline points.",
      code: `// Ball Dodge - Near Miss Detector
public class DodgeDetector : MonoBehaviour {
    [SerializeField] private float nearMissDistance = 0.5f;

    private void OnTriggerExit(Collider other) {
        if (other.CompareTag("Hazard")) {
            ScoreManager.Instance.AddNearMissBonus();
            VFXManager.Instance.TriggerShockwave(transform.position);
        }
    }
}`
    },
    challengeSolution: {
      problem: "Bouncing projectiles clustering in corners reduced playable arena space.",
      solution: "Applied gentle repulsive force fields along corner vertices to deflect balls back into the arena center.",
      result: "Dynamic, unpredictable hazard dispersion that keeps players on their toes."
    }
  },
  {
    id: "player-runner",
    title: "Player Runner",
    isFeatured: false,
    genre: "Obstacle Traversal / Parkour Runner",
    badge: "RUNNER // OBSTACLES",
    engine: "Unity 3D / C#",
    role: "Gameplay Programmer",
    team: "Solo Project",
    duration: "Mobile Prototype",
    platform: "Android / PC",
    desc: "A dynamic 3D obstacle runner featuring low-profile sliding, hurdle jumping, speed pads, and responsive touch/keyboard input handling.",
    tags: ["Unity 3D", "C#", "Obstacle Runner", "Touch Input", "Slide & Jump", "GitHub Open Source"],
    githubUrl: "https://github.com/HimanshuMeshrm/Player-Runner",
    demoUrl: "https://github.com/HimanshuMeshrm/Player-Runner",
    itchUrl: "https://himanshumeshrm.itch.io/",
    canvasEffect: "drift",
    stats: {
      fps: "60 FPS on Mobile",
      codeLines: "Locomotion Kinematics",
      entities: "Speed Boosts & Sliding Gates"
    },
    whatIBuilt: [
      "Dynamic Collider Resizing: Character collider height shrinks smoothly during slide actions to clear low barriers.",
      "Speed Pad Multipliers: Environmental boost pads providing temporary velocity surges.",
      "Jump Physics Tuning: Snappy gravity multipliers on descent for precise hurdle navigation.",
      "Multi-Platform Input Handling: Unifies mobile swipe gestures with PC WASD/Arrow controls."
    ],
    technicalBreakdown: {
      title: "Slide Collider Resizing & Input Mapping (C#)",
      explanation: "Dynamically modulates character controller height and center point during slide states.",
      code: `// Player Runner - Slide State Handler
public class RunnerController : MonoBehaviour {
    [SerializeField] private CharacterController controller;
    private float originalHeight = 2.0f;
    private float slideHeight = 0.8f;

    public void StartSlide() {
        controller.height = slideHeight;
        controller.center = new Vector3(0, slideHeight / 2f, 0);
    }

    public void EndSlide() {
        controller.height = originalHeight;
        controller.center = new Vector3(0, originalHeight / 2f, 0);
    }
}`
    },
    challengeSolution: {
      problem: "Re-expanding the collider after sliding underneath low barriers could trap the player inside geometry.",
      solution: "Added an upward raycast safety check before exiting the slide state.",
      result: "Seamless sliding navigation with zero ceiling collision jams."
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

    // More Projects Modal
    this.moreProjectsModal = document.getElementById('more-projects-modal');
    this.moreProjectsGrid = document.getElementById('more-projects-grid');
    this.closeMoreProjectsBtn = document.getElementById('btn-close-more-projects');
    this.moreSearchInput = document.getElementById('more-projects-search');

    this.currentFilter = 'featured';
    this.init();
  }

  init() {
    this.renderCards();
    this.bindFilters();
    this.bindModalEvents();
    this.bindMoreProjectsModal();
  }

  bindFilters() {
    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = btn.dataset.filter;
        this.renderCards();
        if (window.soundFX) window.soundFX.playClick();
      });
    });
  }

  renderCards() {
    if (!this.grid) return;
    this.grid.innerHTML = '';

    let filtered = [];

    if (this.currentFilter === 'featured' || this.currentFilter === 'all') {
      // By default, only show the 6 Featured projects on screen
      filtered = PROJECTS_DATA.filter(p => p.isFeatured);
    } else if (this.currentFilter === 'unity') {
      filtered = PROJECTS_DATA.filter(p => p.isFeatured && p.engine.toLowerCase().includes('unity'));
    } else if (this.currentFilter === 'unreal') {
      filtered = PROJECTS_DATA.filter(p => p.isFeatured && p.engine.toLowerCase().includes('unreal'));
    } else if (this.currentFilter === 'mobile') {
      filtered = PROJECTS_DATA.filter(p => p.isFeatured && (p.platform.toLowerCase().includes('android') || p.platform.toLowerCase().includes('mobile')));
    } else if (this.currentFilter === 'pc') {
      filtered = PROJECTS_DATA.filter(p => p.isFeatured && p.platform.toLowerCase().includes('pc'));
    } else if (this.currentFilter === 'jam') {
      filtered = PROJECTS_DATA.filter(p => p.isFeatured && p.tags.some(t => t.toLowerCase().includes('jam') || t.toLowerCase().includes('hackathon')));
    } else if (this.currentFilter === 'more') {
      // "More Projects" option clicked: display the 10 additional GitHub repositories!
      filtered = PROJECTS_DATA.filter(p => !p.isFeatured);
    }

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

    this.initCardCanvases(this.grid);
  }

  bindMoreProjectsModal() {
    const openBtns = document.querySelectorAll('.btn-trigger-more-projects, #btn-open-more-projects-modal, #nav-btn-more-projects, #btn-open-more-projects-github');
    
    openBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openMoreProjectsModal();
      });
    });

    if (this.closeMoreProjectsBtn && this.moreProjectsModal) {
      this.closeMoreProjectsBtn.addEventListener('click', () => {
        this.closeMoreProjectsModal();
      });

      this.moreProjectsModal.addEventListener('click', (e) => {
        if (e.target === this.moreProjectsModal) this.closeMoreProjectsModal();
      });
    }

    if (this.moreSearchInput) {
      this.moreSearchInput.addEventListener('input', (e) => {
        this.renderMoreProjectsGrid(e.target.value.toLowerCase());
      });
    }
  }

  openMoreProjectsModal() {
    if (!this.moreProjectsModal) return;
    this.renderMoreProjectsGrid('');
    this.moreProjectsModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window.soundFX) window.soundFX.playPowerUp();
  }

  closeMoreProjectsModal() {
    if (!this.moreProjectsModal) return;
    this.moreProjectsModal.classList.remove('open');
    document.body.style.overflow = '';
    if (window.soundFX) window.soundFX.playClick();
  }

  renderMoreProjectsGrid(searchTerm = '') {
    if (!this.moreProjectsGrid) return;
    this.moreProjectsGrid.innerHTML = '';

    const moreRepos = PROJECTS_DATA.filter(p => !p.isFeatured && (
      !searchTerm ||
      p.title.toLowerCase().includes(searchTerm) ||
      p.desc.toLowerCase().includes(searchTerm) ||
      p.tags.some(t => t.toLowerCase().includes(searchTerm))
    ));

    moreRepos.forEach(p => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.style.background = 'rgba(15, 23, 42, 0.95)';
      card.style.borderColor = 'rgba(0, 210, 255, 0.25)';

      card.innerHTML = `
        <div class="project-media-wrapper" style="height: 180px;">
          <canvas class="project-canvas-preview" data-effect="${p.canvasEffect}"></canvas>
          <span class="project-badge-tag">${p.badge}</span>
        </div>
        <div class="project-body">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.35rem;">
            <h3 class="project-title" style="font-size: 1.1rem;">${p.title}</h3>
            <span style="font-family: var(--font-mono); font-size: 0.72rem; color: #00d2ff; background: rgba(0, 210, 255, 0.1); padding: 0.15rem 0.45rem; border-radius: 3px;">${p.platform}</span>
          </div>
          <span class="project-genre" style="color: var(--accent-primary);">${p.genre}</span>
          <p class="project-desc" style="font-size: 0.85rem;">${p.desc}</p>
          
          <div class="project-tech-tags" style="margin-bottom: 1rem;">
            ${p.tags.map(t => `<span class="tech-pill" style="font-size: 0.7rem;">${t}</span>`).join('')}
          </div>

          <div class="project-card-footer" style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
            <button class="cyber-btn btn-view-more-case" data-id="${p.id}" style="padding: 0.45rem 0.9rem; font-size: 0.75rem; flex: 1;">
              CASE STUDY 📖
            </button>
            <a href="${p.githubUrl}" target="_blank" class="cyber-btn btn-secondary" style="padding: 0.45rem 0.8rem; font-size: 0.75rem; text-decoration: none;">
              GITHUB 💻
            </a>
          </div>
        </div>
      `;

      this.moreProjectsGrid.appendChild(card);
    });

    const caseBtns = this.moreProjectsGrid.querySelectorAll('.btn-view-more-case');
    caseBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const proj = PROJECTS_DATA.find(p => p.id === id);
        if (proj) this.openModal(proj);
      });
    });

    this.initCardCanvases(this.moreProjectsGrid);
  }

  initCardCanvases(container = this.grid) {
    if (!container) return;
    const canvases = container.querySelectorAll('.project-canvas-preview');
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

        if (effect === 'drift') {
          ctx.strokeStyle = '#00d2ff';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, 35 + Math.sin(angle) * 8, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = '#ff7700';
          const orbitX = cx + Math.cos(angle * 2) * 50;
          const orbitY = cy + Math.sin(angle * 2) * 25;
          ctx.beginPath();
          ctx.arc(orbitX, orbitY, 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#fff';
          ctx.font = '10px "JetBrains Mono"';
          ctx.fillText('KINEMATICS // 60 FPS', 15, cvs.height - 15);
        } else if (effect === 'vulkan') {
          ctx.strokeStyle = '#ff7700';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const rad = angle + (i * Math.PI) / 3;
            const px = cx + Math.cos(rad) * 35;
            const py = cy + Math.sin(rad) * 35;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();

          ctx.fillStyle = '#00d2ff';
          ctx.font = '10px "JetBrains Mono"';
          ctx.fillText('ACTIVE SYSTEM ENGINE', 15, cvs.height - 15);
        } else {
          ctx.strokeStyle = '#39ff14';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(cx - 35, cy - 30, 70, 60);

          ctx.fillStyle = '#39ff14';
          ctx.font = '10px "JetBrains Mono"';
          ctx.fillText('FSM / AI DISPATCHER', 15, cvs.height - 15);
        }
      };

      renderPreview();
    });
  }

  openModal(proj) {
    if (!this.modal) return;
    this.modalTitle.textContent = proj.title;
    this.modalGenre.textContent = `${proj.genre} · ${proj.engine} · ${proj.platform}`;

    let actionButtonsHTML = '';
    if (proj.gddPdfUrl) {
      actionButtonsHTML += `
        <a href="${proj.gddPdfUrl}" download class="cyber-btn" style="background: rgba(0, 210, 255, 0.2); border-color: #00d2ff; color: #00d2ff; text-decoration: none;">
          DOWNLOAD GDD (.PDF) 📄
        </a>
      `;
    }
    if (proj.githubUrl) {
      actionButtonsHTML += `
        <a href="${proj.githubUrl}" target="_blank" class="cyber-btn btn-secondary" style="text-decoration: none;">
          GITHUB REPO 💻
        </a>
      `;
    }
    if (proj.itchUrl) {
      actionButtonsHTML += `
        <a href="${proj.itchUrl}" target="_blank" class="cyber-btn btn-secondary" style="text-decoration: none;">
          PLAY ON ITCH.IO 🕹️
        </a>
      `;
    }

    this.modalBody.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.7; margin-bottom: 1.25rem;">
          ${proj.desc}
        </p>

        <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border-color); border-radius: 6px; padding: 1rem; margin-bottom: 1.5rem;">
          <div style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--accent-primary); margin-bottom: 0.5rem; text-transform: uppercase;">
            PROJECT TELEMETRY & SPECS
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.75rem; font-size: 0.85rem;">
            <div><strong>Role:</strong> ${proj.role}</div>
            <div><strong>Team:</strong> ${proj.team}</div>
            <div><strong>Target:</strong> ${proj.platform}</div>
            <div><strong>Performance:</strong> ${proj.stats.fps}</div>
          </div>
        </div>

        <h4 style="font-family: var(--font-display); font-size: 1.1rem; color: var(--accent-primary); margin-bottom: 0.75rem;">
          🚀 What I Built & Programmed
        </h4>
        <ul style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.7; margin-bottom: 1.5rem; padding-left: 1.25rem;">
          ${proj.whatIBuilt.map(item => `<li style="margin-bottom: 0.4rem;">${item}</li>`).join('')}
        </ul>

        <h4 style="font-family: var(--font-display); font-size: 1.1rem; color: var(--accent-secondary); margin-bottom: 0.75rem;">
          ⚡ Technical Architecture: ${proj.technicalBreakdown.title}
        </h4>
        <p style="color: var(--text-secondary); font-size: 0.88rem; margin-bottom: 0.75rem;">
          ${proj.technicalBreakdown.explanation}
        </p>
        <pre class="code-block" style="margin-bottom: 1.5rem;"><code>${this.escapeHTML(proj.technicalBreakdown.code)}</code></pre>

        <h4 style="font-family: var(--font-display); font-size: 1.1rem; color: #ffaa00; margin-bottom: 0.75rem;">
          🛠️ Problem Solving & Engineering Challenge
        </h4>
        <div style="background: rgba(255, 170, 0, 0.05); border-left: 3px solid #ffaa00; padding: 1rem; border-radius: 0 6px 6px 0; margin-bottom: 1.5rem;">
          <p style="color: var(--text-secondary); font-size: 0.88rem; margin-bottom: 0.5rem;">
            <strong style="color: #ffaa00;">Challenge:</strong> ${proj.challengeSolution.problem}
          </p>
          <p style="color: var(--text-secondary); font-size: 0.88rem; margin-bottom: 0.5rem;">
            <strong style="color: var(--accent-primary);">Solution:</strong> ${proj.challengeSolution.solution}
          </p>
          <p style="color: var(--text-secondary); font-size: 0.88rem; margin: 0;">
            <strong style="color: #39ff14;">Result:</strong> ${proj.challengeSolution.result}
          </p>
        </div>

        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; border-top: 1px solid var(--border-color); padding-top: 1.25rem;">
          ${actionButtonsHTML}
        </div>
      </div>
    `;

    this.modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window.soundFX) window.soundFX.playPowerUp();
  }

  bindModalEvents() {
    if (!this.modal) return;
    if (this.modalCloseBtn) {
      this.modalCloseBtn.addEventListener('click', () => this.closeModal());
    }
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this.closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.modal && this.modal.classList.contains('open')) this.closeModal();
        if (this.moreProjectsModal && this.moreProjectsModal.classList.contains('open')) this.closeMoreProjectsModal();
      }
    });
  }

  closeModal() {
    if (!this.modal) return;
    this.modal.classList.remove('open');
    document.body.style.overflow = '';
    if (window.soundFX) window.soundFX.playClick();
  }

  escapeHTML(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.projectsManager = new ProjectsManager();
});
