import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/types/auth-user';

@Controller('v1/projects')
@UseGuards(JwtAuthGuard)
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  async create(@CurrentUser() user: AuthUser, @Body() dto: CreateProjectDto) {
    const data = await this.projectsService.create(user.id, dto);
    return {
      success: true,
      data,
    };
  }

  @Get()
  async findAll(@CurrentUser() user: AuthUser) {
    const data = await this.projectsService.findAll(user.id);
    return {
      success: true,
      data,
    };
  }
}
