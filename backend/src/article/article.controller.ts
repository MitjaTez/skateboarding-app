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
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ArticleService } from './article.service.js';
import { Article } from '../modules/entities/article.entity.js';
import { ArticleDto } from './dto/article.dto.js';
import { UpdateArticleDto } from './dto/update-article.dto.js';
import { ARTICLE_MAX_IMAGE_BYTES } from './article.constants.js';

// Multer limits stop oversized uploads before they are buffered in memory
const imageInterceptor = FileInterceptor('image', {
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
  @UseInterceptors(imageInterceptor)
  create(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body() dto: ArticleDto,
  ): Promise<Article> {
    return this.articleService.create(dto, file);
  }

  @Patch(':id')
  @UseInterceptors(imageInterceptor)
  update(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body() dto: UpdateArticleDto,
  ): Promise<Article> {
    return this.articleService.update(id, dto, file);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.articleService.remove(id);
  }
}
