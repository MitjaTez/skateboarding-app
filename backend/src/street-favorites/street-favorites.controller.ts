import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { StreetFavoritesService } from './street-favorites.service.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { AuthUser } from '../auth/decorators/auth-user.decorator.js';
import { User } from '../modules/entities/user.entity.js';
import { PaginationDto } from './dto/pagination.dto.js';
import { StreetFavoriteDto } from './dto/street-favorite.dto.js';

@UseGuards(AuthGuard)
@Controller('street-favorites')
export class StreetFavoritesController {
  constructor(private readonly favorites: StreetFavoritesService) {}

  @Get()
  findAll(@AuthUser() user: User, @Query() pagination: PaginationDto) {
    return this.favorites.findAllForUser(user.id, pagination);
  }

  @Post()
  create(@Body() dto: StreetFavoriteDto, @AuthUser() user: User) {
    return this.favorites.create(user.id, dto);
  }

  @Delete()
  delete(@Body() dto: StreetFavoriteDto, @AuthUser() user: User) {
    return this.favorites.delete(user.id, dto);
  }

  @Get('status/:streetSpotId')
  isFavorite(
    @AuthUser() user: User,
    @Param('streetSpotId', ParseIntPipe) streetSpotId: number,
  ) {
    return this.favorites.isFavorite(user.id, streetSpotId);
  }
}
