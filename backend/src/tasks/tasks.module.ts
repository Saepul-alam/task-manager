import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './task.entity';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Task])],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}



// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { TasksController } from './tasks.controller';
// import { TasksService } from './tasks.service';
// import { Task } from './task.entity';

// @Module({
//   imports: [TypeOrmModule.forFeature([Task])],
//   controllers: [TasksController],
//   providers: [TasksService],
// })
// export class TasksModule {}
