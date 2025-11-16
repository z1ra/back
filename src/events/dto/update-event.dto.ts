import { IsEnum, IsOptional } from 'class-validator';
import { EventStatus, EventOutcome } from '../entities/event.entity';

export class UpdateEventDto {
  @IsOptional()
  @IsEnum(EventStatus)
  status?: EventStatus;

  @IsOptional()
  @IsEnum(EventOutcome)
  outcome?: EventOutcome;
}

