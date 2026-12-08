import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  type Relation,
} from 'typeorm';
import { User } from './user.entity.js';
import { Skatepark } from './skatepark.entity.js';

@Entity('skatepark_favorites')
@Unique(['userId', 'skateparkId'])
export class SkateparkFavorite {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  skateparkId: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: Relation<User>;

  @ManyToOne(() => Skatepark, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'skateparkId' })
  skatepark: Relation<Skatepark>;

  @CreateDateColumn()
  createdAt: Date;
}
