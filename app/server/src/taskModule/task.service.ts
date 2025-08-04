import { HttpException, HttpStatus, Injectable, Inject } from '@nestjs/common';
import { Repository, SelectQueryBuilder, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from '../../entities/task.entity';
import { CreateTaskDto, TaskSearchDto, UpdateTaskDto, PriorityMap, taskStatus } from './dto/task.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Response } from '../dto/common.dto';


@Injectable()
export class TaskService {

  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,

    @Inject(EventEmitter2)
    private readonly eventEmitter: EventEmitter2,
  ){}


  async validatePaginationParams(page: number, limit: number){
    const validPage = Math.max(1, Math.floor(Number(page) || 1));
    const validLimit = Math.max(1, Math.min(100, Math.floor(Number(limit) || 10)));
    return { page: validPage, limit: validLimit };
  }

  async deleteById(id:number):Promise<Response>{
    const result = await this.taskRepository.delete(id);
    return {
      code: 200,
      message: result?.affected && result?.affected > 0 ? "删除成功" : "未找到该记录",
    };
  }

  async findById(id:number):Promise<Response>{
    const result = await this.taskRepository.findOneById(id);
    return {  
      code: 200,
      message: "查询成功", 
      data: result
    };
  }

  async findAll(query:TaskSearchDto, page:number = 1, limit:number = 10):Promise<Response> {
    const skip = (page - 1) * limit;
    let whereOptions:any = {};
   
    delete(query.page);
    delete(query.size);
    if(query?.startTime){
      whereOptions['createdTime'] = MoreThanOrEqual(query?.startTime);
      delete(query?.startTime);
    }

    if(query?.endTime){
      whereOptions['createdTime'] = LessThanOrEqual(query?.endTime);
      delete(query?.endTime);
    }
    if(query?.userId){
      whereOptions['creatorId'] = query?.userId;
      delete(query?.userId);
    }
    let order = 'id';
    if(query?.order){
      order = query?.order;
      delete(query?.order);
    }
    
    whereOptions = {...query, ...whereOptions, "parentId":0};
    // 执行分页查询
    const [tasks, total] = await this.taskRepository.findAndCount({
      where:{...whereOptions},
      skip,
      take: limit,
      order: {
        [order]: "DESC"
      }
    });
    
    return {
      code: 200,
      message: "查询成功",
      data: tasks,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    }
  }

  async findSelfAll(userId:number, parentId:number = 0, page:number = 1, limit:number = 10):Promise<Response> {
    const skip = (page - 1) * limit;
    // 执行分页查询
    const [tasks, total] = await this.taskRepository.findAndCount({
      skip,
      take: limit,
      where: {
        parentId,
        creatorId: userId
      },
      // // 可选：添加排序
      order: {
        id: "DESC" // 按创建时间降序排列
      }
    });
    
    return {
      code: 200,
      message: "查询成功",
      data: tasks,
      pagination: {
        total, // 总记录数
        page,  // 当前页码
        limit, // 每页条数
        totalPages: Math.ceil(total / limit) // 总页数
      }
    }
  }

  async create(taskDto:CreateTaskDto, userId:number=0):Promise<Response | undefined>{
    taskDto.status = Number(taskStatus[taskDto.status]);
    taskDto.creatorId = userId;
    taskDto.priority = Number(PriorityMap[taskDto.priority]);
    try {
      const taskResult = await this.taskRepository.save({'dueTime':new Date(taskDto.deadline), ...taskDto });
      if(taskResult) {
        this.eventEmitter.emit('eventChangeParentStatus', { pid: taskDto.parentId });
        return {
          code: 200,
          message: "添加成功",
        }
      }
    } catch (error) {
      throw new HttpException({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        error: 'This is a service error message',
      }, HttpStatus.INTERNAL_SERVER_ERROR, {
        cause: error
      });
    }
  }


}