import type { FeatureModuleDefinition } from './types';

const DEFAULTS: Partial<FeatureModuleDefinition> = {
  version: '1.0.0',
  hasFrontend: true,
  hasBackend: true,
  hasDatabase: true,
  dependencies: [],
  conflictsWith: [],
  tags: [],
  isActive: true,
  isFeatured: false,
  sortOrder: 0,
  screenshots: [],
  businessLogic: { summary: '', rules: [] },
  frontendComponents: [],
  backendServices: [],
  databaseTables: [],
  apis: [],
  implementation: { techStack: ['Next.js 15', 'NestJS', 'Prisma', 'PostgreSQL'], notes: [] },
};

/** Define a feature module with sensible defaults for the catalog. */
export function defineModule(
  module: Pick<FeatureModuleDefinition, 'moduleKey' | 'name' | 'description' | 'category'> &
    Partial<FeatureModuleDefinition>,
): FeatureModuleDefinition {
  return {
    ...DEFAULTS,
    ...module,
    sourcePath: module.sourcePath ?? `modules/${module.moduleKey}`,
    businessLogic: { ...DEFAULTS.businessLogic!, ...module.businessLogic },
    implementation: {
      techStack: module.implementation?.techStack ?? DEFAULTS.implementation!.techStack,
      envVars: module.implementation?.envVars,
      thirdPartyIntegrations: module.implementation?.thirdPartyIntegrations,
      notes: module.implementation?.notes ?? [],
    },
  } as FeatureModuleDefinition;
}

/** Convert catalog definition to Prisma seed payload (JSON fields as strings). */
export function toSeedRecord(module: FeatureModuleDefinition) {
  return {
    moduleKey: module.moduleKey,
    name: module.name,
    description: module.description,
    longDescription: module.longDescription ?? null,
    icon: module.icon ?? null,
    thumbnail: module.thumbnail ?? null,
    version: module.version ?? '1.0.0',
    category: module.category,
    subcategory: module.subcategory ?? null,
    tags: JSON.stringify(module.tags),
    price: module.price,
    monthlyPrice: module.monthlyPrice ?? null,
    hasFrontend: module.hasFrontend,
    hasBackend: module.hasBackend,
    hasDatabase: module.hasDatabase,
    dependencies: JSON.stringify(module.dependencies),
    conflictsWith: JSON.stringify(module.conflictsWith ?? []),
    sourcePath: module.sourcePath,
    screenshots: JSON.stringify(module.screenshots ?? []),
    demoUrl: module.demoUrl ?? null,
    businessLogic: JSON.stringify(module.businessLogic),
    frontendComponents: JSON.stringify(module.frontendComponents),
    backendServices: JSON.stringify(module.backendServices),
    databaseSchema: JSON.stringify(module.databaseTables),
    apis: JSON.stringify(module.apis),
    implementation: JSON.stringify(module.implementation),
    isPremiumService: module.isPremiumService ?? false,
    isActive: module.isActive,
    isFeatured: module.isFeatured ?? false,
    sortOrder: module.sortOrder,
  };
}
