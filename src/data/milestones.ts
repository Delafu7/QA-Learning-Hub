export type MilestoneLevel = 'beginner' | 'intermediate' | 'advanced';

export interface MilestoneMeta {
  /** Stable ID used as the localStorage/progress key, e.g. "M01". */
  id: string;
  title: string;
  level: MilestoneLevel;
  minutes: number;
  track: string;
  summary: string;
  /** Path relative to the site root, e.g. "/milestones/m01-login-boundary-values". */
  href: string;
  /** Which Learning Roadmap stage (docs/roadmap/) this milestone belongs to, e.g. "stage-0". */
  roadmapStage: string;
}

/**
 * Single source of truth for milestone metadata, consumed by the
 * milestones index grid and the progress tracker. Keep in sync with the
 * doc files under docs/milestones/.
 */
export const milestones: MilestoneMeta[] = [
  {
    id: 'M01',
    title: 'Design test cases for a login form',
    level: 'beginner',
    minutes: 45,
    track: 'Testing Fundamentals',
    summary: 'Apply boundary value analysis and a decision table to a real login form.',
    href: '/milestones/m01-login-boundary-values',
    roadmapStage: 'stage-0',
  },
  {
    id: 'M02',
    title: 'Turn a messy bug into an excellent report',
    level: 'beginner',
    minutes: 30,
    track: 'QA Process & Craft',
    summary: 'Rewrite a vague, evidence-free bug report so a developer can act on it immediately.',
    href: '/milestones/m02-excellent-bug-report',
    roadmapStage: 'stage-0',
  },
  {
    id: 'M03',
    title: 'Build a test plan for a small feature',
    level: 'beginner',
    minutes: 60,
    track: 'QA Process & Craft',
    summary: 'Write a scoped test plan for a real feature using the reusable template.',
    href: '/milestones/m03-build-a-test-plan',
    roadmapStage: 'stage-0',
  },
  {
    id: 'M04',
    title: 'Your first three Playwright tests',
    level: 'beginner',
    minutes: 45,
    track: 'Playwright · Levels 0–1',
    summary: 'Scaffold a project and write three tests against a public demo app.',
    href: '/milestones/m04-first-playwright-tests',
    roadmapStage: 'stage-2',
  },
  {
    id: 'M05',
    title: 'Refactor CSS selectors to role-based locators',
    level: 'beginner',
    minutes: 40,
    track: 'Playwright · Level 1',
    summary: 'Take a brittle, selector-heavy spec and rebuild it on user-facing locators.',
    href: '/milestones/m05-role-based-locators',
    roadmapStage: 'stage-2',
  },
  {
    id: 'M06',
    title: 'Replace sleeps with proper waits',
    level: 'intermediate',
    minutes: 40,
    track: 'Playwright · Level 1',
    summary: 'Find every waitForTimeout in a suite and replace it with a deterministic wait.',
    href: '/milestones/m06-replace-sleeps-with-waits',
    roadmapStage: 'stage-2',
  },
  {
    id: 'M07',
    title: 'Build a fixture-based auth setup',
    level: 'intermediate',
    minutes: 60,
    track: 'Playwright · Level 2',
    summary: 'Replace UI login in every test with a storageState fixture and global setup.',
    href: '/milestones/m07-fixture-based-auth',
    roadmapStage: 'stage-2',
  },
  {
    id: 'M08',
    title: 'Mock an API response to test an error state',
    level: 'intermediate',
    minutes: 40,
    track: 'Playwright · Level 3',
    summary: 'Use route interception to force a 500 response and assert the UI degrades correctly.',
    href: '/milestones/m08-mock-api-error-state',
    roadmapStage: 'stage-3',
  },
  {
    id: 'M09',
    title: 'Add a hybrid API + UI test',
    level: 'intermediate',
    minutes: 45,
    track: 'Playwright · Level 3 / API Testing',
    summary: 'Seed state through the API, then verify it through the UI, without UI setup steps.',
    href: '/milestones/m09-hybrid-api-ui-test',
    roadmapStage: 'stage-3',
  },
  {
    id: 'M10',
    title: 'Run an accessibility audit and triage the findings',
    level: 'intermediate',
    minutes: 50,
    track: 'Playwright · Level 3',
    summary: 'Run axe-core against a real page and turn violations into a prioritized backlog.',
    href: '/milestones/m10-accessibility-audit',
    roadmapStage: 'stage-3',
  },
  {
    id: 'M11',
    title: 'Set up sharding and reporting in GitHub Actions',
    level: 'advanced',
    minutes: 60,
    track: 'Playwright · Level 4',
    summary: 'Split a suite across shards in CI and merge the HTML reports into one artifact.',
    href: '/milestones/m11-ci-sharding-and-reporting',
    roadmapStage: 'stage-3',
  },
  {
    id: 'M12',
    title: 'Diagnose a flaky test using the Trace Viewer',
    level: 'advanced',
    minutes: 45,
    track: 'Playwright · Level 4',
    summary: 'Use a trace file to find the real root cause of an intermittent failure.',
    href: '/milestones/m12-diagnose-flaky-trace-viewer',
    roadmapStage: 'stage-3',
  },
  {
    id: 'M13',
    title: 'Review a badly written automation PR',
    level: 'advanced',
    minutes: 40,
    track: 'Playwright · Level 4',
    summary: 'Produce a review comment list for a PR full of automation anti-patterns.',
    href: '/milestones/m13-review-automation-pr',
    roadmapStage: 'stage-3',
  },
  {
    id: 'M14',
    title: 'Capstone: tame a flaky test suite',
    level: 'advanced',
    minutes: 90,
    track: 'Playwright · Level 4 (Capstone)',
    summary:
      'Combine triage, quarantine policy, and CI changes to stabilize a flaky suite end to end.',
    href: '/milestones/m14-tame-a-flaky-suite',
    roadmapStage: 'stage-3',
  },
  {
    id: 'M15',
    title: 'Trace a feature from requirement to test case in Jira',
    level: 'intermediate',
    minutes: 45,
    track: 'Tools & Technology Landscape',
    summary:
      'Build a two-way traceability chain from a requirement through test cases to execution results.',
    href: '/milestones/m15-jira-traceability-exercise',
    roadmapStage: 'stage-4',
  },
  {
    id: 'M16',
    title: 'Publish Playwright results to a test management tool',
    level: 'intermediate',
    minutes: 45,
    track: 'Tools & Technology Landscape',
    summary:
      'Wire a CI pipeline to push automated test results into a test management tool via API.',
    href: '/milestones/m16-publish-results-to-test-management',
    roadmapStage: 'stage-4',
  },
  {
    id: 'M17',
    title: 'Design and run a load test with an SLO defined first',
    level: 'intermediate',
    minutes: 60,
    track: 'Tools & Technology Landscape',
    summary:
      'Define a concrete SLO before touching k6, then build a load test that actually verifies it.',
    href: '/milestones/m17-load-test-with-slo',
    roadmapStage: 'stage-4',
  },
  {
    id: 'M18',
    title: 'Test a Playwright flow under degraded network conditions',
    level: 'intermediate',
    minutes: 40,
    track: 'Tools & Technology Landscape',
    summary: 'Simulate slow and intermittent connectivity and verify the app degrades gracefully.',
    href: '/milestones/m18-playwright-degraded-network',
    roadmapStage: 'stage-4',
  },
  {
    id: 'M19',
    title: 'Run an OWASP ZAP baseline scan in CI',
    level: 'intermediate',
    minutes: 45,
    track: 'Tools & Technology Landscape',
    summary: 'Automate a baseline security scan in the pipeline and triage what it finds.',
    href: '/milestones/m19-owasp-zap-baseline-scan',
    roadmapStage: 'stage-4',
  },
  {
    id: 'M20',
    title: 'Capstone: design a test strategy for a real product',
    level: 'advanced',
    minutes: 120,
    track: 'QA Process & Craft (Capstone)',
    summary:
      'Combine everything from this site into a single written test strategy for a product you choose.',
    href: '/milestones/m20-test-strategy-capstone',
    roadmapStage: 'stage-5',
  },
];

