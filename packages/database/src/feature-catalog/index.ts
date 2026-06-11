import { coreModules } from './categories/core';
import { communicationModules } from './categories/communication';
import { paymentModules } from './categories/payment';
import { ecommerceModules } from './categories/ecommerce';
import { crmModules } from './categories/crm';
import { contentModules } from './categories/content';
import { bookingModules } from './categories/booking';
import { educationModules } from './categories/education';
import { communityModules } from './categories/community';
import { analyticsModules } from './categories/analytics';
import { adminModules } from './categories/admin';
import { premiumServiceModules } from './categories/premium-services';
import { toSeedRecord } from './builder';

export * from './types';
export * from './builder';

/** Complete feature catalog — all platform modules across 12 categories. */
export const FEATURE_CATALOG = [
  ...coreModules,
  ...communicationModules,
  ...paymentModules,
  ...ecommerceModules,
  ...crmModules,
  ...contentModules,
  ...bookingModules,
  ...educationModules,
  ...communityModules,
  ...analyticsModules,
  ...adminModules,
  ...premiumServiceModules,
];

/** Catalog grouped by category key. */
export function getCatalogByCategory() {
  const grouped = new Map<string, typeof FEATURE_CATALOG>();
  for (const module of FEATURE_CATALOG) {
    const list = grouped.get(module.category) ?? [];
    list.push(module);
    grouped.set(module.category, list);
  }
  return grouped;
}

/** Lookup module by key. */
export function getModuleByKey(moduleKey: string) {
  return FEATURE_CATALOG.find(m => m.moduleKey === moduleKey);
}

/** Total active module count. */
export function getCatalogStats() {
  return {
    totalModules: FEATURE_CATALOG.length,
    activeModules: FEATURE_CATALOG.filter(m => m.isActive).length,
    premiumServices: FEATURE_CATALOG.filter(m => m.isPremiumService).length,
    categories: [...new Set(FEATURE_CATALOG.map(m => m.category))].length,
    byCategory: Object.fromEntries(
      [...getCatalogByCategory()].map(([cat, mods]) => [cat, mods.length]),
    ),
  };
}

/** Prisma seed records for all catalog modules. */
export function getCatalogSeedRecords() {
  return FEATURE_CATALOG.map(toSeedRecord);
}
