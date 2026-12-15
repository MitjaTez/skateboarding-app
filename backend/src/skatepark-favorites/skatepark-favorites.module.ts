import { Module } from '@nestjs/common';
import { SkateparkFavoritesService } from './skatepark-favorites.service.js';
import { SkateparkFavoritesController } from './skatepark-favorites.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SkateparkFavorite } from '../modules/entities/skatepark-favorite.entity.js';
import { Skatepark } from '../modules/entities/skatepark.entity.js';
import { User } from '../modules/entities/user.entity.js';
import { EncryptionModule } from '../encryption/encryption.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([SkateparkFavorite, Skatepark, User]),
    EncryptionModule,
  ],
  controllers: [SkateparkFavoritesController],
  providers: [SkateparkFavoritesService],
})
export class SkateparkFavoritesModule {}
