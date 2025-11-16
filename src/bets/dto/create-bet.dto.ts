import { IsString, IsNotEmpty, IsEnum, IsNumber, Min } from 'class-validator';
import { BetOutcome } from '../entities/bet.entity';

export class CreateBetDto {
  @IsString()
  @IsNotEmpty()
  eventId: string;

  @IsString()
  @IsNotEmpty()
  userAddress: string;

  @IsEnum(BetOutcome)
  @IsNotEmpty()
  outcome: BetOutcome;

  @IsNumber()
  @Min(0.01)
  amount: number;

  @IsString()
  @IsNotEmpty()
  transactionHash: string;
}

