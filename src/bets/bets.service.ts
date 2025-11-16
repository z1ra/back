import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Bet, BetOutcome } from './entities/bet.entity';
import { CreateBetDto } from './dto/create-bet.dto';
import { Event, EventStatus } from '../events/entities/event.entity';

@Injectable()
export class BetsService {
  constructor(
    @InjectRepository(Bet)
    private betsRepository: Repository<Bet>,
    @InjectRepository(Event)
    private eventsRepository: Repository<Event>,
    private dataSource: DataSource,
  ) {}

  async create(createBetDto: CreateBetDto): Promise<Bet> {
    const event = await this.eventsRepository.findOne({
      where: { id: createBetDto.eventId },
    });

    if (!event) {
      throw new NotFoundException(`Event with ID ${createBetDto.eventId} not found`);
    }

    if (event.status !== EventStatus.PENDING) {
      throw new BadRequestException('Cannot place bet on resolved or cancelled event');
    }

    if (new Date(event.endDate) < new Date()) {
      throw new BadRequestException('Event has already ended');
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const bet = this.betsRepository.create(createBetDto);
      const savedBet = await queryRunner.manager.save(bet);

      // Update event totals
      if (createBetDto.outcome === BetOutcome.YES) {
        event.totalBetsYes = Number(event.totalBetsYes) + Number(createBetDto.amount);
      } else {
        event.totalBetsNo = Number(event.totalBetsNo) + Number(createBetDto.amount);
      }

      await queryRunner.manager.save(event);
      await queryRunner.commitTransaction();

      return savedBet;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(): Promise<Bet[]> {
    return this.betsRepository.find({
      relations: ['event'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByEvent(eventId: string): Promise<Bet[]> {
    return this.betsRepository.find({
      where: { eventId },
      relations: ['event'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByUser(userAddress: string): Promise<Bet[]> {
    return this.betsRepository.find({
      where: { userAddress },
      relations: ['event'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Bet> {
    const bet = await this.betsRepository.findOne({
      where: { id },
      relations: ['event'],
    });
    if (!bet) {
      throw new NotFoundException(`Bet with ID ${id} not found`);
    }
    return bet;
  }
}

