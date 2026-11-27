export const SPECTRUMS = {
  crimson: {
    hex: 0xff2a55,
    hex2: 0x38bdf8,
    css: '#ff2a55',
    css2: '#ff8a3d',
    glow: 'rgba(255, 42, 85, 0.48)',
    ambient: 'rgba(255, 42, 85, 0.15)',
    label: 'CRIMSON_SOLAR'
  },
  cyan: {
    hex: 0x38bdf8,
    hex2: 0xa855f7,
    css: '#38bdf8',
    css2: '#818cf8',
    glow: 'rgba(56, 189, 248, 0.48)',
    ambient: 'rgba(56, 189, 248, 0.15)',
    label: 'QUANTUM_CYAN'
  },
  violet: {
    hex: 0xa855f7,
    hex2: 0xec4899,
    css: '#a855f7',
    css2: '#f472b6',
    glow: 'rgba(168, 85, 247, 0.48)',
    ambient: 'rgba(168, 85, 247, 0.15)',
    label: 'NEBULA_VIOLET'
  },
  emerald: {
    hex: 0x10b981,
    hex2: 0x38bdf8,
    css: '#10b981',
    css2: '#34d399',
    glow: 'rgba(16, 185, 129, 0.48)',
    ambient: 'rgba(16, 185, 129, 0.15)',
    label: 'MATRIX_EMERALD'
  }
};

export const MORPH_SHAPES = [
  { id: 'vortex', label: 'VORTEX' },
  { id: 'sphere', label: 'DYSON_SPHERE' },
  { id: 'hypercube', label: 'HYPERCUBE' },
  { id: 'torus', label: 'TORUS_REACTOR' },
  { id: 'galaxy', label: 'SPIRAL_GALAXY' },
  { id: 'wave', label: 'QUANTUM_WAVE' }
];

export const BENCHMARKS = {
  spring: {
    file: 'SpringSecurityJwtFilter.java',
    badge: 'JVM 21 // SPRING SECURITY JWT',
    throughput: { pct: 92, label: '14,850 req/s' },
    latency: { pct: 18, label: '8.2 ms' },
    memory: { pct: 95, label: '96.4%' },
    pipeline: ['CLIENT_SPA', 'JWT_FILTER', 'PGSQL_POOL', '200_OK'],
    code: `@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
  @Override
  protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain) {
    String token = resolveBearerToken(req);
    if (token != null && jwtProvider.validateToken(token)) {
      Authentication auth = jwtProvider.getAuthentication(token);
      SecurityContextHolder.getContext().setAuthentication(auth);
    }
    chain.doFilter(req, res);
  }
}`,
    logs: [
      '[00:01] Compiling SpringSecurityJwtFilter on Java 21 HotSpot...',
      '[00:04] Stateless HS256 signature verification benchmarked across 10,000 threads.',
      '[PASS] Zero lock contention detected. P99 latency stabilized at 8.2ms.'
    ]
  },
  playwright: {
    file: 'IrctcTrainSearchSteps.java',
    badge: 'JAVA 21 // PLAYWRIGHT + CUCUMBER BDD',
    throughput: { pct: 78, label: '48 tests/min' },
    latency: { pct: 32, label: '340 ms/step' },
    memory: { pct: 90, label: '91.8%' },
    pipeline: ['GHERKIN_SPEC', 'PICOCONTAINER', 'PLAYWRIGHT', 'EXTENT_HTML'],
    code: `@When("user searches trains from {string} to {string} on IRCTC")
public void searchTrains(String source, String destination) {
  trainSearchPage.enterOriginStation(source);
  trainSearchPage.enterDestinationStation(destination);
  trainSearchPage.selectQuota("TATKAL");
  trainSearchPage.clickSearchTrains();
  Assert.assertTrue(trainSearchPage.isTrainListVisible());
}`,
    logs: [
      '[00:01] Booting PicoContainer DI & Chromium headless worker...',
      '[00:03] Executed Feature: IRCTC Tatkal Train Search & Quota Validation.',
      '[PASS] All 12 Gherkin scenarios passed. ExtentReports HTML telemetry saved.'
    ]
  },
  aco: {
    file: 'AntColonyTrafficSolver.py',
    badge: 'PYTHON 3.11 // ANT COLONY SWARM SOLVER',
    throughput: { pct: 86, label: '60 ticks/sec' },
    latency: { pct: 24, label: '14.6 ms' },
    memory: { pct: 92, label: '93.5%' },
    pipeline: ['SUMO_SENSORS', 'PHEROMONE_MAP', 'ACO_SOLVER', 'SIGNAL_SYNC'],
    code: `def optimize_signal_phase(lanes, pheromone_matrix, alpha=1.2, beta=2.5):
    probabilities = []
    for lane in lanes:
        tau = pheromone_matrix[lane.id] ** alpha
        eta = (1.0 / max(lane.queue_length, 1)) ** beta
        probabilities.append(tau * eta)
    return select_optimal_green_phase(lanes, probabilities)`,
    logs: [
      '[00:01] Connecting TraCI interface to Eclipse SUMO urban grid...',
      '[00:05] Updating edge pheromone trails across 16 congested intersections.',
      '[PASS] Average vehicle waiting delay reduced by 34.8% vs fixed-timer signals.'
    ]
  }
};

