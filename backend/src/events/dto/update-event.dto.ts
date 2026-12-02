import { PartialType } from '@nestjs/mapped-types';
import { EventDto } from './event.dto.js';

export class UpdateEventDto extends PartialType(EventDto) {}
