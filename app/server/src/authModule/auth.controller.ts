import { Controller, Post, Body, UnauthorizedException, Get, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import {JwtAuthGuard} from '../taskModule/jwt-auth.guard';
import { LoginDto, UserInfo } from './dto/auth.dto';
import { Response } from '../dto/common.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() loginInfo:LoginDto):Promise<Response> {
    const user = await this.authService.validateUser({...loginInfo});
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.authService.createToken(user);
  }

  @Post('register')
  async register(@Body() loginInfo:LoginDto):Promise<Response>{
    return await this.authService.register({...loginInfo});
  }


  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req:any) {
    return req.user;
  }
}