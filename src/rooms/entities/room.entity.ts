import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Tenancy } from '../../tenancies/entities/tenancy.entity';

@Entity('rooms')
@Index(['landlordId', 'name'], { unique: true })
export class Room {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ name: 'monthly_rent_cents', type: 'int' })
  monthlyRentCents: number;

  @Column({ name: 'landlord_id', type: 'uuid' })
  landlordId: string;

  @ManyToOne(() => User, (user) => user.rooms)
  @JoinColumn({ name: 'landlord_id' })
  landloard: User;

  @OneToMany(()=> Tenancy, (tenancy)=> tenancy.room)
  tenancies: Tenancy[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
