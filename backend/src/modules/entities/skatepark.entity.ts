import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type Relation,
} from 'typeorm';
import {
  CrowdType,
  LightType,
  SurfaceType,
} from '../../skateparks/enums/skatepark.enums.js';
import { SkateparkImage } from './skatepark-image.entity.js';

@Entity('skateparks')
export class Skatepark {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'enum', enum: SurfaceType, default: SurfaceType.CONCRETE })
  surfaceType: SurfaceType;

  @Column({ type: 'text', nullable: true })
  openingHours: string | null;

  @Column({ type: 'enum', enum: LightType, default: LightType.NO })
  lightType: LightType;

  @Column({ type: 'enum', enum: CrowdType, default: CrowdType.EMPTY })
  crowdType: CrowdType;

  @Column({
    type: 'numeric',
    precision: 8,
    scale: 2,
    default: 0,
    transformer: {
      to: (value?: number) => value,
      from: (value: string | null) =>
        value === null ? null : parseFloat(value),
    },
  })
  entryFee: number;

  @Column({ type: 'text', default: '' })
  description: string;

  @Column({ type: 'double precision' })
  latitude: number;

  @Column({ type: 'double precision' })
  longitude: number;

  @OneToMany(() => SkateparkImage, (image) => image.skatepark, {
    cascade: ['insert'],
  })
  images: Relation<SkateparkImage[]>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
