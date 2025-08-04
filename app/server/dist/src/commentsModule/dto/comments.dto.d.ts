export interface CommentDto {
    userId?: number | undefined;
    taskId: number | undefined;
    message: string | undefined;
    parentId: number | undefined;
}
