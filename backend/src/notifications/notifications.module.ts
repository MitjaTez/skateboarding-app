import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationEntity } from '../modules/entities/notification.entity.js';
import { EncryptionModule } from '../encryption/encryption.module.js';
import { NotificationService } from './notifications.service.js';
import { NotificationController } from './notifications.controller.js';
import { User } from '../modules/entities/user.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([NotificationEntity, User]),
    EncryptionModule,
  ],
  providers: [NotificationService],
  controllers: [NotificationController],
  exports: [NotificationService],
})
export class NotificationModule {}
