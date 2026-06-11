/** Shared feature catalog types for WEBMAKE frontend and API consumers. */

export type FeatureCategory =
  | 'core'
  | 'communication'
  | 'payment'
  | 'ecommerce'
  | 'crm'
  | 'content'
  | 'booking'
  | 'education'
  | 'community'
  | 'analytics'
  | 'admin'
  | 'premium-services';

export interface PlatformModuleSpec {
  id: string;
  moduleKey: string;
  name: string;
  description: string;
  longDescription?: string | null;
  icon?: string | null;
  thumbnail?: string | null;
  version: string;
  category: FeatureCategory;
  subcategory?: string | null;
  tags: string[];
  price: number;
  monthlyPrice?: number | null;
  hasFrontend: boolean;
  hasBackend: boolean;
  hasDatabase: boolean;
  dependencies: string[];
  conflictsWith: string[];
  sourcePath?: string | null;
  screenshots: string[];
  demoUrl?: string | null;
  businessLogic: {
    summary: string;
    rules: string[];
    workflows?: string[];
    permissions?: string[];
  };
  frontendComponents: Array<{ name: string; path: string; description: string }>;
  backendServices: Array<{ name: string; path: string; description: string }>;
  databaseSchema: Array<{ name: string; description: string; fields?: string[] }>;
  apis: Array<{ method: string; path: string; description: string; auth?: boolean }>;
  implementation: {
    techStack: string[];
    envVars?: string[];
    thirdPartyIntegrations?: string[];
    notes: string[];
  };
  isPremiumService: boolean;
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
}

export interface ModuleDependencyResolution {
  resolvedKeys: string[];
  autoAddedKeys: string[];
  resolvedModules: PlatformModuleSpec[];
  conflicts?: string[];
  totalPrice: number;
  totalMonthlyPrice: number;
}

export interface ProjectAssemblyPreview {
  selectedModules: PlatformModuleSpec[];
  autoAddedModules: PlatformModuleSpec[];
  dependencies: ModuleDependencyResolution;
  estimatedPrice: {
    modules: number;
    monthly: number;
    template: number;
    assemblyFee: number;
    total: number;
  };
  enabledRoutes: string[];
  enabledAdminSections: string[];
}
