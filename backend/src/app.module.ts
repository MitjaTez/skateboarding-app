import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { dataSourceOptions } from './database/data-source.js';
import { UserModule } from './user/user.module.js';
import { EncryptionModule } from './encryption/encryption.module.js';
import { AuthModule } from './auth/auth.module.js';
import { EmailModule } from './email/email.module.js';
import { UploadModule } from './upload/upload.module.js';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { StreetModule } from './street/street.module.js';
import { StreetFavoritesModule } from './street-favorites/street-favorites.module.js';
import { RatingsModule } from './ratings/ratings.module.js';
import { EventsModule } from './events/events.module.js';
import { ArticleModule } from './article/article.module.js';
import { SkateparksModule } from './skateparks/skateparks.module.js';
import { SkateparkFavoritesModule } from './skatepark-favorites/skatepark-favorites.module.js';
import { NotificationModule } from './notifications/notifications.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 100 }]),
    TypeOrmModule.forRoot({ ...dataSourceOptions, autoLoadEntities: true }),
    UserModule,
    EncryptionModule,
    AuthModule,
    EmailModule,
    UploadModule,
    StreetModule,
    StreetFavoritesModule,
    RatingsModule,
    EventsModule,
    ArticleModule,
    SkateparksModule,
    SkateparkFavoritesModule,
    NotificationModule,
  ],
  controllers: [AppController],
  providers: [AppService, { provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
