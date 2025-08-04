import { Controller, Get, Delete, Param, Put, Post, Body, UseGuards, Headers, Request } from '@nestjs/common'
import { JwtAuthGuard } from '../taskModule/jwt-auth.guard';
import { FocusService } from './focus.service';

@Controller('/focus')
@UseGuards(JwtAuthGuard)
export class FocusController{

  constructor(private readonly focusService: FocusService){}

  @Post('/task')
  async focus(@Request() req:any,  @Body() body:any):Promise<any> {

    return await this.focusService.focus(req.user.sub, body.taskId);
  }

  @Get('/list/:page')
  async findAll(@Request() req:any, @Param('page') page:number):Promise<any> {
    console.log("findAll", req.user);
    return await this.focusService.findSelfAll(req.user.sub, page);
  }

}


