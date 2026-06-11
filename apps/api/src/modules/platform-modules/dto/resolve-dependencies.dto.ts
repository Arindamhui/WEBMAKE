import { IsArray, IsString } from 'class-validator';

export class ResolveDependenciesDto {
  @IsArray()
  @IsString({ each: true })
  moduleKeys: string[];
}
