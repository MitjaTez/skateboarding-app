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
import { Street } from './street.entity.js';

@Entity('street_favorites')
@Unique(['userId', 'streetSpotId'])
export class StreetFavorite {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  streetSpotId: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: Relation<User>;

  @ManyToOne(() => Street, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'streetSpotId' })
  streetSpot: Relation<Street>;

  @CreateDateColumn()
  createdAt: Date;
}
