import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task } from './task.entity';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  findAll() {
    return this.tasksService.findAll();
  }

  @Post()
  create(@Body() task: Partial<Task>) {
    return this.tasksService.create(task);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Task>) {
    return this.tasksService.update(+id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.tasksService.delete(+id);
  }
}


// import {
//   Controller,
//   Get,
//   Post,
//   Put,
//   Delete,
//   Body,
//   Param,
// } from '@nestjs/common';
// import { TasksService } from './tasks.service';

// @Controller('tasks')
// export class TasksController {
//   constructor(private readonly tasksService: TasksService) {}

//   @Get()
//   getAll() {
//     return this.tasksService.findAll();
//   }

//   @Post()
//   create(@Body() body) {
//     return this.tasksService.create({
//       title: body.title,
//       deadline: body.deadline,
//       completed: body.completed ?? false,
//     });
//   }

//   @Put(':id')
//   update(
//     @Param('id') id: number,
//     @Body() body,
//   ) {
//     return this.tasksService.update(id, body);
//   }

//   @Delete(':id')
//   remove(@Param('id') id: number) {
//     return this.tasksService.delete(id);
//   }
// }
