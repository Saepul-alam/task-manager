import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './tasks/tasks.module';
import { AuthModule } from './auth/auth.module';
import { User } from './auth/user.entity';
import { Task } from './tasks/task.entity';
import { DashboardController } from './dashboard.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'm',
      password: '',
      database: 'taskmanager',
      entities: [User, Task],
      synchronize: true,
    }),
    TasksModule,
    AuthModule,
  ],
  controllers: [DashboardController],
})
export class AppModule {}
