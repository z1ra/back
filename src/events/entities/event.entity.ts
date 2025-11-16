import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, OneToMany } from 'typeorm';
import { Bet } from '../../bets/entities/bet.entity';

export enum EventStatus {
  PENDING = 'pending',
  RESOLVED = 'resolved',
  CANCELLED = 'cancelled',
}

export enum EventOutcome {
  YES = 'yes',
  NO = 'no',
}

@Entity('events')
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column({ type: 'text', nullable: true })
  imageUrl: string;

  @Column({ type: 'datetime' })
  endDate: Date;

  @Column({
    type: 'varchar',
    default: EventStatus.PENDING,
  })
  status: EventStatus;

  @Column({ type: 'varchar', nullable: true })
  outcome: EventOutcome | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  totalBetsYes: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  totalBetsNo: number;

  @OneToMany(() => Bet, (bet) => bet.event)
  bets: Bet[];

  @CreateDateColumn()
  createdAt: Date;
}

