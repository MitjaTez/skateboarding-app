import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../modules/enums/user-role.enum.js';
import { Skatepark } from '../modules/entities/skatepark.entity.js';
import { MAX_IMAGES, SkateparksService } from './skateparks.service.js';
import { CreateSkateparkDto } from './dto/skatepark.dto.js';

const ImagesInterceptor = FileFieldsInterceptor(
  [{ name: 'images', maxCount: MAX_IMAGES }],
  {
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB per image
    fileFilter: (_req, file, cb) =>
      /^image\/(jpeg|png|webp)$/.test(file.mimetype)
        ? cb(null, true)
        : cb(
            new BadRequestException(
              'Only JPEG, PNG or WebP images are allowed',
            ),
            false,
          ),
  },
);

@Controller('skateparks')
export class SkateparksController {
  constructor(private readonly skateparksService: SkateparksService) {}

  @Get()
  getAll(): Promise<Skatepark[]> {
    return this.skateparksService.findAll();
  }

  @Get('latest')
  findLatest() {
    return this.skateparksService.findLatest();
  }
  @Get(':id')
  getOne(@Param('id', ParseIntPipe) id: number): Promise<Skatepark> {
    return this.skateparksService.findOne(id);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @UseInterceptors(ImagesInterceptor)
  create(
    @Body() dto: CreateSkateparkDto,
    @UploadedFiles() files?: { images?: Express.Multer.File[] },
  ): Promise<Skatepark> {
    return this.skateparksService.create(dto, files?.images);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number): Promise<{ message: string }> {
    return this.skateparksService.remove(id);
  }
}
