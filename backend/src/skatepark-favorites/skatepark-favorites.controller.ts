import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { SkateparkFavoritesService } from './skatepark-favorites.service.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { AuthUser } from '../auth/decorators/auth-user.decorator.js';
import { User } from '../modules/entities/user.entity.js';
import { PaginationDto } from '../street-favorites/dto/pagination.dto.js';
import { SkateparkFavoriteDto } from './dto/skatepark-favorite.dto.js';

@UseGuards(AuthGuard)
@Controller('skatepark-favorites')
export class SkateparkFavoritesController {
  constructor(private readonly favorites: SkateparkFavoritesService) {}

  @Get()
  findAll(@AuthUser() user: User, @Query() pagination: PaginationDto) {
    return this.favorites.findAllForUser(user.id, pagination);
  }

  @Get('status/:skateparkId')
  isFavorite(
    @AuthUser() user: User,
    @Param('skateparkId', ParseIntPipe) skateparkId: number,
  ) {
    return this.favorites.isFavorite(user.id, skateparkId);
  }

  @Post()
  create(@Body() dto: SkateparkFavoriteDto, @AuthUser() user: User) {
    return this.favorites.create(user.id, dto.skateparkId);
  }

  // id in the URL: some clients/proxies drop a DELETE body
  @Delete(':skateparkId')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(
    @AuthUser() user: User,
    @Param('skateparkId', ParseIntPipe) skateparkId: number,
  ) {
    return this.favorites.delete(user.id, skateparkId);
  }
}
