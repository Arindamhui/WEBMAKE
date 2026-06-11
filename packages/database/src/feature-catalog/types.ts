/**
 * WEBMAKE Feature Catalog — Type definitions for modular platform features.
 * Each feature is an independent module that can be enabled, disabled, customized, and reused.
 */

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

export interface BusinessLogicSpec {
  summary: string;
  rules: string[];
  workflows?: string[];
  permissions?: string[];
}

export interface FrontendComponentSpec {
  name: string;
  path: string;
  description: string;
}

export interface BackendServiceSpec {
  name: string;
  path: string;
  description: string;
}

export interface DatabaseTableSpec {
  name: string;
  description: string;
  fields?: string[];
  indexes?: string[];
}

export interface ApiEndpointSpec {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  description: string;
  auth?: boolean;
}

export interface ImplementationSpec {
  techStack: string[];
  envVars?: string[];
  thirdPartyIntegrations?: string[];
  notes: string[];
}

export interface FeatureModuleDefinition {
  moduleKey: string;
  name: string;
  description: string;
  longDescription?: string;
  icon?: string;
  thumbnail?: string;
  version?: string;
  category: FeatureCategory;
  subcategory?: string;
  tags: string[];
  price: number;
  monthlyPrice?: number;
  hasFrontend: boolean;
  hasBackend: boolean;
  hasDatabase: boolean;
  dependencies: string[];
  conflictsWith?: string[];
  sourcePath: string;
  screenshots?: string[];
  demoUrl?: string;
  businessLogic: BusinessLogicSpec;
  frontendComponents: FrontendComponentSpec[];
  backendServices: BackendServiceSpec[];
  databaseTables: DatabaseTableSpec[];
  apis: ApiEndpointSpec[];
  implementation: ImplementationSpec;
  isPremiumService?: boolean;
  isActive: boolean;
  isFeatured?: boolean;
  sortOrder: number;
}

export interface FeatureCategoryMeta {
  key: FeatureCategory;
  name: string;
  description: string;
  icon: string;
}

export const FEATURE_CATEGORIES: FeatureCategoryMeta[] = [
  { key: 'core', name: 'Core & Foundation', description: 'Authentication, profiles, themes, file storage, and essential platform capabilities.', icon: 'layers' },
  { key: 'communication', name: 'Communication', description: 'Chat, voice, video, notifications, and real-time messaging.', icon: 'message-circle' },
  { key: 'payment', name: 'Payments & Billing', description: 'Checkout, subscriptions, invoicing, wallets, and financial transactions.', icon: 'credit-card' },
  { key: 'ecommerce', name: 'E-Commerce', description: 'Product catalogs, carts, checkout, inventory, shipping, returns, and marketplace.', icon: 'shopping-bag' },
  { key: 'crm', name: 'CRM & Sales', description: 'Leads, contacts, pipelines, deals, tasks, and customer relationship management.', icon: 'users' },
  { key: 'content', name: 'Content & Publishing', description: 'Blog, CMS, newsletters, media library, and content scheduling.', icon: 'file-text' },
  { key: 'booking', name: 'Booking & Scheduling', description: 'Appointments, calendars, reservations, events, and resource scheduling.', icon: 'calendar' },
  { key: 'education', name: 'Learning Management', description: 'Courses, lessons, quizzes, certificates, and student progress tracking.', icon: 'graduation-cap' },
  { key: 'community', name: 'Community & Social', description: 'Forums, social feeds, memberships, live streaming, and engagement.', icon: 'heart' },
  { key: 'analytics', name: 'Analytics & Insights', description: 'Dashboards, funnels, A/B testing, heatmaps, and business intelligence.', icon: 'bar-chart' },
  { key: 'admin', name: 'Administration', description: 'Admin panels, RBAC, settings, audit logs, and system management.', icon: 'settings' },
  { key: 'premium-services', name: 'Premium Services', description: 'Domain, hosting, SSL, maintenance, backups, security, and support plans.', icon: 'star' },
];
