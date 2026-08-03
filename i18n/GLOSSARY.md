# Translation glossary (EN / ES / FR)

Internal reference for translators — not published on the site. Agree a term here before
using it in a page, so the same concept never renders two different ways across pages. Terms
already used in [`docs/reference/glossary.mdx`](../docs/reference/glossary.mdx) (and its
`i18n/es` / `i18n/fr` translations) are the source of truth below; new terms introduced by
the Tools & Technology Landscape and Learning Roadmap tracks follow the same conventions.

## How to use this file

- **Keep in English** (industry norm even in non-English teams): explain natively in
  parentheses on first use per page, then keep using the English term for the rest of that
  page. Example (ES): "una prueba _flaky_ (inestable)... la prueba flaky volvió a fallar."
- **Translate** (native term is the industry norm, or the concept isn't code/API-facing):
  use the ES/FR term directly, no parenthetical needed after the first mention in a page.
- Code — identifiers, strings, API/CLI names — is **never** translated, regardless of this
  table. Only prose, comments, headings, and UI copy are.

## Core testing vocabulary

| EN                                                                 | ES                                                                                    | FR                                                                            | Treatment                          |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------- |
| test case                                                          | caso de prueba                                                                        | cas de test                                                                   | Translate                          |
| test suite                                                         | suite de pruebas                                                                      | suite de tests                                                                | Translate                          |
| test plan                                                          | plan de pruebas                                                                       | plan de test                                                                  | Translate                          |
| test strategy                                                      | estrategia de pruebas                                                                 | stratégie de test                                                             | Translate                          |
| acceptance criteria                                                | criterios de aceptación                                                               | critères d'acceptation                                                        | Translate                          |
| coverage                                                           | cobertura                                                                             | couverture                                                                    | Translate                          |
| defect / bug                                                       | defecto                                                                               | défaut                                                                        | Translate                          |
| severity                                                           | severidad                                                                             | gravité                                                                       | Translate                          |
| priority                                                           | prioridad                                                                             | priorité                                                                      | Translate                          |
| traceability                                                       | trazabilidad                                                                          | traçabilité                                                                   | Translate                          |
| traceability matrix                                                | matriz de trazabilidad                                                                | matrice de traçabilité                                                        | Translate                          |
| requirement                                                        | requisito                                                                             | exigence                                                                      | Translate                          |
| smoke test                                                         | prueba de humo                                                                        | test de fumée                                                                 | Translate                          |
| regression test                                                    | prueba de regresión                                                                   | test de régression                                                            | Translate                          |
| sanity test                                                        | prueba de cordura                                                                     | test de confirmation                                                          | Translate                          |
| shift-left                                                         | shift-left                                                                            | shift-left                                                                    | Keep in English                    |
| exploratory testing                                                | testing exploratorio                                                                  | test exploratoire                                                             | Translate                          |
| risk-based testing                                                 | testing basado en riesgo                                                              | test basé sur le risque                                                       | Translate                          |
| boundary value analysis                                            | análisis de valores límite                                                            | analyse des valeurs limites                                                   | Translate                          |
| equivalence partitioning                                           | particionamiento de equivalencia                                                      | partitionnement en classes d'équivalence                                      | Translate                          |
| decision table                                                     | tabla de decisión                                                                     | table de décision                                                             | Translate                          |
| pairwise testing                                                   | testing por pares                                                                     | test par paires                                                               | Translate                          |
| state transition testing                                           | testing de transición de estados                                                      | test de transition d'états                                                    | Translate                          |
| static testing                                                     | testing estático                                                                      | test statique                                                                 | Translate                          |
| non-functional testing                                             | testing no funcional                                                                  | test non fonctionnel                                                          | Translate                          |
| unit / integration / component / system / E2E / acceptance testing | testing unitario / de integración / de componentes / de sistema / E2E / de aceptación | test unitaire / d'intégration / de composants / système / E2E / d'acceptation | Translate                          |
| test pyramid                                                       | pirámide de pruebas                                                                   | pyramide de test                                                              | Translate                          |
| testing trophy                                                     | trofeo de testing                                                                     | trophée de test                                                               | Translate                          |
| three amigos                                                       | tres amigos                                                                           | trois amigos                                                                  | Translate                          |
| Definition of Ready / Done (DoR/DoD)                               | Definición de Listo / Hecho (DoR/DoD)                                                 | Definition of Ready / Done (DoR/DoD)                                          | Keep abbreviation in English       |
| defect lifecycle                                                   | ciclo de vida del defecto                                                             | cycle de vie du défaut                                                        | Translate                          |
| quarantine (a test)                                                | cuarentena                                                                            | mise en quarantaine                                                           | Translate                          |
| quality gate                                                       | quality gate (puerta de calidad)                                                      | quality gate (porte qualité)                                                  | Keep in English, explain first use |

## Automation & Playwright vocabulary

| EN                      | ES                            | FR                      | Treatment                                                     |
| ----------------------- | ----------------------------- | ----------------------- | ------------------------------------------------------------- |
| flaky                   | flaky (inestable)             | flaky (instable)        | Keep in English                                               |
| fixture                 | fixture                       | fixture                 | Keep in English                                               |
| locator                 | locator (localizador)         | locator (localisateur)  | Keep in English                                               |
| assertion               | assertion (aserción)          | assertion               | Keep in English                                               |
| mock                    | mock                          | mock                    | Keep in English                                               |
| stub                    | stub                          | stub                    | Keep in English                                               |
| fake                    | fake                          | fake                    | Keep in English                                               |
| test double             | test double (doble de prueba) | doublure de test        | Translate (FR already established); keep English gloss for ES |
| sharding                | sharding                      | sharding                | Keep in English                                               |
| pipeline                | pipeline                      | pipeline                | Keep in English                                               |
| commit                  | commit                        | commit                  | Keep in English                                               |
| pull request            | pull request                  | pull request            | Keep in English                                               |
| page object model (POM) | Page Object Model (POM)       | Page Object Model (POM) | Keep in English                                               |
| screenplay pattern      | patrón Screenplay             | patron Screenplay       | Keep name in English                                          |
| trace                   | trace (traza)                 | trace                   | Keep in English                                               |
| storageState            | storageState                  | storageState            | Keep in English (API name)                                    |
| HAR (HTTP Archive)      | HAR                           | HAR                     | Keep in English                                               |
| idempotency             | idempotencia                  | idempotence             | Translate                                                     |
| contract testing        | testing de contrato           | test de contrat         | Translate                                                     |
| schema validation       | validación de esquema         | validation de schéma    | Translate                                                     |

## Performance, reliability & tooling (new for this phase)

| EN                         | ES                                        | FR                                      | Treatment                                    |
| -------------------------- | ----------------------------------------- | --------------------------------------- | -------------------------------------------- |
| load test                  | prueba de carga                           | test de charge                          | Translate                                    |
| stress test                | prueba de estrés                          | test de stress                          | Translate                                    |
| soak test                  | prueba de resistencia (soak)              | test d'endurance (soak)                 | Translate, gloss English name once           |
| spike test                 | prueba de picos (spike)                   | test de pic (spike)                     | Translate, gloss English name once           |
| capacity / breakpoint test | prueba de capacidad                       | test de capacité                        | Translate                                    |
| throughput                 | rendimiento / throughput                  | débit                                   | Translate; ES may gloss "throughput" once    |
| latency                    | latencia                                  | latence                                 | Translate                                    |
| percentile (p50/p95/p99)   | percentil                                 | percentile                              | Translate                                    |
| error rate                 | tasa de error                             | taux d'erreur                           | Translate                                    |
| concurrency                | concurrencia                              | concurrence                             | Translate                                    |
| think time                 | tiempo de espera del usuario (think time) | temps de réflexion (think time)         | Translate, gloss English term once           |
| ramp-up                    | ramp-up                                   | montée en charge (ramp-up)              | Keep in English (ES); translate + gloss (FR) |
| SLI / SLO / error budget   | SLI / SLO / presupuesto de error          | SLI / SLO / budget d'erreur             | Keep acronyms, translate "budget"            |
| service virtualization     | virtualización de servicios               | virtualisation de services              | Translate                                    |
| chaos engineering          | chaos engineering (ingeniería del caos)   | chaos engineering (ingénierie du chaos) | Keep in English, gloss once                  |
| circuit breaker            | circuit breaker (cortacircuitos)          | circuit breaker (disjoncteur)           | Keep in English, gloss once                  |
| device cloud               | device cloud (nube de dispositivos)       | device cloud (cloud d'appareils)        | Keep in English, gloss once                  |
| test data                  | datos de prueba                           | données de test                         | Translate                                    |
| test environment           | entorno de pruebas                        | environnement de test                   | Translate                                    |
| observability              | observabilidad                            | observabilité                           | Translate                                    |

## Roles, process & job-market terms (new for this phase)

| EN                             | ES                                    | FR                                  | Treatment                            |
| ------------------------------ | ------------------------------------- | ----------------------------------- | ------------------------------------ |
| SDET                           | SDET                                  | SDET                                | Keep acronym                         |
| QA lead / manager              | responsable de QA                     | responsable QA                      | Translate                            |
| quality coach                  | quality coach (coach de calidad)      | quality coach (coach qualité)       | Keep in English, gloss once          |
| portfolio (job search)         | portafolio                            | portfolio                           | Translate (ES); keep (FR, same word) |
| certification                  | certificación                         | certification                       | Translate                            |
| onboarding (30/60/90-day plan) | plan de incorporación (30/60/90 días) | plan d'intégration (30/60/90 jours) | Translate                            |

## Notes for translators

- ISTQB-aligned terms already defined in the glossary keep the exact rendering used there —
  don't re-decide a term mid-project; check this table or the glossary first.
- When a term isn't in this table yet, add it here in the same commit as the page that
  introduces it, so the next translator doesn't have to re-derive the decision.
- Register: Spanish uses **tú**, French uses **vous**, both present tense, neutral
  (non-regional) phrasing throughout.
