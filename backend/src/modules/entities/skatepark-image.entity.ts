import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Skatepark } from './skatepark.entity.js';

@Entity('skatepark_images')
export class SkateparkImage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  url: string;

  @ManyToOne(() => Skatepark, (skatepark) => skatepark.images, {
    onDelete: 'CASCADE',
  })
  skatepark: Relation<Skatepark>;
}
