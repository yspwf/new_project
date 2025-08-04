import { Module } from '@nestjs/common';
import { CommentsController } from './comments.controller';
import { CommentsService } from './comments.service';
import { Comments } from '../../entities/comments.entity';
import { Task } from '../../entities/task.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([Comments, Task]),
  ],
  controllers: [CommentsController],
  providers: [CommentsService, JwtService],
  exports: [JwtService]
})
export class CommentsModule {}
