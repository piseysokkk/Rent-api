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
import { Tenancy } from '../../tenancies/entities/tenancy.entity';
import { Payment } from '../../payments/entities/payment.entity';

export enum BillStatus {
  UNPAID = 'UNPAID',
  PARTIAL = 'PARTIAL',
  PAID = 'PAID',
}

@Entity('bills')
@Index(['tenancyId', 'month'], { unique: true })
export class Bill {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenancy_id', type: 'uuid' })
  tenancyId: string;

  @ManyToOne(() => Tenancy, (tenancy) => tenancy.bills)
  @JoinColumn({ name: 'tenancy_id' })
  tenancy: Tenancy;

  @Column({ type: 'date' })
  month: string;
  @Column({ name: 'rent_cents', type: 'int' })
  rentCents: number;
  @Column({ name: 'electricity_cents', type: 'int', default: 0 })
  electricityCents: number;

  @Column({ name: 'water_cents', type: 'int', default: 0 })
  waterCents: number;
  @Column({ name: 'total_cents', type: 'int' })
  totalCents: number;
  @Column({ name: 'due_date', type: 'date' })
  dueDate: string;

  @Column({ type: 'enum', enum: BillStatus, default: BillStatus.UNPAID })
  status: BillStatus;
  @OneToMany(() => Payment, (payment) => payment.bill)
  payments: Payment[];
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
