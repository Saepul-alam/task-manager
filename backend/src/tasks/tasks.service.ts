import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';

@Injectable()
export class TasksService {
  constructor(@InjectRepository(Task) private tasksRepo: Repository<Task>) {}

  findAll() {
    return this.tasksRepo.find();
  }

  create(task: Partial<Task>) {
    const newTask = this.tasksRepo.create(task);
    return this.tasksRepo.save(newTask);
  }

  async update(id: number, data: Partial<Task>) {
    await this.tasksRepo.update(id, data);
    return this.tasksRepo.findOneBy({ id });
  }

  delete(id: number) {
    return this.tasksRepo.delete(id);
  }
}



// import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { Task } from './task.entity';

// @Injectable()
// export class TasksService {
//   constructor(
//     @InjectRepository(Task)
//     private taskRepo: Repository<Task>,
//   ) {}

//   findAll() {
//     return this.taskRepo.find({ order: { id: 'DESC' } });
//   }

//   create(data: Partial<Task>) {
//     const task = this.taskRepo.create(data);
//     return this.taskRepo.save(task);
//   }

//   update(id: number, data: Partial<Task>) {
//     return this.taskRepo.update(id, data);
//   }

//   delete(id: number) {
//     return this.taskRepo.delete(id);
//   }
// }
