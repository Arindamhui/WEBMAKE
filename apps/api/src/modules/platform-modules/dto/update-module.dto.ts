import {
  IsString,
  IsOptional,
  IsNumber,
  IsArray,
  IsBoolean,
  IsObject,
} from 'class-validator';

export class UpdateModuleDto {
  @IsString()
  @IsOptional()
  moduleKey?: string;

  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  longDescription?: string;

  @IsString()
  @IsOptional()
  icon?: string;

  @IsString()
  @IsOptional()
  thumbnail?: string;

  @IsString()
  @IsOptional()
  version?: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsString()
  @IsOptional()
  subcategory?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @IsNumber()
  @IsOptional()
  price?: number;

  @IsNumber()
  @IsOptional()
  monthlyPrice?: number;

  @IsBoolean()
  @IsOptional()
  hasFrontend?: boolean;

  @IsBoolean()
  @IsOptional()
  hasBackend?: boolean;

  @IsBoolean()
  @IsOptional()
  hasDatabase?: boolean;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  dependencies?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  conflictsWith?: string[];

  @IsString()
  @IsOptional()
  sourcePath?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  screenshots?: string[];

  @IsString()
  @IsOptional()
  demoUrl?: string;

  @IsObject()
  @IsOptional()
  businessLogic?: Record<string, unknown>;

  @IsArray()
  @IsOptional()
  frontendComponents?: Array<Record<string, string>>;

  @IsArray()
  @IsOptional()
  backendServices?: Array<Record<string, string>>;

  @IsArray()
  @IsOptional()
  databaseSchema?: Array<Record<string, unknown>>;

  @IsArray()
  @IsOptional()
  apis?: Array<Record<string, unknown>>;

  @IsObject()
  @IsOptional()
  implementation?: Record<string, unknown>;

  @IsBoolean()
  @IsOptional()
  isPremiumService?: boolean;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsBoolean()
  @IsOptional()
  isFeatured?: boolean;

  @IsNumber()
  @IsOptional()
  sortOrder?: number;
}
