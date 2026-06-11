import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateProjectDto) {
    let slug = dto.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    if (!slug) {
      slug = 'project-' + Math.random().toString(36).substring(2, 7);
    }

    const template = await this.prisma.template.findUnique({
      where: { id: dto.templateId },
    });
    if (!template) {
      throw new NotFoundException('Selected template not found');
    }

    const existing = await this.prisma.project.findUnique({
      where: { slug },
    });
    if (existing) {
      slug = `${slug}-${Math.random().toString(36).substring(2, 7)}`;
    }

    // Load active platform modules matching IDs
    const dbModules = await this.prisma.platformModule.findMany({
      where: {
        id: { in: dto.moduleIds },
        isActive: true,
      },
    });

    return this.prisma.$transaction(async (tx) => {
      const project = await tx.project.create({
        data: {
          userId,
          templateId: dto.templateId,
          name: dto.name,
          description: dto.description || '',
          slug,
          status: 'DRAFT',
          config: '{}',
        },
      });

      if (dbModules.length > 0) {
        await tx.projectModule.createMany({
          data: dbModules.map((m) => ({
            projectId: project.id,
            moduleId: m.id,
            isAutoAdded: false,
            isUserSelected: true,
            config: '{}',
          })),
        });
      }

      return project;
    });
  }

  async findAll(userId: string) {
    return this.prisma.project.findMany({
      where: { userId },
      include: {
        template: true,
        modules: {
          include: {
            module: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
