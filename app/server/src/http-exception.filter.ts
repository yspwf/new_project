// import { ExceptionFilter, Catch, ArgumentsHost, HttpException, UnauthorizedException } from '@nestjs/common';
// import { Response } from 'express';
// import { TokenExpiredError } from 'jsonwebtoken';
// // import { AuthError } from 'passport-jwt';

// @Catch()
// export class AllExceptionsFilter implements ExceptionFilter {
//   catch(exception: unknown, host: ArgumentsHost) {
//     const ctx = host.switchToHttp();
//     const response = ctx.getResponse<Response>();

//     // 处理 JWT 过期错误
//     if (exception instanceof TokenExpiredError) {
//       console.log('123123')
//       return response.status(401).json({
//         statusCode: 401,
//         message: 'Token 已过期，请重新登录',
//         error: 'Unauthorized',
//       });
//     }

//     // 处理其他 JWT 验证错误（如签名无效）
//     // if (exception instanceof AuthError) {
//     //   return response.status(401).json({
//     //     statusCode: 401,
//     //     message: '无效的 Token',
//     //     error: 'InvalidToken',
//     //   });
//     // }


//     // 处理 NestJS 自带的 UnauthorizedException
//     if (exception instanceof UnauthorizedException) {
//       console.log(exception)
//       return response.status(401).json({
//         statusCode: 401,
//         message: exception.message || '未授权访问',
//         error: 'Unauthorized',
//       });
//     }

//     // 处理其他 HTTP 异常
//     if (exception instanceof HttpException) {
//       console.log(exception)
//       return response.status(exception.getStatus()).json({
//         statusCode: exception.getStatus(),
//         message: exception.getResponse(),
//       });
//     }

//     // 处理未知错误
//     response.status(500).json({
//       statusCode: 500,
//       message: '服务器内部错误',
//     });
//   }
// }


// src/common/filters/auth-exception.filter.ts
import { ExceptionFilter, Catch, ArgumentsHost, UnauthorizedException, HttpException } from '@nestjs/common';
import { Response } from 'express';
import { TokenExpiredError, JsonWebTokenError } from 'jsonwebtoken';
// import { AuthError } from 'passport-jwt';

@Catch()
export class AuthExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    console.log(exception);

    // 处理 JWT 过期错误
    if (exception instanceof TokenExpiredError) {
      return response.status(401).json({
        statusCode: 401,
        message: 'Token 已过期，请重新登录', // 明确提示过期
        error: 'TokenExpired',
      });
    }


    if (exception instanceof JsonWebTokenError) {
      return response.status(401).json({
        statusCode: 401,
        message: '未授权访问',
        error: 'Unauthorized',
      });
    }


    // // 处理其他 JWT 验证错误（如签名无效）
    // if (exception instanceof AuthError) {
    //   return response.status(401).json({
    //     statusCode: 401,
    //     message: '无效的 Token',
    //     error: 'InvalidToken',
    //   });
    // }

    // 处理 NestJS 自带的 UnauthorizedException
    if (exception instanceof UnauthorizedException) {
      return response.status(401).json({
        statusCode: 401,
        message: exception.message || '未授权访问',
        error: 'Unauthorized',
      });
    }

    if (exception instanceof HttpException) {
      return response.status(500).json({
        statusCode: 500,
        message: exception.message || '服务器内部错误',
        error: 'httpError',
      });
    }


    response.status(500).json({
      statusCode: 500,
      message: '服务器内部错误',
    });
  }
}