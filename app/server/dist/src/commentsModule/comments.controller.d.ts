import { CommentsService } from './comments.service';
import { CommentDto } from './dto/comments.dto';
export declare class CommentsController {
    private readonly commentsService;
    constructor(commentsService: CommentsService);
    addComment(req: any, comment: Partial<CommentDto>): Promise<any>;
}
