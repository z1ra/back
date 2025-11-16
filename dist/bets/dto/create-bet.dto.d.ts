import { BetOutcome } from '../entities/bet.entity';
export declare class CreateBetDto {
    eventId: string;
    userAddress: string;
    outcome: BetOutcome;
    amount: number;
    transactionHash: string;
}
