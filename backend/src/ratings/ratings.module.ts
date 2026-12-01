import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rating } from '../modules/entities/rating.entity.js';
import { Street } from '../modules/entities/street.entity.js';
import { RatingsController } from './ratings.controller.js';
import { RatingsService } from './ratings.service.js';
import { User } from '../modules/entities/user.entity.js';
import { EncryptionModule } from '../encryption/encryption.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Rating, Street, User]), EncryptionModule],
  controllers: [RatingsController],
  providers: [RatingsService],
})
export class RatingsModule {}
