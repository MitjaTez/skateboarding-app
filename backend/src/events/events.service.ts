import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventDto } from './dto/event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { Event } from '../modules/entities/event.entity.js';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,
  ) {}

  findAll(): Promise<Event[]> {
    return this.eventRepository.find({ order: { date: 'ASC', id: 'ASC' } });
  }

  async findOneOrFail(id: number): Promise<Event> {
    const event = await this.eventRepository.findOne({ where: { id } });
    if (!event) {
      throw new NotFoundException(`Event with ID ${id} not found`);
    }
    return event;
  }

  create(dto: EventDto): Promise<Event> {
    return this.eventRepository.save(this.eventRepository.create(dto));
  }

  async update(id: number, dto: UpdateEventDto): Promise<Event> {
    const event = await this.findOneOrFail(id);
    Object.assign(event, dto);
    return this.eventRepository.save(event);
  }

  async remove(id: number): Promise<void> {
    const result = await this.eventRepository.delete(id);
    if (!result.affected) {
      throw new NotFoundException(`Event with ID ${id} not found`);
    }
  }
}
