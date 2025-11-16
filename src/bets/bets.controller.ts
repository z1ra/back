import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  ValidationPipe,
} from '@nestjs/common';
import { BetsService } from './bets.service';
import { CreateBetDto } from './dto/create-bet.dto';

@Controller('bets')
export class BetsController {
  constructor(private readonly betsService: BetsService) {}

  @Post()
  create(@Body(ValidationPipe) createBetDto: CreateBetDto) {
    return this.betsService.create(createBetDto);
  }

  @Get()
  findAll(@Query('eventId') eventId?: string, @Query('userAddress') userAddress?: string) {
    if (eventId) {
      return this.betsService.findByEvent(eventId);
    }
    if (userAddress) {
      return this.betsService.findByUser(userAddress);
    }
    return this.betsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.betsService.findOne(id);
  }
}

