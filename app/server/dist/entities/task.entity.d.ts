import { BaseEntity } from './base.entity';
export declare class Task extends BaseEntity {
    title: string;
    description: string;
    status: number;
    priority: number;
    assigneeId: number;
    parentId: number;
    creatorId: number;
    dueTime: Date;
    completedTime: Date;
    deletedTime: Date;
}
