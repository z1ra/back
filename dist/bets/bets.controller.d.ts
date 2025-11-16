import { BetsService } from './bets.service';
import { CreateBetDto } from './dto/create-bet.dto';
export declare class BetsController {
    private readonly betsService;
    constructor(betsService: BetsService);
    create(createBetDto: CreateBetDto): Promise<import("./entities/bet.entity").Bet>;
    findAll(eventId?: string, userAddress?: string): Promise<import("./entities/bet.entity").Bet[]>;
    findOne(id: string): Promise<import("./entities/bet.entity").Bet>;
}
