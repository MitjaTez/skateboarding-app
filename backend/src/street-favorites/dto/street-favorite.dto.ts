import { IsBoolean, IsInt, IsOptional } from 'class-validator';

export class StreetFavoriteDto {
  @IsInt()
  streetSpotId: number;

  @IsOptional()
  @IsBoolean()
  favorite?: boolean;
}
