import { Repository, DataSource } from 'typeorm';
import { Bet } from './entities/bet.entity';
import { CreateBetDto } from './dto/create-bet.dto';
import { Event } from '../events/entities/event.entity';
export declare class BetsService {
    private betsRepository;
    private eventsRepository;
    private dataSource;
    constructor(betsRepository: Repository<Bet>, eventsRepository: Repository<Event>, dataSource: DataSource);
    create(createBetDto: CreateBetDto): Promise<Bet>;
    findAll(): Promise<Bet[]>;
    findByEvent(eventId: string): Promise<Bet[]>;
    findByUser(userAddress: string): Promise<Bet[]>;
    findOne(id: string): Promise<Bet>;
}
