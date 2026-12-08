import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Skatepark } from '../modules/entities/skatepark.entity.js';
import { SkateparkImage } from '../modules/entities/skatepark-image.entity.js';
import { SkateparkFavorite } from '../modules/entities/skatepark-favorite.entity.js';
import { UploadModule } from '../upload/upload.module.js';
import { SkateparksController } from './skateparks.controller.js';
import { SkateparksService } from './skateparks.service.js';
import { EncryptionModule } from '../encryption/encryption.module.js';
import { User } from '../modules/entities/user.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Skatepark,
      SkateparkImage,
      SkateparkFavorite,
      User,
    ]),
    UploadModule,
    EncryptionModule,
  ],
  controllers: [SkateparksController],
  providers: [SkateparksService],
  exports: [SkateparksService],
})
export class SkateparksModule {}
