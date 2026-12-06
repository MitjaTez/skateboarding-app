import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArticleService } from './article.service.js';
import { ArticleController } from './article.controller.js';
import { Article } from '../modules/entities/article.entity.js';
import { UploadService } from '../upload/upload.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Article])],
  controllers: [ArticleController],
  providers: [ArticleService, UploadService],
  exports: [ArticleService],
})
export class ArticleModule {}
