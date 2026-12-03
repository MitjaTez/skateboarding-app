import { PartialType } from '@nestjs/mapped-types';
import { ArticleDto } from './article.dto.js';

export class UpdateArticleDto extends PartialType(ArticleDto) {}
