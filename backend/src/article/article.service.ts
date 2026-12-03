import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Article } from '../modules/entities/article.entity.js';
import { ArticleImage } from '../modules/entities/article-image.entity.js';
import { UploadService, type UploadedImage } from '../upload/upload.service.js';
import { ArticleDto } from './dto/article.dto.js';
import { UpdateArticleDto } from './dto/update-article.dto.js';
import { ARTICLE_MAX_IMAGES } from './article.constants.js';

const IMAGE_FOLDER = 'articles';

@Injectable()
export class ArticleService {
  private readonly logger = new Logger(ArticleService.name);

  constructor(
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
    @InjectRepository(ArticleImage)
    private readonly articleImageRepository: Repository<ArticleImage>,
    private readonly uploadService: UploadService,
  ) {}

  findAll(): Promise<Article[]> {
    return this.articleRepository.find({
      relations: { images: true },
      order: { createdAt: 'DESC', images: { id: 'ASC' } },
    });
  }

  async findOne(id: number): Promise<Article> {
    const article = await this.articleRepository.findOne({
      where: { id },
      relations: { images: true },
      order: { images: { id: 'ASC' } },
    });
    if (!article) {
      throw new NotFoundException(`Article with id ${id} not found`);
    }
    return article;
  }

  async create(dto: ArticleDto, files: UploadedImage[] = []): Promise<Article> {
    this.assertImageCount(files.length);

    const urls = await this.uploadAll(files);
    try {
      return await this.articleRepository.save(
        this.articleRepository.create({
          ...dto,
          images: urls.map((url) => ({ url })),
        }),
      );
    } catch (error) {
      await this.deleteFiles(urls);
      throw error;
    }
  }

  async update(
    id: number,
    dto: UpdateArticleDto,
    files: UploadedImage[] = [],
  ): Promise<Article> {
    const article = await this.findOne(id);
    this.assertImageCount(article.images.length + files.length);

    const urls = await this.uploadAll(files);
    Object.assign(article, dto);
    article.images.push(
      ...urls.map((url) => this.articleImageRepository.create({ url })),
    );

    try {
      return await this.articleRepository.save(article);
    } catch (error) {
      await this.deleteFiles(urls);
      throw error;
    }
  }

  async removeImage(articleId: number, imageId: number): Promise<void> {
    const image = await this.articleImageRepository.findOne({
      where: { id: imageId, article: { id: articleId } },
    });
    if (!image) {
      throw new NotFoundException(
        `Image ${imageId} not found on article ${articleId}`,
      );
    }
    await this.articleImageRepository.delete(image.id);
    await this.deleteFiles([image.url]);
  }

  async remove(id: number): Promise<void> {
    const article = await this.findOne(id);
    await this.articleRepository.delete(id);
    await this.deleteFiles(article.images.map((image) => image.url));
  }

  private assertImageCount(count: number): void {
    if (count > ARTICLE_MAX_IMAGES) {
      throw new BadRequestException(
        `An article can have at most ${ARTICLE_MAX_IMAGES} images`,
      );
    }
  }

  private async uploadAll(files: UploadedImage[]): Promise<string[]> {
    const results = await Promise.allSettled(
      files.map((file) => this.uploadService.uploadImage(IMAGE_FOLDER, file)),
    );

    const urls: string[] = [];
    let failure: unknown;
    for (const result of results) {
      if (result.status === 'fulfilled') urls.push(result.value);
      else failure ??= result.reason;
    }

    if (failure) {
      await this.deleteFiles(urls);
      throw failure;
    }
    return urls;
  }

  private async deleteFiles(urls: string[]): Promise<void> {
    const results = await Promise.allSettled(
      urls.map((url) => this.uploadService.deleteByUrl(url)),
    );
    results.forEach((result, index) => {
      if (result.status === 'rejected') {
        this.logger.warn(
          `Failed to delete ${urls[index]}: ${String(result.reason)}`,
        );
      }
    });
  }
}
