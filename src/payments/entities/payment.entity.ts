import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Bill } from "../../bills/entities/bill.entity";

export enum PaymentMethod {
    CASH = 'CASH',
    ABA = 'ABA',
    KHQR = 'KHQR',
}

@Entity('payments')
export class Payment {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    @Column({name: 'bill_id', type: 'uuid'})
    billId: string;

    @ManyToOne(()=> Bill, (bill)=> bill.payments)
    @JoinColumn({name: 'bill_id'})
    bill: Bill;

    @Column({name: 'amount_cents', type: 'int'})
    amountCents: number;

    @Column({type: 'enum', enum: PaymentMethod})
    method: PaymentMethod;

    @Column({name: 'receipt_url', type: 'varchar', nullable: true})
    receiptUrl: string | null;
    @Column({name: 'paid_at', type: 'timestamptz'})
    paidAt: Date;

    @CreateDateColumn({name: 'created_at'})
    createdAt: Date;
}