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
import { Room } from '../../rooms/entities/room.entity';
import { User } from '../../users/entities/user.entity';
import { Bill } from '../../bills/entities/bill.entity';

@Entity('tenancies')
@Index(['roomId'], { unique: true, where: '"end_date" IS NULL' })
export class Tenancy {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'room_id', type: 'uuid' })
  roomId: string;

  @ManyToOne(() => Room, (room) => room.tenancies)
  @JoinColumn({ name: 'room_id' })
  room: Room;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @ManyToOne(() => User, (user) => user.tenancies)
  @JoinColumn({ name: 'tenant_id' })
  tenant: User;

  @Column({ name: 'start_date', type: 'date' })
  startDate: string;
  @Column({ name: 'end_date', type: 'date', nullable: true })
  endDate: string | null;

  @Column({ name: 'rent_cents', type: 'int' })
  rentCents: number;

  @OneToMany(()=>Bill, (bill)=> bill.tenancy )
  bills:Bill[];

  @CreateDateColumn({ name: 'created_at' })
  createAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
