import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Street } from '../modules/entities/street.entity.js';
import { StreetStatus } from '../modules/enums/street.enums.js';
import { StreetFavorite } from '../modules/entities/street-favorite.entity.js';
import { PaginationDto } from './dto/pagination.dto.js';
import { StreetFavoriteDto } from './dto/street-favorite.dto.js';

@Injectable()
export class StreetFavoritesService {
  constructor(
    @InjectRepository(StreetFavorite)
    private readonly favorites: Repository<StreetFavorite>,
    @InjectRepository(Street)
    private readonly streets: Repository<Street>,
  ) {}

  async findAllForUser(
    userId: number,
    { limit = 6, offset = 0 }: PaginationDto,
  ) {
    const [data, total] = await this.favorites.findAndCount({
      // Hide favorites whose spot was later declined.
      where: { userId, streetSpot: { status: StreetStatus.APPROVED } },
      relations: { streetSpot: { images: true } },
      order: { id: 'DESC' },
      take: limit,
      skip: offset,
    });

    return {
      data,
      total,
      limit,
      offset,
      nextPage: total > offset + limit ? offset + limit : null,
    };
  }

  async create(userId: number, { streetSpotId }: StreetFavoriteDto) {
    const spot = await this.streets.findOne({
      where: { id: streetSpotId, status: StreetStatus.APPROVED },
      select: { id: true },
    });
    if (!spot)
      throw new NotFoundException(`Street spot ${streetSpotId} not found`);

    const existing = await this.favorites.findOne({
      where: { userId, streetSpotId },
    });
    if (existing) return existing;

    return this.favorites.save(this.favorites.create({ userId, streetSpotId }));
  }

  async delete(userId: number, { streetSpotId }: StreetFavoriteDto) {
    const result = await this.favorites.delete({ userId, streetSpotId });
    return {
      message: result.affected
        ? 'Removed from favorites'
        : 'Favorite not found',
    };
  }

  async isFavorite(userId: number, streetSpotId: number) {
    const count = await this.favorites.count({
      where: { userId, streetSpotId },
    });
    return { isFavorite: count > 0 };
  }
}
