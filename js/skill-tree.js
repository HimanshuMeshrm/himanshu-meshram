/**
 * Interactive Skill Arsenal & Code Inspector
 * Tailored for Himanshu Meshram - Game Programmer & Unity Developer
 */

const SKILL_DATABASE = {
  "unity-csharp": {
    id: "unity-csharp",
    name: "Unity Engine & C# Architecture",
    branch: "Game Development",
    level: "CORE SPECIALIZATION",
    desc: "Comprehensive gameplay programming in Unity 6 / LTS. ScriptableObjects architecture, MonoBehaviour lifecycle optimization, New Input System, and event-driven patterns.",
    codeTitle: "Event-Driven Game State Manager (Unity C#)",
    code: `// Modular Game State Controller using Action Delegates
public class GameManager : MonoBehaviour {
    public static GameManager Instance { get; private set; }

    public static event Action<GameState> OnStateChanged;
    public GameState CurrentState { get; private set; }

    private void Awake() {
        if (Instance != null && Instance != this) {
            Destroy(gameObject);
            return;
        }
        Instance = this;
        DontDestroyOnLoad(gameObject);
    }

    public void UpdateGameState(GameState newState) {
        CurrentState = newState;
        switch (newState) {
            case GameState.Gameplay:
                Time.timeScale = 1f;
                break;
            case GameState.Paused:
                Time.timeScale = 0f;
                break;
            case GameState.GameOver:
                Time.timeScale = 0.2f; // Slow motion on death
                break;
        }
        OnStateChanged?.Invoke(newState);
    }
}`
  },
  "unreal-blueprints": {
    id: "unreal-blueprints",
    name: "Unreal Engine 5 & Visual Scripting",
    branch: "Engine Systems",
    level: "CORE SPECIALIZATION",
    desc: "First-person gameplay logic, Trigger Box collision dispatchers, Shadow AI chase controllers, Level transitions, UMG Widget Blueprints, and Lumen lighting.",
    codeTitle: "Light Safe Zone Overlap & AI Interruption Graph",
    code: `// Unreal Engine 5 Blueprint Execution Structure
void ALightSanctuary::OnTriggerOverlap(AActor* OtherActor) {
    if (OtherActor == PlayerCharacter) {
        // Halt pursuing shadow entity inside spotlight
        ShadowEntityAI->SetAIState(EEnemyState::StunnedInLight);
        ShadowEntityAI->StopMovementImmediate();
        PlayAudioCue(LightHummingSound);
    }
}`
  },
  "ai-navmesh": {
    id: "ai-navmesh",
    name: "AI, NavMesh & State Machines",
    branch: "Gameplay & AI",
    level: "ADVANCED ARCHITECTURE",
    desc: "Decoupled Finite State Machines (FSM), NavMesh pathfinding, asynchronous path throttling, sensory field-of-view visual cones, and tactical enemy behaviors.",
    codeTitle: "Polymorphic Enemy State Base Class (C#)",
    code: `public interface IEnemyState {
    void EnterState();
    void UpdateState();
    void ExitState();
}

public class EnemyChaseState : IEnemyState {
    private readonly EnemyAIController enemy;
    private readonly NavMeshAgent agent;
    private readonly Transform target;

    public EnemyChaseState(EnemyAIController enemy, NavMeshAgent agent, Transform target) {
        this.enemy = enemy;
        this.agent = agent;
        this.target = target;
    }

    public void EnterState() {
        agent.isStopped = false;
        agent.speed = 5.5f;
    }

    public void UpdateState() {
        if (target == null) return;
        agent.SetDestination(target.position);

        if (Vector3.Distance(enemy.transform.position, target.position) <= enemy.AttackRange) {
            enemy.TransitionToState(EnemyStateType.Attack);
        }
    }

    public void ExitState() {
        agent.isStopped = true;
    }
}`
  },
  "object-pooling": {
    id: "object-pooling",
    name: "Object Pooling & Optimization",
    branch: "Performance Engineering",
    level: "PERFORMANCE SPECIALIZATION",
    desc: "Generic, type-safe Object Pool framework in C# to eliminate Instantiate/Destroy garbage collection pauses during projectile & hazard storms.",
    codeTitle: "Generic GenericPool<T> Implementation",
    code: `public class GenericObjectPool<T> where T : Component {
    private readonly T prefab;
    private readonly Queue<T> pool = new();
    private readonly Transform parentTransform;

    public GenericObjectPool(T prefab, int initialSize, Transform parent = null) {
        this.prefab = prefab;
        this.parentTransform = parent;
        for (int i = 0; i < initialSize; i++) {
            T obj = Object.Instantiate(prefab, parentTransform);
            obj.gameObject.SetActive(false);
            pool.Enqueue(obj);
        }
    }

    public T Get(Vector3 position, Quaternion rotation) {
        T obj = pool.Count > 0 ? pool.Dequeue() : Object.Instantiate(prefab, parentTransform);
        obj.transform.SetPositionAndRotation(position, rotation);
        obj.gameObject.SetActive(true);
        return obj;
    }

    public void ReturnToPool(T obj) {
        obj.gameObject.SetActive(false);
        pool.Enqueue(obj);
    }
}`
  },
  "time-mechanics": {
    id: "time-mechanics",
    name: "Time Dilation & Environmental Manipulation",
    branch: "Mechanics Engineering",
    level: "FEATURE SPECIALIZATION",
    desc: "Custom Time.timeScale controllers, ITimeManipulatable interface contracts, kinematic platform stopping, and delta-time energy loops.",
    codeTitle: "ITimeManipulatable Interface Contract (C#)",
    code: `public interface ITimeManipulatable {
    void FreezeTime();
    void ResumeTime();
    bool IsFrozen { get; }
}

public class MovingPlatform : MonoBehaviour, ITimeManipulatable {
    [SerializeField] private Vector3 travelOffset;
    private bool isFrozen = false;

    public bool IsFrozen => isFrozen;
    public void FreezeTime() => isFrozen = true;
    public void ResumeTime() => isFrozen = false;
}`
  },
  "oop-patterns": {
    id: "oop-patterns",
    name: "OOP & Design Patterns",
    branch: "Software Architecture",
    level: "SOFTWARE DESIGN",
    desc: "SOLID design principles, Inheritance, Polymorphism, Encapsulation, Interfaces, Observer Pattern, Command Pattern, Singleton, and Factory Pattern.",
    codeTitle: "Command Pattern for Reversible Player Actions",
    code: `public interface ICommand {
    void Execute();
    void Undo();
}

public class MoveCommand : ICommand {
    private readonly Transform target;
    private readonly Vector3 movement;

    public MoveCommand(Transform target, Vector3 movement) {
        this.target = target;
        this.movement = movement;
    }

    public void Execute() => target.position += movement;
    public void Undo() => target.position -= movement;
}`
  },
  "cpp-foundations": {
    id: "cpp-foundations",
    name: "C++ & Computer Science Foundations",
    branch: "Core CS",
    level: "SYSTEMS PROGRAMMING",
    desc: "Pointers & references, manual memory management, header-source separation, standard template library (STL), and linear algebra 3D math.",
    codeTitle: "Basic 2D Vector Math Struct (C++)",
    code: `struct Vector2D {
    float x, y;
    Vector2D(float x = 0, float y = 0) : x(x), y(y) {}

    Vector2D operator+(const Vector2D& other) const {
        return Vector2D(x + other.x, y + other.y);
    }

    float Magnitude() const {
        return std::sqrt(x * x + y * y);
    }

    Vector2D Normalized() const {
        float mag = Magnitude();
        return mag > 0 ? Vector2D(x / mag, y / mag) : Vector2D(0, 0);
    }
};`
  }
};

