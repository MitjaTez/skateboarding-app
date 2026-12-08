import { IsInt, IsPositive } from 'class-validator';

export class SkateparkFavoriteDto {
  @IsInt()
  @IsPositive()
  skateparkId: number;
}
