/** Domain types shared across WEBMAKE apps. */

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  phone?: string | null;
  avatar?: string | null;
  status?: string;
}

export interface Template {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription?: string | null;
  thumbnail?: string | null;
  previewImages?: string[];
  category: string;
  tags?: string[];
  basePrice: number;
  recommendedModuleIds: string[];
  isActive?: boolean;
  sortOrder?: number;
}

export interface PlatformModuleSummary {
  id: string;
  moduleKey: string;
  name: string;
  description: string;
  longDescription?: string | null;
  icon?: string | null;
  thumbnail?: string | null;
  version: string;
  category: string;
  tags: string[];
  price: number;
  monthlyPrice: number | null;
  hasFrontend: boolean;
  hasBackend: boolean;
  hasDatabase: boolean;
  dependencies: string[];
  isActive: boolean;
  isFeatured?: boolean;
  sortOrder: number;
}

export interface ProjectModuleRef {
  id: string;
  module?: { name: string };
  isAutoAdded?: boolean;
  isUserSelected?: boolean;
}

export interface Project {
  id: string;
  name: string;
  description?: string | null;
  slug: string;
  status: string;
  createdAt: string;
  template?: { name: string } | null;
  modules?: ProjectModuleRef[];
}

export interface AuthLoginResponse {
  accessToken: string;
  user: User;
}
