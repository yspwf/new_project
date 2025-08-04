import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/task.dto';
import { Response } from '../dto/common.dto';
export declare class TaskController {
    private readonly taskService;
    constructor(taskService: TaskService);
    findAll(req: any, query: any): Promise<Response>;
    findSelfAll(req: any, pageInfo: any): Promise<Response>;
    findById(id: number): Promise<Response>;
    delete(id: number): Promise<Response>;
    create(taskDto: CreateTaskDto, req: any): Promise<Response | undefined>;
}
