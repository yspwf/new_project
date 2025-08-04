import { Repository } from 'typeorm';
import { Comments } from '../../entities/comments.entity';
export declare class CommentsService {
    private readonly commentsRepository;
    constructor(commentsRepository: Repository<Comments>);
    addComment(userId: number, comment: Partial<Comments>): Promise<{
        userId: number;
        taskId?: number | undefined;
        message?: string | undefined;
        parentId?: number | undefined;
        id?: number | undefined;
        createdTime?: Date | undefined;
        updatedTime?: Date | undefined;
    } & Comments>;
}
