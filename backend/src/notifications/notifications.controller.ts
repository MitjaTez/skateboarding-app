import {
  Controller,
  Get,
  Patch,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { NotificationService } from './notifications.service.js';
import { AuthUser } from '../auth/decorators/auth-user.decorator.js';
import { User } from '../modules/entities/user.entity.js';

@UseGuards(AuthGuard)
@Controller('notification')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Get()
  findAll(@AuthUser() user: User) {
    return this.notificationService.findAllByUser(user.id);
  }

  @Patch('read-all')
  markAllRead(@AuthUser() user: User) {
    return this.notificationService.markAllRead(user.id);
  }

  @Patch(':id/read')
  markRead(@Param('id', ParseIntPipe) id: number, @AuthUser() user: User) {
    return this.notificationService.markRead(id, user.id);
  }

  @Get('unread-count')
  unreadCount(@AuthUser() user: User) {
    return this.notificationService.unreadCount(user.id);
  }
}
