import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PlatformModule, Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateModuleDto } from './dto/create-module.dto';
import { UpdateModuleDto } from './dto/update-module.dto';

type MappedPlatformModule = Omit<
  PlatformModule,
  | 'price'
  | 'monthlyPrice'
  | 'tags'
  | 'dependencies'
  | 'conflictsWith'
  | 'screenshots'
  | 'businessLogic'
  | 'frontendComponents'
  | 'backendServices'
  | 'databaseSchema'
  | 'apis'
  | 'implementation'
> & {
  price: number;
  monthlyPrice: number | null;
  tags: string[];
  dependencies: string[];
  conflictsWith: string[];
  screenshots: string[];
  businessLogic: Record<string, unknown>;
  frontendComponents: unknown[];
  backendServices: unknown[];
  databaseSchema: unknown[];
  apis: unknown[];
  implementation: Record<string, unknown>;
};

@Injectable()
export class PlatformModulesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(category?: string) {
    const list = await this.prisma.platformModule.findMany({
      where: {
        isActive: true,
        ...(category ? { category } : {}),
      },
      orderBy: [{ category: 'asc' }, { sortOrder: 'asc' }],
    });

    return list.map((item) => this.mapModuleFields(item));
  }

  async findByCategory() {
    const list = await this.findAll();
    const grouped: Record<string, MappedPlatformModule[]> = {};

    for (const module of list) {
      if (!grouped[module.category]) {
        grouped[module.category] = [];
      }
      grouped[module.category].push(module);
    }

    return grouped;
  }

  async findOne(moduleKey: string) {
    const item = await this.prisma.platformModule.findUnique({
      where: { moduleKey },
    });
    if (!item) {
      throw new NotFoundException(`Platform module '${moduleKey}' not found`);
    }

    return this.mapModuleFields(item);
  }

  async create(dto: CreateModuleDto) {
    const data = this.dtoToCreateInput(dto);

    const item = await this.prisma.platformModule.create({ data });
    return this.mapModuleFields(item);
  }

  async update(id: string, dto: UpdateModuleDto) {
    const existing = await this.prisma.platformModule.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Platform module not found');
    }

    const item = await this.prisma.platformModule.update({
      where: { id },
      data: this.dtoToUpdateInput(dto),
    });
    return this.mapModuleFields(item);
  }

  async remove(id: string) {
    const existing = await this.prisma.platformModule.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Platform module not found');
    }

    await this.prisma.platformModule.delete({ where: { id } });
    return { success: true };
  }

  async resolveDependencies(selectedKeys: string[]) {
    const list = await this.prisma.platformModule.findMany({
      where: { isActive: true },
    });

    const allModulesMap = new Map<string, MappedPlatformModule>();
    for (const m of list) {
      allModulesMap.set(m.moduleKey, this.mapModuleFields(m));
    }

    const resolvedKeys = new Set<string>(selectedKeys);
    const autoAddedKeys = new Set<string>();
    const queue = [...selectedKeys];

    while (queue.length > 0) {
      const currentKey = queue.shift()!;
      const module = allModulesMap.get(currentKey);

      if (!module) {
        throw new NotFoundException(
          `Platform module '${currentKey}' not found or inactive`,
        );
      }

      for (const depKey of module.dependencies) {
        if (!resolvedKeys.has(depKey)) {
          resolvedKeys.add(depKey);
          autoAddedKeys.add(depKey);
          queue.push(depKey);
        }
      }
    }

    const resolvedModules = Array.from(resolvedKeys)
      .map((k) => allModulesMap.get(k))
      .filter((m): m is MappedPlatformModule => m != null);

    const conflicts = this.detectConflicts(resolvedModules);
    if (conflicts.length > 0) {
      throw new BadRequestException({
        message: 'Module conflicts detected',
        conflicts,
      });
    }

    const totalPrice = resolvedModules.reduce((sum, m) => sum + m.price, 0);
    const totalMonthlyPrice = resolvedModules.reduce(
      (sum, m) => sum + (m.monthlyPrice ?? 0),
      0,
    );

    return {
      resolvedKeys: Array.from(resolvedKeys),
      autoAddedKeys: Array.from(autoAddedKeys),
      resolvedModules,
      totalPrice,
      totalMonthlyPrice,
    };
  }

  private detectConflicts(modules: MappedPlatformModule[]) {
    const conflicts: Array<{
      moduleA: string;
      moduleB: string;
      reason: string;
    }> = [];
    const keys = new Set(modules.map((m) => m.moduleKey));

    for (const module of modules) {
      for (const conflictKey of module.conflictsWith) {
        if (keys.has(conflictKey)) {
          conflicts.push({
            moduleA: module.moduleKey,
            moduleB: conflictKey,
            reason: `Module '${module.moduleKey}' conflicts with '${conflictKey}'`,
          });
        }
      }
    }

    return conflicts;
  }

  private dtoToCreateInput(
    dto: CreateModuleDto,
  ): Prisma.PlatformModuleCreateInput {
    return {
      moduleKey: dto.moduleKey,
      name: dto.name,
      description: dto.description,
      longDescription: dto.longDescription,
      icon: dto.icon,
      thumbnail: dto.thumbnail,
      version: dto.version,
      category: dto.category,
      subcategory: dto.subcategory,
      tags: JSON.stringify(dto.tags ?? []),
      price: dto.price,
      monthlyPrice: dto.monthlyPrice,
      hasFrontend: dto.hasFrontend,
      hasBackend: dto.hasBackend,
      hasDatabase: dto.hasDatabase,
      dependencies: JSON.stringify(dto.dependencies ?? []),
      conflictsWith: JSON.stringify(dto.conflictsWith ?? []),
      sourcePath: dto.sourcePath,
      screenshots: JSON.stringify(dto.screenshots ?? []),
      demoUrl: dto.demoUrl,
      businessLogic: JSON.stringify(dto.businessLogic ?? {}),
      frontendComponents: JSON.stringify(dto.frontendComponents ?? []),
      backendServices: JSON.stringify(dto.backendServices ?? []),
      databaseSchema: JSON.stringify(dto.databaseSchema ?? []),
      apis: JSON.stringify(dto.apis ?? []),
      implementation: JSON.stringify(dto.implementation ?? {}),
      isPremiumService: dto.isPremiumService,
      isActive: dto.isActive,
      isFeatured: dto.isFeatured,
      sortOrder: dto.sortOrder,
    };
  }

  private dtoToUpdateInput(
    dto: UpdateModuleDto,
  ): Prisma.PlatformModuleUpdateInput {
    const data: Prisma.PlatformModuleUpdateInput = {};

    if (dto.moduleKey !== undefined) data.moduleKey = dto.moduleKey;
    if (dto.name !== undefined) data.name = dto.name;
    if (dto.description !== undefined) data.description = dto.description;
    if (dto.longDescription !== undefined)
      data.longDescription = dto.longDescription;
    if (dto.icon !== undefined) data.icon = dto.icon;
    if (dto.thumbnail !== undefined) data.thumbnail = dto.thumbnail;
    if (dto.version !== undefined) data.version = dto.version;
    if (dto.category !== undefined) data.category = dto.category;
    if (dto.subcategory !== undefined) data.subcategory = dto.subcategory;
    if (dto.tags !== undefined) data.tags = JSON.stringify(dto.tags);
    if (dto.price !== undefined) data.price = dto.price;
    if (dto.monthlyPrice !== undefined) data.monthlyPrice = dto.monthlyPrice;
    if (dto.hasFrontend !== undefined) data.hasFrontend = dto.hasFrontend;
    if (dto.hasBackend !== undefined) data.hasBackend = dto.hasBackend;
    if (dto.hasDatabase !== undefined) data.hasDatabase = dto.hasDatabase;
    if (dto.dependencies !== undefined)
      data.dependencies = JSON.stringify(dto.dependencies);
    if (dto.conflictsWith !== undefined)
      data.conflictsWith = JSON.stringify(dto.conflictsWith);
    if (dto.sourcePath !== undefined) data.sourcePath = dto.sourcePath;
    if (dto.screenshots !== undefined)
      data.screenshots = JSON.stringify(dto.screenshots);
    if (dto.demoUrl !== undefined) data.demoUrl = dto.demoUrl;
    if (dto.businessLogic !== undefined)
      data.businessLogic = JSON.stringify(dto.businessLogic);
    if (dto.frontendComponents !== undefined) {
      data.frontendComponents = JSON.stringify(dto.frontendComponents);
    }
    if (dto.backendServices !== undefined)
      data.backendServices = JSON.stringify(dto.backendServices);
    if (dto.databaseSchema !== undefined)
      data.databaseSchema = JSON.stringify(dto.databaseSchema);
    if (dto.apis !== undefined) data.apis = JSON.stringify(dto.apis);
    if (dto.implementation !== undefined)
      data.implementation = JSON.stringify(dto.implementation);
    if (dto.isPremiumService !== undefined)
      data.isPremiumService = dto.isPremiumService;
    if (dto.isActive !== undefined) data.isActive = dto.isActive;
    if (dto.isFeatured !== undefined) data.isFeatured = dto.isFeatured;
    if (dto.sortOrder !== undefined) data.sortOrder = dto.sortOrder;

    return data;
  }

  private mapModuleFields(item: PlatformModule): MappedPlatformModule {
    return {
      ...item,
      price: Number(item.price),
      monthlyPrice:
        item.monthlyPrice != null ? Number(item.monthlyPrice) : null,
      tags: this.safeParseJson(item.tags),
      dependencies: this.safeParseJson(item.dependencies),
      conflictsWith: this.safeParseJson(item.conflictsWith),
      screenshots: this.safeParseJson(item.screenshots),
      businessLogic: this.safeParseJsonObject(item.businessLogic),
      frontendComponents: this.safeParseJson(item.frontendComponents),
      backendServices: this.safeParseJson(item.backendServices),
      databaseSchema: this.safeParseJson(item.databaseSchema),
      apis: this.safeParseJson(item.apis),
      implementation: this.safeParseJsonObject(item.implementation),
    };
  }

  private safeParseJson(val: string): string[] {
    try {
      const parsed: unknown = JSON.parse(val);
      return Array.isArray(parsed) ? (parsed as string[]) : [];
    } catch {
      return [];
    }
  }

  private safeParseJsonObject(val: string): Record<string, unknown> {
    try {
      const parsed: unknown = JSON.parse(val);
      return typeof parsed === 'object' &&
        parsed !== null &&
        !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : {};
    } catch {
      return {};
    }
  }
}
