import { Type } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { CrowdType, LightType, SurfaceType } from '../enums/skatepark.enums.js';

export class CreateSkateparkDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(SurfaceType)
  surfaceType: SurfaceType;

  @IsOptional()
  @IsString()
  openingHours?: string;

  @IsEnum(LightType)
  lightType: LightType;

  @IsEnum(CrowdType)
  crowdType: CrowdType;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  entryFee: number;

  @IsOptional()
  @IsString()
  description?: string;

  @Type(() => Number)
  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude: number;

  @Type(() => Number)
  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude: number;
}
