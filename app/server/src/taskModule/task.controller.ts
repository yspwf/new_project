import { Controller, Get, Delete, Param, Put, Query, Post, Body, UseGuards, Headers, Request } from '@nestjs/common'
import { TaskService } from './task.service';
import { CreateTaskDto, UpdateTaskDto, TaskSearchDto } from './dto/task.dto';
import { JwtAuthGuard } from './jwt-auth.guard';
import { Response } from '../dto/common.dto';


@Controller('task')
@UseGuards(JwtAuthGuard)
export class TaskController {

  constructor(private readonly taskService: TaskService){}

  @Get('/list')
  async findAll(@Request() req:any, @Query() query: any):Promise<Response> {
    console.log("query", query)
    return await this.taskService.findAll(query, query?.page, query?.size);
  }

  // @UseGuards(JwtAuthGuard)
  @Get('/list/:page/:parentId')
  async findSelfAll(@Request() req:any, @Param() pageInfo:any):Promise<Response> {
    console.log("findAll", req.user);
    return await this.taskService.findSelfAll(req.user.sub, pageInfo.parentId ?? 0, pageInfo.page);
  }

  @Get('/:id')
  async findById(@Param('id') id:number):Promise<Response> {
    return await this.taskService.findById(id);
  }

  @Delete('/:id')
  async delete(@Param('id') id:number):Promise<Response> {
    return await this.taskService.deleteById(id);
  }

  @Post()
  async create(@Body() taskDto:CreateTaskDto, @Request() req:any):Promise<Response | undefined> {
    console.log("taskDto====", taskDto);
    console.log("req.user", req.user)
    return await this.taskService.create(taskDto, req.user.sub);
  }
}