type MilestoneTranslation = Pick<MilestoneMeta, 'title' | 'track' | 'summary'>;

/**
 * Card-grid text (title/track/summary) for locales other than English.
 * The milestone pages themselves are translated as MDX files under
 * i18n/<locale>/...; this covers the shared data-driven grid/tracker.
 */
export const milestoneTranslations: Record<string, Record<string, MilestoneTranslation>> = {
  es: {
    M01: {
      title: 'Diseña casos de prueba para un formulario de login',
      track: 'Fundamentos del Testing',
      summary:
        'Aplica análisis de valores límite y una tabla de decisión a un formulario de login real.',
    },
    M02: {
      title: 'Convierte un bug confuso en un reporte excelente',
      track: 'Proceso y Oficio de QA',
      summary:
        'Reescribe un reporte de bug vago y sin evidencia para que un desarrollador pueda actuar de inmediato.',
    },
    M03: {
      title: 'Construye un plan de pruebas para una funcionalidad pequeña',
      track: 'Proceso y Oficio de QA',
      summary:
        'Escribe un plan de pruebas acotado para una funcionalidad real usando la plantilla reutilizable.',
    },
    M04: {
      title: 'Tus primeras tres pruebas de Playwright',
      track: 'Playwright · Niveles 0–1',
      summary:
        'Estructura un proyecto y escribe tres pruebas contra una app de demostración pública.',
    },
    M05: {
      title: 'Refactoriza selectores CSS a localizadores basados en rol',
      track: 'Playwright · Nivel 1',
      summary:
        'Toma una especificación frágil llena de selectores y reconstrúyela con localizadores orientados al usuario.',
    },
    M06: {
      title: 'Reemplaza sleeps con esperas adecuadas',
      track: 'Playwright · Nivel 1',
      summary:
        'Encuentra cada waitForTimeout en una suite y reemplázalo con una espera determinista.',
    },
    M07: {
      title: 'Construye una configuración de autenticación basada en fixtures',
      track: 'Playwright · Nivel 2',
      summary:
        'Reemplaza el login por interfaz en cada prueba con una fixture de storageState y configuración global.',
    },
    M08: {
      title: 'Simula una respuesta de API para probar un estado de error',
      track: 'Playwright · Nivel 3',
      summary:
        'Usa interceptación de rutas para forzar una respuesta 500 y verifica que la interfaz degrade correctamente.',
    },
    M09: {
      title: 'Añade una prueba híbrida de API + UI',
      track: 'Playwright · Nivel 3 / Testing de APIs',
      summary:
        'Siembra el estado a través de la API y luego verifícalo por la interfaz, sin pasos de configuración por UI.',
    },
    M10: {
      title: 'Ejecuta una auditoría de accesibilidad y triaje los hallazgos',
      track: 'Playwright · Nivel 3',
      summary:
        'Ejecuta axe-core contra una página real y convierte las violaciones en un backlog priorizado.',
    },
    M11: {
      title: 'Configura sharding y reportes en GitHub Actions',
      track: 'Playwright · Nivel 4',
      summary: 'Divide una suite en shards en CI y fusiona los reportes HTML en un solo artefacto.',
    },
    M12: {
      title: 'Diagnostica una prueba inestable usando el Trace Viewer',
      track: 'Playwright · Nivel 4',
      summary:
        'Usa un archivo de traza para encontrar la causa raíz real de un fallo intermitente.',
    },
    M13: {
      title: 'Revisa una PR de automatización mal escrita',
      track: 'Playwright · Nivel 4',
      summary:
        'Produce una lista de comentarios de revisión para una PR llena de anti-patrones de automatización.',
    },
    M14: {
      title: 'Capstone: doma una suite de pruebas inestable',
      track: 'Playwright · Nivel 4 (Capstone)',
      summary:
        'Combina triaje, política de cuarentena y cambios de CI para estabilizar de principio a fin una suite inestable.',
    },
    M15: {
      title: 'Traza una funcionalidad desde el requisito hasta el caso de prueba en Jira',
      track: 'Herramientas y Panorama Tecnológico',
      summary:
        'Construye una cadena de trazabilidad de doble vía desde un requisito, pasando por casos de prueba, hasta los resultados de ejecución.',
    },
    M16: {
      title: 'Publica resultados de Playwright en una herramienta de gestión de pruebas',
      track: 'Herramientas y Panorama Tecnológico',
      summary:
        'Conecta un pipeline de CI para enviar resultados de pruebas automatizadas a una herramienta de gestión de pruebas vía API.',
    },
    M17: {
      title: 'Diseña y ejecuta una prueba de carga con un SLO definido primero',
      track: 'Herramientas y Panorama Tecnológico',
      summary:
        'Define un SLO concreto antes de tocar k6, luego construye una prueba de carga que realmente lo verifique.',
    },
    M18: {
      title: 'Prueba un flujo de Playwright bajo condiciones de red degradadas',
      track: 'Herramientas y Panorama Tecnológico',
      summary:
        'Simula conectividad lenta e intermitente y verifica que la aplicación se degrade con elegancia.',
    },
    M19: {
      title: 'Ejecuta un escaneo de referencia de OWASP ZAP en CI',
      track: 'Herramientas y Panorama Tecnológico',
      summary:
        'Automatiza un escaneo de seguridad de referencia en el pipeline y triaje lo que encuentre.',
    },
    M20: {
      title: 'Capstone: diseña una estrategia de pruebas para un producto real',
      track: 'Proceso y Oficio de QA (Capstone)',
      summary:
        'Combina todo lo de este sitio en una única estrategia de pruebas escrita para un producto que elijas.',
    },
  },
  fr: {
    M01: {
      title: 'Concevez des cas de test pour un formulaire de connexion',
      track: 'Fondamentaux du test logiciel',
      summary:
        "Appliquez l'analyse des valeurs limites et une table de décision à un vrai formulaire de connexion.",
    },
    M02: {
      title: 'Transformez un bug confus en un excellent rapport',
      track: 'Processus et pratique QA',
      summary:
        "Réécrivez un rapport de bug vague et sans preuve pour qu'un développeur puisse agir immédiatement.",
    },
    M03: {
      title: 'Construisez un plan de test pour une petite fonctionnalité',
      track: 'Processus et pratique QA',
      summary:
        'Rédigez un plan de test ciblé pour une fonctionnalité réelle à l’aide du modèle réutilisable.',
    },
    M04: {
      title: 'Vos trois premiers tests Playwright',
      track: 'Playwright · Niveaux 0–1',
      summary:
        'Structurez un projet et écrivez trois tests contre une application de démonstration publique.',
    },
    M05: {
      title: 'Passez des sélecteurs CSS aux localisateurs basés sur le rôle',
      track: 'Playwright · Niveau 1',
      summary:
        'Prenez une spécification fragile pleine de sélecteurs et reconstruisez-la avec des localisateurs orientés utilisateur.',
    },
    M06: {
      title: 'Remplacez les sleeps par de vraies attentes',
      track: 'Playwright · Niveau 1',
      summary:
        'Trouvez chaque waitForTimeout dans une suite et remplacez-le par une attente déterministe.',
    },
    M07: {
      title: "Construisez une configuration d'authentification basée sur les fixtures",
      track: 'Playwright · Niveau 2',
      summary:
        "Remplacez la connexion via l'interface dans chaque test par une fixture storageState et une configuration globale.",
    },
    M08: {
      title: 'Simulez une réponse API pour tester un état d’erreur',
      track: 'Playwright · Niveau 3',
      summary:
        "Utilisez l'interception de routes pour forcer une réponse 500 et vérifiez que l'interface se dégrade correctement.",
    },
    M09: {
      title: 'Ajoutez un test hybride API + UI',
      track: 'Playwright · Niveau 3 / Test d’API',
      summary:
        "Amorcez l'état via l'API, puis vérifiez-le via l'interface, sans étapes de configuration côté UI.",
    },
    M10: {
      title: 'Réalisez un audit d’accessibilité et triez les résultats',
      track: 'Playwright · Niveau 3',
      summary:
        'Exécutez axe-core sur une page réelle et transformez les violations en backlog priorisé.',
    },
    M11: {
      title: 'Configurez le sharding et les rapports dans GitHub Actions',
      track: 'Playwright · Niveau 4',
      summary:
        'Répartissez une suite en shards en CI et fusionnez les rapports HTML en un seul artefact.',
    },
    M12: {
      title: 'Diagnostiquez un test instable avec le Trace Viewer',
      track: 'Playwright · Niveau 4',
      summary:
        "Utilisez un fichier de trace pour trouver la véritable cause racine d'un échec intermittent.",
    },
    M13: {
      title: 'Relisez une PR d’automatisation mal écrite',
      track: 'Playwright · Niveau 4',
      summary:
        "Produisez une liste de commentaires de revue pour une PR pleine d'anti-patterns d'automatisation.",
    },
    M14: {
      title: 'Capstone : dompter une suite de tests instable',
      track: 'Playwright · Niveau 4 (Capstone)',
      summary:
        'Combinez triage, politique de mise en quarantaine et changements CI pour stabiliser de bout en bout une suite instable.',
    },
    M15: {
      title: 'Tracez une fonctionnalité de l’exigence au cas de test dans Jira',
      track: 'Outils et Paysage Technologique',
      summary:
        "Construisez une chaîne de traçabilité à double sens depuis une exigence, à travers des cas de test, jusqu'aux résultats d'exécution.",
    },
    M16: {
      title: 'Publiez des résultats Playwright vers un outil de gestion de tests',
      track: 'Outils et Paysage Technologique',
      summary:
        'Connectez un pipeline CI pour pousser des résultats de tests automatisés vers un outil de gestion de tests via API.',
    },
    M17: {
      title: "Concevez et exécutez un test de charge avec un SLO défini d'abord",
      track: 'Outils et Paysage Technologique',
      summary:
        'Définissez un SLO concret avant de toucher k6, puis construisez un test de charge qui le vérifie réellement.',
    },
    M18: {
      title: 'Testez un flux Playwright sous des conditions de réseau dégradées',
      track: 'Outils et Paysage Technologique',
      summary:
        'Simulez une connectivité lente et intermittente et vérifiez que l’application se dégrade gracieusement.',
    },
    M19: {
      title: 'Exécutez un scan de référence OWASP ZAP en CI',
      track: 'Outils et Paysage Technologique',
      summary:
        'Automatisez un scan de sécurité de référence dans le pipeline et triez ce qu’il trouve.',
    },
    M20: {
      title: 'Capstone : concevez une stratégie de test pour un produit réel',
      track: 'Processus et Pratique QA (Capstone)',
      summary:
        'Combinez tout ce site en une seule stratégie de test écrite pour un produit de votre choix.',
    },
  },
};

export function localizeMilestone(milestone: MilestoneMeta, locale: string): MilestoneMeta {
  const translation = milestoneTranslations[locale]?.[milestone.id];
  return translation ? { ...milestone, ...translation } : milestone;
}
