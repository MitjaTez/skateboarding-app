import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Street } from '../modules/entities/street.entity.js';
import { User } from '../modules/entities/user.entity.js';
import { StreetFavoritesController } from './street-favorites.controller.js';
import { StreetFavoritesService } from './street-favorites.service.js';
import { StreetFavorite } from '../modules/entities/street-favorite.entity.js';
import { EncryptionModule } from '../encryption/encryption.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([StreetFavorite, Street, User]),
    EncryptionModule,
  ],
  controllers: [StreetFavoritesController],
  providers: [StreetFavoritesService],
})
export class StreetFavoritesModule {}
