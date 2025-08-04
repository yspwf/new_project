import { Controller, Get, Delete, Param, Put, Post, Body, UseGuards, Headers, Request } from '@nestjs/common'
import { JwtAuthGuard } from '../taskModule/jwt-auth.guard';
import { CommentsService } from './comments.service';
import { CommentDto } from './dto/comments.dto';

@Controller('/comments')
@UseGuards(JwtAuthGuard)
export class CommentsController{

  constructor(private readonly commentsService: CommentsService){}

  @Post('/add')
  async addComment(@Request() req:any,  @Body() comment:Partial<CommentDto>):Promise<any> {
    return await this.commentsService.addComment(req.user.sub, comment);
  }

  // @Get('/list/:page')
  // async findAll(@Request() req:any, @Param('page') page:number):Promise<any> {
  //   console.log("findAll", req.user);
  //   return await this.focusService.findSelfAll(req.user.sub, page);
  // }

}


