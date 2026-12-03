import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ArticleService } from './article.service.js';
import { Article } from '../modules/entities/article.entity.js';
import { ArticleDto } from './dto/article.dto.js';
import { UpdateArticleDto } from './dto/update-article.dto.js';
import {
  ARTICLE_MAX_IMAGES,
  ARTICLE_MAX_IMAGE_BYTES,
} from './article.constants.js';

// Multer limits stop oversized uploads before they are buffered in memory
const imagesInterceptor = FilesInterceptor('images', ARTICLE_MAX_IMAGES, {
  limits: { fileSize: ARTICLE_MAX_IMAGE_BYTES },
});

@Controller('articles')
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Get()
  findAll(): Promise<Article[]> {
    return this.articleService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Article> {
    return this.articleService.findOne(id);
  }

  @Post()
  @UseInterceptors(imagesInterceptor)
  create(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: ArticleDto,
  ): Promise<Article> {
    return this.articleService.create(dto, files);
  }

  @Patch(':id')
  @UseInterceptors(imagesInterceptor)
  update(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: UpdateArticleDto,
  ): Promise<Article> {
    return this.articleService.update(id, dto, files);
  }

  @Delete(':id/images/:imageId')
  @HttpCode(HttpStatus.NO_CONTENT)
  removeImage(
    @Param('id', ParseIntPipe) id: number,
    @Param('imageId', ParseIntPipe) imageId: number,
  ): Promise<void> {
    return this.articleService.removeImage(id, imageId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.articleService.remove(id);
  }
}
