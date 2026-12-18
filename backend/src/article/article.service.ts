import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Article } from '../modules/entities/article.entity.js';
import { UploadService, type UploadedImage } from '../upload/upload.service.js';
import { ArticleDto } from './dto/article.dto.js';
import { UpdateArticleDto } from './dto/update-article.dto.js';

const IMAGE_FOLDER = 'articles';

@Injectable()
export class ArticleService {
  private readonly logger = new Logger(ArticleService.name);

  constructor(
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
    private readonly uploadService: UploadService,
  ) {}

  async findAll(page = 1, limit = 10) {
    const safeLimit = Math.min(Math.max(limit, 1), 50);
    const safePage = Math.max(page, 1);

    const [data, total] = await this.articleRepository.findAndCount({
      order: { createdAt: 'DESC', id: 'DESC' },
      skip: (safePage - 1) * safeLimit,
      take: safeLimit,
    });

    return {
      data,
      total,
      page: safePage,
      totalPages: Math.ceil(total / safeLimit),
    };
  }

  async findOne(id: number): Promise<Article> {
    const article = await this.articleRepository.findOne({ where: { id } });
    if (!article) {
      throw new NotFoundException(`Article with id ${id} not found`);
    }
    return article;
  }

  async create(dto: ArticleDto, file?: UploadedImage): Promise<Article> {
    const url = file
      ? await this.uploadService.uploadImage(IMAGE_FOLDER, file)
      : null;

    try {
      return await this.articleRepository.save(
        this.articleRepository.create({ ...dto, image: url }),
      );
    } catch (error) {
      if (url) await this.deleteFile(url);
      throw error;
    }
  }

  async update(
    id: number,
    dto: UpdateArticleDto,
    file?: UploadedImage,
  ): Promise<Article> {
    const article = await this.findOne(id);
    const oldUrl = article.image;

    const newUrl = file
      ? await this.uploadService.uploadImage(IMAGE_FOLDER, file)
      : null;

    Object.assign(article, dto);
    if (newUrl) article.image = newUrl;

    try {
      const saved = await this.articleRepository.save(article);
      // Only remove the old file after the new one is safely stored
      if (newUrl && oldUrl) await this.deleteFile(oldUrl);
      return saved;
    } catch (error) {
      if (newUrl) await this.deleteFile(newUrl);
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    const article = await this.findOne(id);
    await this.articleRepository.delete(id);
    if (article.image) await this.deleteFile(article.image);
  }

  private async deleteFile(url: string): Promise<void> {
    try {
      await this.uploadService.deleteByUrl(url);
    } catch (error) {
      this.logger.warn(`Failed to delete ${url}: ${String(error)}`);
    }
  }
}
