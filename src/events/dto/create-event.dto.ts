import { IsString, IsNotEmpty, IsDateString, IsOptional, IsUrl } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @IsDateString()
  @IsNotEmpty()
  endDate: string;
}

