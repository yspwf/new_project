import { Repository } from 'typeorm';
import { Task } from '../../entities/task.entity';
export declare class ListenerService {
    private readonly taskRepository;
    constructor(taskRepository: Repository<Task>);
    handleEvent(data: any): Promise<void>;
}
