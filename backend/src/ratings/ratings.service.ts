import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from '../modules/entities/rating.entity.js';
import { Street } from '../modules/entities/street.entity.js';
import { StreetStatus } from '../modules/enums/street.enums.js';
import { CreateRatingDto } from './dto/create-rating.dto.js';

@Injectable()
export class RatingsService {
  constructor(
    @InjectRepository(Rating)
    private readonly ratings: Repository<Rating>,
    @InjectRepository(Street)
    private readonly streets: Repository<Street>,
  ) {}

  async create(userId: number, { streetId, score }: CreateRatingDto) {
    const spot = await this.streets.findOne({
      where: { id: streetId, status: StreetStatus.APPROVED },
      select: { id: true },
    });
    if (!spot) throw new NotFoundException(`Street spot ${streetId} not found`);

    const existing = await this.ratings.findOne({
      where: { userId, streetId },
    });
    if (existing) {
      existing.score = score;
      return this.ratings.save(existing);
    }
    return this.ratings.save(this.ratings.create({ userId, streetId, score }));
  }

  async getUserVote(userId: number, streetId: number) {
    const rating = await this.ratings.findOne({ where: { userId, streetId } });
    return { score: rating?.score ?? null };
  }

  async getAverageRating(streetId: number) {
    const result = await this.ratings
      .createQueryBuilder('rating')
      .select('AVG(rating.score)', 'avg')
      .addSelect('COUNT(*)', 'count')
      .where('rating.streetId = :streetId', { streetId })
      .getRawOne<{ avg: string | null; count: string }>();

    return {
      average: parseFloat(result?.avg ?? '0'),
      count: parseInt(result?.count ?? '0', 10),
    };
  }
}
