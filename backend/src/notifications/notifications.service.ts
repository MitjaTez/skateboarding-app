import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotificationEntity } from '../modules/entities/notification.entity.js';
import { NotificationType } from './type/notification-type.enum.js';

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(NotificationEntity)
    private readonly notificationRepo: Repository<NotificationEntity>,
  ) {}

  async create(
    userId: number,
    type: NotificationType,
    title: string,
    message: string,
    entityId?: number,
  ) {
    const notification = this.notificationRepo.create({
      userId,
      type,
      title,
      message,
      entityId,
    });
    return this.notificationRepo.save(notification);
  }

  async findAllByUser(userId: number) {
    return this.notificationRepo.find({
      where: { userId },
      order: { read: 'ASC', createdAt: 'DESC' },
    });
  }

  async markRead(id: number, userId: number) {
    await this.notificationRepo.update({ id, userId }, { read: true });
  }

  async markAllRead(userId: number) {
    await this.notificationRepo.update({ userId }, { read: true });
  }

  async unreadCount(userId: number) {
    return this.notificationRepo.count({
      where: { userId, read: false },
    });
  }

  async notifyWelcome(userId: number) {
    return this.create(
      userId,
      NotificationType.INFO,
      'Welcome to the community.',
      'Start exploring skate spots near you, submit your own, and connect with other skaters.',
    );
  }

  async notifySpotStatus(
    userId: number,
    spotName: string,
    spotId: number,
    approved: boolean,
  ) {
    return this.create(
      userId,
      approved
        ? NotificationType.SPOT_APPROVED
        : NotificationType.SPOT_REJECTED,
      approved ? 'Spot approved' : 'Spot rejected',
      approved
        ? `Your spot "${spotName}" was approved and is now live.`
        : `Your submission "${spotName}" was rejected.`,
      approved ? spotId : undefined,
    );
  }
}
