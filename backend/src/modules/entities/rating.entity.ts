import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  type Relation,
} from 'typeorm';
import { Street } from './street.entity.js';
import { User } from './user.entity.js';

@Entity()
@Unique(['user', 'street'])
export class Rating {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  score: number;

  @ManyToOne(() => Street, { eager: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'streetId' })
  street: Relation<Street>;

  @Column()
  streetId: number;

  @ManyToOne(() => User, { eager: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: Relation<User>;

  @Column()
  userId: number;
}
