import { Repository } from 'typeorm';
import { UserTasks } from '../../entities/focus.entity';
import { Task } from '../../entities/task.entity';
export declare class FocusService {
    private readonly userTasksRepository;
    private readonly taskRepository;
    constructor(userTasksRepository: Repository<UserTasks>, taskRepository: Repository<Task>);
    focus(userId: number, taskId: number): Promise<{
        userId: number;
        taskId: number;
        relationType: number;
    } & UserTasks>;
    findSelfAll(userId: number, page?: number, limit?: number): Promise<any>;
}
