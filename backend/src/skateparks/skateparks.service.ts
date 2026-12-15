import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { fileTypeFromBuffer } from 'file-type';
import { Skatepark } from '../modules/entities/skatepark.entity.js';
import { SkateparkImage } from '../modules/entities/skatepark-image.entity.js';
import { UploadService, type UploadedImage } from '../upload/upload.service.js';
import type { CreateSkateparkDto } from './dto/skatepark.dto.js';

export const MAX_IMAGES = 4;

@Injectable()
export class SkateparksService {
  constructor(
    @InjectRepository(Skatepark)
    private readonly skateparks: Repository<Skatepark>,
    private readonly uploadService: UploadService,
  ) {}

  findAll(): Promise<Skatepark[]> {
    return this.skateparks.find({ relations: { images: true } });
  }

  findLatest() {
    return this.skateparks.findOne({
      where: {},
      relations: { images: true },
      order: { createdAt: 'DESC', id: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Skatepark> {
    const skatepark = await this.skateparks.findOne({
      where: { id },
      relations: { images: true },
    });
    if (!skatepark) {
      throw new NotFoundException(`Skatepark ${id} not found`);
    }
    return skatepark;
  }

  async create(
    dto: CreateSkateparkDto,
    files: UploadedImage[] = [],
  ): Promise<Skatepark> {
    const urls = await this.uploadImages(files);
    return this.skateparks.save(
      this.skateparks.create({
        ...dto,
        images: urls.map((url) => ({ url })),
      }),
    );
  }

  async remove(id: number) {
    const result = await this.skateparks.delete(id);
    if (!result.affected) {
      throw new NotFoundException(`Skatepark ${id} not found`);
    }
    return { message: 'Skatepark deleted' };
  }

  private async uploadImages(files: UploadedImage[]): Promise<string[]> {
    const verified: UploadedImage[] = [];
    for (const file of files) {
      const type = await fileTypeFromBuffer(file.buffer);
      if (!type?.mime.startsWith('image/')) {
        throw new BadRequestException('Unsupported or invalid image file');
      }
      verified.push({
        buffer: file.buffer,
        size: file.size,
        mimetype: type.mime,
      });
    }

    const urls: string[] = [];
    for (const file of verified) {
      urls.push(await this.uploadService.uploadImage('skatepark', file));
    }
    return urls;
  }
}
