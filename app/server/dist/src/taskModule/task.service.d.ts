import { Repository } from 'typeorm';
import { Task } from '../../entities/task.entity';
import { CreateTaskDto, TaskSearchDto } from './dto/task.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Response } from '../dto/common.dto';
export declare class TaskService {
    private readonly taskRepository;
    private readonly eventEmitter;
    constructor(taskRepository: Repository<Task>, eventEmitter: EventEmitter2);
    validatePaginationParams(page: number, limit: number): Promise<{
        page: number;
        limit: number;
    }>;
    deleteById(id: number): Promise<Response>;
    findById(id: number): Promise<Response>;
    findAll(query: TaskSearchDto, page?: number, limit?: number): Promise<Response>;
    findSelfAll(userId: number, parentId?: number, page?: number, limit?: number): Promise<Response>;
    create(taskDto: CreateTaskDto, userId?: number): Promise<Response | undefined>;
}
