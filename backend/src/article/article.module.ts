import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArticleService } from './article.service.js';
import { ArticleController } from './article.controller.js';
import { Article } from '../modules/entities/article.entity.js';
import { ArticleImage } from '../modules/entities/article-image.entity.js';
import { UploadService } from '../upload/upload.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Article, ArticleImage])],
  controllers: [ArticleController],
  providers: [ArticleService, UploadService],
  exports: [ArticleService],
})
export class ArticleModule {}
