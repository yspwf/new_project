// import { Injectable } from '@nestjs/common';
// import { AuthGuard } from '@nestjs/passport';

// @Injectable()
// export class JwtAuthGuard extends AuthGuard('jwt') {}


import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
// private readonly jwtService: JwtService,
// import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly configService:ConfigService,
    private readonly jwtService: JwtService,) {}

  async canActivate(context: ExecutionContext):Promise<boolean> {

    // const request = context.switchToHttp().getRequest<Request>();
    const request = context.switchToHttp().getRequest();
    // console.log(request);
    // console.log("req", request.headers.authorization);
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    try{
      const payload = await this.jwtService.verifyAsync(token, {
        secret: this.configService.get<string>('JWT_SECRET', 'my-secret-key'),
      });
      
      request['user'] = payload;
    }catch(err){
      // console.log(err);
      throw err;
      // throw new TokenE(err);
    }
  
    return true;
  }
}


// import { ExecutionContext, Inject, Injectable, UnauthorizedException } from "@nestjs/common";
// import { Reflector } from "@nestjs/core";
// import { AuthGuard } from "@nestjs/passport";
// import { JwtStrategy } from '../authModule/jwt.strategy';
// import { ConfigService } from '@nestjs/config';
// import { JwtService } from '@nestjs/jwt';
// import { Request } from 'express';
// // import { pathToRegexp } from 'path-to-regexp';
// // import { isIn } from "class-validator";

// @Injectable()
// export class JwtAuthGuard extends AuthGuard('jwt') {
//     // private globalWhiteList: { path: string, method: string }[] = [];
 
//     constructor(
//         private readonly reflector: Reflector,
//         private readonly configService: ConfigService,
//         private readonly jwtAuthStrategy: JwtStrategy,
//         private readonly jwtService: JwtService,
//     ) {
//         super();
//         // this.globalWhiteList = this.configService.get("perm.router.whitelist") || [];
//     }


//     async canActivate(context: ExecutionContext): Promise<boolean> {
//         const isPublic = this.reflector.getAllAndOverride('isPublic', [
//             context.getHandler(),
//             context.getClass()
//         ])
//         if (isPublic) {
//             return true
//         }
 
//         // const isINWhiteList = this.checkWhiteList(context);
//         // if(isINWhiteList){
//         //     return true
//         // }
//         const request = context.switchToHttp().getRequest<Request>();

//         const token = this.extractTokenFromHeader(request);
//         if (!token) {
//           throw new UnauthorizedException('未提供 Token');
//         }


//         const payload = await this.jwtService.verifyAsync(token, {
//           secret: this.configService.get<string>('JWT_SECRET', 'my-secret-key'),
//         });
//         console.log("payload", payload);
//         // config.get<string>('JWT_SECRET', 'my-secret-key'),
//         const req = context.switchToHttp().getRequest();
//         console.log("req", req.headers.authorization);
//         if (!req.headers.authorization) {
//             throw new UnauthorizedException('当前登录已过期，请重新登录')
//         }
//         return super.canActivate(context) as boolean
//     }

//     private extractTokenFromHeader(request: Request): string | undefined {
//       const [type, token] = request.headers.authorization?.split(' ') ?? [];
//       return type === 'Bearer' ? token : undefined;
//     }
 
//     // checkWhiteList(ctx: ExecutionContext): boolean {
//     //     const req = ctx.switchToHttp().getRequest();
//     //     const i = this.globalWhiteList.findIndex((route) => {
//     //         // 请求方法类型相同
//     //         if (!route.method || req.method.toUpperCase() === route.method.toUpperCase()) {
//     //             // 对比 url
//     //             const { regexp } = pathToRegexp(route.path);
//     //             return !!regexp.exec(req.route.path);
//     //         }
//     //         return false;
//     //     });
//     //     // 在白名单内 则 进行下一步， i === -1 ，则不在白名单，需要 比对是否有当前接口权限
//     //     return i > -1;
//     // }
// }


// import {
//   CanActivate,
//   ExecutionContext,
//   Injectable,
//   UnauthorizedException,
// } from '@nestjs/common';
// import { JwtService } from '@nestjs/jwt';
// // import { jwtConstants } from './constants';
// import { Request } from 'express';

// @Injectable()
// export class AuthGuard implements CanActivate {
//   constructor(private jwtService: JwtService) {}

//   async canActivate(context: ExecutionContext): Promise<boolean> {
//     const request = context.switchToHttp().getRequest();
//     const token = this.extractTokenFromHeader(request);
//     if (!token) {
//       throw new UnauthorizedException();
//     }
//     try {
//       const payload = await this.jwtService.verifyAsync(
//         token,
//         {
//           secret: 'my-secret-key',
//         }
//       );
//       // 💡 We're assigning the payload to the request object here
//       // so that we can access it in our route handlers
//       request['user'] = payload;
//     } catch {
//       throw new UnauthorizedException();
//     }
//     return true;
//   }

//   private extractTokenFromHeader(request: Request): string | undefined {
//     const [type, token] = request.headers.authorization?.split(' ') ?? [];
//     return type === 'Bearer' ? token : undefined;
//   }
// }
