import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { RatingsService } from './ratings.service.js';
import { CreateRatingDto } from './dto/create-rating.dto.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { AuthUser } from '../auth/decorators/auth-user.decorator.js';
import { User } from '../modules/entities/user.entity.js';

@Controller('ratings')
export class RatingsController {
  constructor(private readonly ratings: RatingsService) {}

  @UseGuards(AuthGuard)
  @Post()
  create(@AuthUser() user: User, @Body() dto: CreateRatingDto) {
    return this.ratings.create(user.id, dto);
  }

  @UseGuards(AuthGuard)
  @Get('street/:streetId/me')
  myVote(
    @AuthUser() user: User,
    @Param('streetId', ParseIntPipe) streetId: number,
  ) {
    return this.ratings.getUserVote(user.id, streetId);
  }

  @Get('street/:streetId/average')
  average(@Param('streetId', ParseIntPipe) streetId: number) {
    return this.ratings.getAverageRating(streetId);
  }
}
