export interface CreateTaskDto {
    title: string;
    description: string;
    status: number;
    priority: number;
    assigneeId: number;
    creatorId: number;
    deadline: Date;
    parentId: number;
}
export declare enum PriorityMap {
    high = 0,
    medium = 1,
    low = 2
}
export declare enum taskStatus {
    todo = 0,
    inProgress = 1,
    review = 2,
    done = 3
}
export interface UpdateTaskDto {
    title: string;
    description: string;
    status: number;
    priority: number;
}
export interface TaskSearchDto {
    page?: number | undefined;
    size?: number | undefined;
    creatorId: number | undefined;
    userId: number | undefined;
    startTime: string | undefined;
    endTime: string | undefined;
    order: string | undefined;
}
