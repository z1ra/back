import { Bet } from '../../bets/entities/bet.entity';
export declare enum EventStatus {
    PENDING = "pending",
    RESOLVED = "resolved",
    CANCELLED = "cancelled"
}
export declare enum EventOutcome {
    YES = "yes",
    NO = "no"
}
export declare class Event {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    endDate: Date;
    status: EventStatus;
    outcome: EventOutcome | null;
    totalBetsYes: number;
    totalBetsNo: number;
    bets: Bet[];
    createdAt: Date;
}
