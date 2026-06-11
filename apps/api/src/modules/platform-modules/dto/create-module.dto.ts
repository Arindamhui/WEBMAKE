import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsArray,
  IsBoolean,
  IsObject,
} from 'class-validator';

export class CreateModuleDto {
  @IsString()
  @IsNotEmpty()
  moduleKey: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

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
  @IsNotEmpty()
  category: string;

  @IsString()
  @IsOptional()
  subcategory?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @IsNumber()
  price: number;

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
