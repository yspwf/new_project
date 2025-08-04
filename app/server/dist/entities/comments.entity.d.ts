import { BaseEntity } from './base.entity';
export declare class Comments extends BaseEntity {
    userId: number;
    taskId: number;
    message: string;
    parentId: number;
}
