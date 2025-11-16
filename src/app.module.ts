import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EventsModule } from './events/events.module';
import { BetsModule } from './bets/bets.module';
import { Event } from './events/entities/event.entity';
import { Bet } from './bets/entities/bet.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'bets.db',
      entities: [Event, Bet],
      synchronize: true, // В продакшене использовать миграции
    }),
    EventsModule,
    BetsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
