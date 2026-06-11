import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, Template } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTemplateDto } from './dto/create-template.dto';
import { UpdateTemplateDto } from './dto/update-template.dto';

type MappedTemplate = Omit<
  Template,
  'previewImages' | 'tags' | 'recommendedModuleIds' | 'basePrice'
> & {
  previewImages: string[];
  tags: string[];
  recommendedModuleIds: string[];
  basePrice: number;
};

@Injectable()
export class TemplatesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const list = await this.prisma.template.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
    });

    return list.map((item) => this.mapTemplateFields(item));
  }

  async findOne(slug: string) {
    const item = await this.prisma.template.findUnique({
      where: { slug },
    });
    if (!item) {
      throw new NotFoundException('Template not found');
    }

    return this.mapTemplateFields(item);
  }

  async create(dto: CreateTemplateDto) {
    const data: Prisma.TemplateCreateInput = {
      name: dto.name,
      slug: dto.slug,
      description: dto.description,
      longDescription: dto.longDescription,
      thumbnail: dto.thumbnail,
      category: dto.category,
      basePrice: dto.basePrice,
      previewImages: JSON.stringify(dto.previewImages ?? []),
      tags: JSON.stringify(dto.tags ?? []),
      recommendedModuleIds: JSON.stringify(dto.recommendedModuleIds ?? []),
      isActive: dto.isActive,
      isFeatured: dto.isFeatured,
      sortOrder: dto.sortOrder,
    };

    const item = await this.prisma.template.create({ data });
    return this.mapTemplateFields(item);
  }

  async update(id: string, dto: UpdateTemplateDto) {
    const existing = await this.prisma.template.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Template not found');
    }

    const data: Prisma.TemplateUpdateInput = {};

    if (dto.name !== undefined) data.name = dto.name;
    if (dto.slug !== undefined) data.slug = dto.slug;
    if (dto.description !== undefined) data.description = dto.description;
    if (dto.longDescription !== undefined)
      data.longDescription = dto.longDescription;
    if (dto.thumbnail !== undefined) data.thumbnail = dto.thumbnail;
    if (dto.category !== undefined) data.category = dto.category;
    if (dto.basePrice !== undefined) data.basePrice = dto.basePrice;
    if (dto.previewImages !== undefined)
      data.previewImages = JSON.stringify(dto.previewImages);
    if (dto.tags !== undefined) data.tags = JSON.stringify(dto.tags);
    if (dto.recommendedModuleIds !== undefined) {
      data.recommendedModuleIds = JSON.stringify(dto.recommendedModuleIds);
    }
    if (dto.isActive !== undefined) data.isActive = dto.isActive;
    if (dto.isFeatured !== undefined) data.isFeatured = dto.isFeatured;
    if (dto.sortOrder !== undefined) data.sortOrder = dto.sortOrder;

    const item = await this.prisma.template.update({
      where: { id },
      data,
    });
    return this.mapTemplateFields(item);
  }

  async remove(id: string) {
    const existing = await this.prisma.template.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Template not found');
    }

    await this.prisma.template.delete({
      where: { id },
    });
    return { success: true };
  }

  private mapTemplateFields(item: Template): MappedTemplate {
    return {
      ...item,
      basePrice: Number(item.basePrice),
      previewImages: this.safeParseJson(item.previewImages),
      tags: this.safeParseJson(item.tags),
      recommendedModuleIds: this.safeParseJson(item.recommendedModuleIds),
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
}