class SkillTreeManager {
  constructor() {
    this.modal = document.getElementById('skill-modal');
    this.modalTitle = document.getElementById('skill-modal-title');
    this.modalBranch = document.getElementById('skill-modal-branch');
    this.modalDesc = document.getElementById('skill-modal-desc');
    this.modalCodeTitle = document.getElementById('skill-modal-codetitle');
    this.modalCode = document.getElementById('skill-modal-code');
    this.modalCloseBtn = document.getElementById('skill-modal-close');

    this.init();
  }

  init() {
    this.bindNodes();
    if (this.modalCloseBtn) {
      this.modalCloseBtn.addEventListener('click', () => this.closeModal());
    }
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) this.closeModal();
      });
    }
  }

  bindNodes() {
    const nodes = document.querySelectorAll('.skill-node');
    nodes.forEach(node => {
      node.addEventListener('click', () => {
        const skillId = node.dataset.skill;
        if (skillId && SKILL_DATABASE[skillId]) {
          this.openModal(SKILL_DATABASE[skillId]);
        }
      });
    });
  }

  openModal(skill) {
    if (window.soundFX) window.soundFX.playUpgrade();
    if (window.achievementSystem) window.achievementSystem.addXP(30);

    if (this.modalTitle) this.modalTitle.textContent = skill.name;
    if (this.modalBranch) this.modalBranch.textContent = `DISCIPLINE: ${skill.branch.toUpperCase()} • [${skill.level}]`;
    if (this.modalDesc) this.modalDesc.textContent = skill.desc;
    if (this.modalCodeTitle) this.modalCodeTitle.textContent = `// Code Implementation: ${skill.codeTitle}`;
    if (this.modalCode) this.modalCode.textContent = skill.code;

    if (this.modal) this.modal.classList.add('open');
  }

  closeModal() {
    if (this.modal) this.modal.classList.remove('open');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.skillTree = new SkillTreeManager();
});