export const DEPLOYMENTS = [
  {
    id: 'thoughtbook',
    code: 'DEP_01 // ENTERPRISE_SAAS',
    status: 'ONLINE',
    statusType: 'green',
    title: 'ThoughtBook Full-Stack Platform',
    description:
      'Enterprise knowledge & thought management engine powered by Spring Boot, Spring Security, stateless JWT authentication, PostgreSQL + MongoDB hybrid persistence, and React + Tailwind CSS.',
    tags: ['Java', 'Spring Boot', 'JWT', 'PostgreSQL', 'MongoDB', 'React.js'],
    liveUrl: 'https://thoughtbook-azure.vercel.app/',
    architecture: [
      { label: 'BACKEND CORE', value: 'Java, Spring Boot, Spring Security, Stateless JWT & Basic Auth' },
      { label: 'DATA PERSISTENCE', value: 'Hybrid PostgreSQL (ACID Relational) + MongoDB (Document Store)' },
      { label: 'FRONTEND CLIENT', value: 'React.js + Tailwind CSS with Interactive Chemical-Flask Reactions' }
    ]
  },
  {
    id: 'irctc',
    code: 'DEP_02 // QA_AUTOMATION',
    status: 'VERIFIED',
    statusType: 'green',
    title: 'IRCTC Playwright Cucumber BDD Suite',
    description:
      'Deterministic browser automation framework built in Java 21 using Microsoft Playwright, Cucumber BDD feature pipelines, PicoContainer DI, TestNG, and ExtentReports.',
    tags: ['Java 21', 'Playwright', 'Cucumber BDD', 'PicoContainer', 'TestNG'],
    architecture: [
      { label: 'BROWSER ENGINE', value: 'Java 21 + Microsoft Playwright' },
      { label: 'BDD & DI', value: 'Cucumber BDD + PicoContainer Dependency Injection + TestNG' },
      { label: 'REPORTING', value: 'Automated ExtentReports HTML Execution Telemetry' }
    ]
  },
  {
    id: 'finance',
    code: 'DEP_03 // FINTECH_CLOUD',
    status: 'DEPLOYED',
    statusType: 'green',
    title: 'Personal Finance Tracker',
    description:
      'Containerized full-stack financial analytics platform with Recharts interactive charts, CSV export workflows, Docker multi-stage builds, and Render + Vercel deployment.',
    tags: ['Spring Boot', 'React.js', 'Recharts', 'Docker', 'Render & Vercel'],
    architecture: [
      { label: 'API & FRONTEND', value: 'Spring Boot REST API + React.js + Recharts Analytics' },
      { label: 'DEPLOYMENT', value: 'Dockerized Multi-Stage Build hosted on Render & Vercel' }
    ]
  },
  {
    id: 'traffic',
    code: 'DEP_04 // SWARM_OPTIMIZATION',
    status: 'SIMULATED',
    statusType: 'amber',
    title: 'Smart Traffic Light Optimization',
    description:
      'Bio-inspired adaptive traffic signal controller applying Ant Colony Optimization (ACO) algorithms in Python inside Eclipse SUMO urban traffic simulations.',
    tags: ['Python', 'Ant Colony Optimization', 'Eclipse SUMO', 'Graph Theory'],
    architecture: [
      { label: 'SWARM ENGINE', value: 'Ant Colony Optimization (ACO) Pheromone Routing in Python' },
      { label: 'SIMULATOR', value: 'Eclipse SUMO Urban Mobility Traffic Simulation Suite' }
    ]
  }
];

export const SKILLS_MATRIX = [
  {
    category: 'backend',
    title: 'Java 21 & Spring Boot',
    accent: 'accent',
    details: 'RESTful microservices, Spring Security, JWT authentication, Spring Data JPA, Hibernate, GlobalExceptionHandler.'
  },
  {
    category: 'qa',
    title: 'Playwright & Selenium',
    accent: 'accent',
    details: 'Cucumber BDD, PicoContainer DI, TestNG, XPath/CSS locator strategies, ExtentReports telemetry.'
  },
  {
    category: 'data',
    title: 'PostgreSQL & MongoDB',
    accent: 'cyan',
    details: 'ACID relational schemas, pagination/sorting query tuning, and hybrid document persistence.'
  },
  {
    category: 'backend',
    title: 'React.js & Python FastAPI',
    accent: 'cyan',
    details: 'Component-driven SPAs, Tailwind CSS, Recharts data visualization, and FastAPI services.'
  },
  {
    category: 'data',
    title: 'Docker, Git & Linux',
    accent: 'amber',
    details: 'Containerized multi-stage builds, Unix/Linux shell scripting, Maven pipelines, GitHub workflows.'
  },
  {
    category: 'dsa',
    title: 'C++ & Data Structures',
    accent: 'amber',
    details: '500+ algorithmic problems solved across LeetCode & GeeksforGeeks (Graphs, DP, Trees, STL).'
  }
];
