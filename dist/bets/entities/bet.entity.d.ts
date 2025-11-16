import { Event } from '../../events/entities/event.entity';
export declare enum BetOutcome {
    YES = "yes",
    NO = "no"
}
export declare class Bet {
    id: string;
    eventId: string;
    event: Event;
    userAddress: string;
    outcome: BetOutcome;
    amount: number;
    transactionHash: string;
    createdAt: Date;
}
