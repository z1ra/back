"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BetsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bet_entity_1 = require("./entities/bet.entity");
const event_entity_1 = require("../events/entities/event.entity");
let BetsService = class BetsService {
    betsRepository;
    eventsRepository;
    dataSource;
    constructor(betsRepository, eventsRepository, dataSource) {
        this.betsRepository = betsRepository;
        this.eventsRepository = eventsRepository;
        this.dataSource = dataSource;
    }
    async create(createBetDto) {
        const event = await this.eventsRepository.findOne({
            where: { id: createBetDto.eventId },
        });
        if (!event) {
            throw new common_1.NotFoundException(`Event with ID ${createBetDto.eventId} not found`);
        }
        if (event.status !== event_entity_1.EventStatus.PENDING) {
            throw new common_1.BadRequestException('Cannot place bet on resolved or cancelled event');
        }
        if (new Date(event.endDate) < new Date()) {
            throw new common_1.BadRequestException('Event has already ended');
        }
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const bet = this.betsRepository.create(createBetDto);
            const savedBet = await queryRunner.manager.save(bet);
            if (createBetDto.outcome === bet_entity_1.BetOutcome.YES) {
                event.totalBetsYes = Number(event.totalBetsYes) + Number(createBetDto.amount);
            }
            else {
                event.totalBetsNo = Number(event.totalBetsNo) + Number(createBetDto.amount);
            }
            await queryRunner.manager.save(event);
            await queryRunner.commitTransaction();
            return savedBet;
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async findAll() {
        return this.betsRepository.find({
            relations: ['event'],
            order: { createdAt: 'DESC' },
        });
    }
    async findByEvent(eventId) {
        return this.betsRepository.find({
            where: { eventId },
            relations: ['event'],
            order: { createdAt: 'DESC' },
        });
    }
    async findByUser(userAddress) {
        return this.betsRepository.find({
            where: { userAddress },
            relations: ['event'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const bet = await this.betsRepository.findOne({
            where: { id },
            relations: ['event'],
        });
        if (!bet) {
            throw new common_1.NotFoundException(`Bet with ID ${id} not found`);
        }
        return bet;
    }
};
exports.BetsService = BetsService;
exports.BetsService = BetsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(bet_entity_1.Bet)),
    __param(1, (0, typeorm_1.InjectRepository)(event_entity_1.Event)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource])
], BetsService);
//# sourceMappingURL=bets.service.js.map