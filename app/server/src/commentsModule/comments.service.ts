import { Injectable } from '@nestjs/common'
import { Repository, In } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Comments } from '../../entities/comments.entity';
// import { Task } from '../../entities/task.entity';
import { CommentDto } from './dto/comments.dto';

@Injectable()
export class CommentsService{

  constructor(
    @InjectRepository(Comments)
    private readonly commentsRepository: Repository<Comments>,
  ){}


  async addComment(userId:number, comment:Partial<Comments>){
    comment.createdTime = new Date();
    return await this.commentsRepository.save({...comment, userId})
  }

}


