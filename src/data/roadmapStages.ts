export interface RoadmapStageMeta {
  /** Stable ID matching MilestoneMeta.roadmapStage, e.g. "stage-0". */
  id: string;
  number: string;
  title: string;
  /** Path relative to the site root, e.g. "/roadmap/stage-0-foundations". */
  href: string;
}

/**
 * Single source of truth for the six Learning Roadmap stages, consumed by
 * the milestones index (per-stage progress breakdown) and by the roadmap
 * stage pages themselves (to filter their milestone list). Keep in sync
 * with docs/roadmap/.
 */
export const roadmapStages: RoadmapStageMeta[] = [
  {
    id: 'stage-0',
    number: '0',
    title: 'Foundations',
    href: '/roadmap/stage-0-foundations',
  },
  {
    id: 'stage-1',
    number: '1',
    title: 'Automation Foundations',
    href: '/roadmap/stage-1-automation-foundations',
  },
  {
    id: 'stage-2',
    number: '2',
    title: 'Playwright Core',
    href: '/roadmap/stage-2-playwright-core',
  },
  {
    id: 'stage-3',
    number: '3',
    title: 'Playwright Advanced & API Testing',
    href: '/roadmap/stage-3-advanced-and-api-testing',
  },
  {
    id: 'stage-4',
    number: '4',
    title: 'Tools & Professional Practice',
    href: '/roadmap/stage-4-tools-and-professional-practice',
  },
  {
    id: 'stage-5',
    number: '5',
    title: 'Specialisation',
    href: '/roadmap/stage-5-specialisation',
  },
];

export const roadmapStageTranslations: Record<string, Record<string, string>> = {
  es: {
    'stage-0': 'Fundamentos',
    'stage-1': 'Fundamentos de Automatización',
    'stage-2': 'Núcleo de Playwright',
    'stage-3': 'Playwright Avanzado y Testing de APIs',
    'stage-4': 'Herramientas y Práctica Profesional',
    'stage-5': 'Especialización',
  },
  fr: {
    'stage-0': 'Fondamentaux',
    'stage-1': "Fondamentaux d'Automatisation",
    'stage-2': 'Cœur de Playwright',
    'stage-3': 'Playwright Avancé et Test d’API',
    'stage-4': 'Outils et Pratique Professionnelle',
    'stage-5': 'Spécialisation',
  },
};

export function localizeStageTitle(stageId: string, locale: string): string {
  const stage = roadmapStages.find((s) => s.id === stageId);
  const translated = roadmapStageTranslations[locale]?.[stageId];
  return translated ?? stage?.title ?? stageId;
}
