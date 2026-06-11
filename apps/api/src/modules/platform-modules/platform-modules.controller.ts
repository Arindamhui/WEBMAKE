import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { PlatformModulesService } from './platform-modules.service';
import { ResolveDependenciesDto } from './dto/resolve-dependencies.dto';
import { CreateModuleDto } from './dto/create-module.dto';
import { UpdateModuleDto } from './dto/update-module.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@Controller('v1/modules')
export class PlatformModulesController {
  constructor(private readonly modulesService: PlatformModulesService) {}

  @Get()
  async findAll(@Query('category') category?: string) {
    const data = category
      ? await this.modulesService.findAll(category)
      : await this.modulesService.findAll();
    return {
      success: true,
      data,
    };
  }

  @Get('catalog/by-category')
  async findByCategory() {
    const data = await this.modulesService.findByCategory();
    return {
      success: true,
      data,
    };
  }

  @Get(':moduleKey')
  async findOne(@Param('moduleKey') moduleKey: string) {
    const data = await this.modulesService.findOne(moduleKey);
    return {
      success: true,
      data,
    };
  }

  @Post('resolve-dependencies')
  async resolveDependencies(@Body() dto: ResolveDependenciesDto) {
    const data = await this.modulesService.resolveDependencies(dto.moduleKeys);
    return {
      success: true,
      data,
    };
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPER_ADMIN')
  async create(@Body() dto: CreateModuleDto) {
    const data = await this.modulesService.create(dto);
    return {
      success: true,
      data,
    };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPER_ADMIN')
  async update(@Param('id') id: string, @Body() dto: UpdateModuleDto) {
    const data = await this.modulesService.update(id, dto);
    return {
      success: true,
      data,
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPER_ADMIN')
  async remove(@Param('id') id: string) {
    const data = await this.modulesService.remove(id);
    return {
      success: true,
      data,
    };
  }
}
