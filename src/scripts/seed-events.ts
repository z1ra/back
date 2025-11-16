import { DataSource } from 'typeorm';
import { Event, EventStatus } from '../events/entities/event.entity';
import { Bet } from '../bets/entities/bet.entity';

const dataSource = new DataSource({
  type: 'sqlite',
  database: 'bets.db',
  entities: [Event, Bet],
  synchronize: true,
});

async function seed() {
  await dataSource.initialize();

  const eventRepository = dataSource.getRepository(Event);

  // Очищаем существующие события
  await eventRepository.clear();

  const events = [
    {
      title: 'Bitcoin достигнет $100,000 к концу 2024',
      description: 'Событие произойдет, если цена Bitcoin превысит $100,000 до 31 декабря 2024 года',
      imageUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop',
      endDate: new Date('2024-12-31T23:59:59'),
      status: EventStatus.PENDING,
      outcome: null,
      totalBetsYes: 0,
      totalBetsNo: 0,
    },
    {
      title: 'ИИ превзойдет человека в шахматах без подсказок',
      description: 'Искусственный интеллект выиграет матч против чемпиона мира по шахматам без использования базы данных партий',
      imageUrl: 'https://images.unsplash.com/photo-1585504198199-20277593b94f?w=800&h=400&fit=crop',
      endDate: new Date('2025-06-30T23:59:59'),
      status: EventStatus.PENDING,
      outcome: null,
      totalBetsYes: 0,
      totalBetsNo: 0,
    },
    {
      title: 'Tesla выпустит полностью автономный автомобиль',
      description: 'Tesla начнет продажи автомобилей с уровнем автономности 5 (полностью автономное вождение)',
      imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=400&fit=crop',
      endDate: new Date('2025-12-31T23:59:59'),
      status: EventStatus.PENDING,
      outcome: null,
      totalBetsYes: 0,
      totalBetsNo: 0,
    },
    {
      title: 'Человек высадится на Марсе до 2030 года',
      description: 'Первая пилотируемая миссия на Марс успешно высадится на поверхность планеты',
      imageUrl: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=400&fit=crop',
      endDate: new Date('2030-12-31T23:59:59'),
      status: EventStatus.PENDING,
      outcome: null,
      totalBetsYes: 0,
      totalBetsNo: 0,
    },
    {
      title: 'Квантовый компьютер решит практическую задачу',
      description: 'Квантовый компьютер решит реальную коммерческую задачу, которую нельзя решить классическим компьютером за разумное время',
      imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=400&fit=crop',
      endDate: new Date('2026-12-31T23:59:59'),
      status: EventStatus.PENDING,
      outcome: null,
      totalBetsYes: 0,
      totalBetsNo: 0,
    },
  ];

  for (const eventData of events) {
    const event = eventRepository.create(eventData);
    await eventRepository.save(event);
  }

  console.log(`✅ Создано ${events.length} тестовых событий`);
  await dataSource.destroy();
}

seed().catch((error) => {
  console.error('Ошибка при создании тестовых данных:', error);
  process.exit(1);
});

