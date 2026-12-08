import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { SkateparkFavorite } from '../modules/entities/skatepark-favorite.entity.js';
import { PaginationDto } from '../street-favorites/dto/pagination.dto.js';

const PG_UNIQUE_VIOLATION = '23505';
const PG_FOREIGN_KEY_VIOLATION = '23503';

@Injectable()
export class SkateparkFavoritesService {
  constructor(
    @InjectRepository(SkateparkFavorite)
    private readonly favorites: Repository<SkateparkFavorite>,
  ) {}
  async isFavorite(userId: number, skateparkId: number) {
    const count = await this.favorites.count({
      where: { userId, skateparkId },
    });
    return { isFavorite: count > 0 };
  }

  async findAllForUser(
    userId: number,
    { limit = 5, offset = 0 }: PaginationDto,
  ) {
    const [data, total] = await this.favorites.findAndCount({
      where: { userId },
      relations: { skatepark: { images: true } },
      order: { createdAt: 'DESC', id: 'DESC' },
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

  async create(
    userId: number,
    skateparkId: number,
  ): Promise<SkateparkFavorite> {
    try {
      return await this.favorites.save(
        this.favorites.create({ userId, skateparkId }),
      );
    } catch (err) {
      if (err instanceof QueryFailedError) {
        const code = (err.driverError as { code?: string }).code;
        if (code === PG_UNIQUE_VIOLATION) {
          return this.favorites.findOneByOrFail({ userId, skateparkId });
        }
        if (code === PG_FOREIGN_KEY_VIOLATION) {
          throw new NotFoundException(
            `Skatepark with id ${skateparkId} not found`,
          );
        }
      }
      throw err;
    }
  }

  async delete(userId: number, skateparkId: number): Promise<void> {
    await this.favorites.delete({ userId, skateparkId });
  }
}
