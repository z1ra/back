import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Event } from '../../events/entities/event.entity';

export enum BetOutcome {
  YES = 'yes',
  NO = 'no',
}

@Entity('bets')
export class Bet {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  eventId: string;

  @ManyToOne(() => Event, (event) => event.bets)
  @JoinColumn({ name: 'eventId' })
  event: Event;

  @Column()
  userAddress: string; // TON wallet address

  @Column({
    type: 'varchar',
  })
  outcome: BetOutcome;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'varchar', nullable: true })
  transactionHash: string;

  @CreateDateColumn()
  createdAt: Date;
}

