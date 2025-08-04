import { Injectable, UnauthorizedException, NotFoundException, HttpException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto, UserInfo } from './dto/auth.dto';
import { Response } from '../dto/common.dto';
import { UserService } from '../userModule/user.service';
import { CryptoService } from '../userModule/crypto.service';

@Injectable()
export class AuthService{

  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
    private readonly cryptoService: CryptoService,
    ){}


  async validateUser({username, password}:LoginDto):Promise<Partial<UserInfo>>{
    const userInfo = await this.userService.findUserByName(username);
    if (!userInfo) {
      throw new HttpException('账号不正确', 500);
    }
    const comparePwd = await this.cryptoService.checkPassword(password, userInfo?.password)
    if(!comparePwd){
      throw new HttpException('密码不正确', 500);
    }
    return {id: userInfo.id, username: userInfo.username};
  }


  async createToken(user:any):Promise<Response>{
    // const userInfo = await this.userService.findUserByName(username);
    const payload = { username: user.username, sub: user.id };
    return {
      code: 200,
      message: '登录成功',
      data: {access_token: this.jwtService.sign(payload)}
    }
  }

  async register({username, password}:LoginDto):Promise<Response>{
    const userInfo = await this.userService.findUserByName(username);
    if(userInfo){
      throw new HttpException('用户已经注册', 500);
    }
    try{
      const createResult = await this.userService.create({username, password});
      if(createResult){
        return {
          code: 200,
          message: '注册成功'
        }
      }
      return {
        code: 200,
        message: '注册失败'
      }
    }catch(err){
      throw new HttpException(err.message, 500);
    }
    
    // return {
    //   status: registerStatus,
    //   message: '注册成功'
    // }
  }

}