"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const jsonwebtoken_1 = require("jsonwebtoken");
let AuthExceptionFilter = class AuthExceptionFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        console.log(exception);
        if (exception instanceof jsonwebtoken_1.TokenExpiredError) {
            return response.status(401).json({
                statusCode: 401,
                message: 'Token 已过期，请重新登录',
                error: 'TokenExpired',
            });
        }
        if (exception instanceof jsonwebtoken_1.JsonWebTokenError) {
            return response.status(401).json({
                statusCode: 401,
                message: '未授权访问',
                error: 'Unauthorized',
            });
        }
        if (exception instanceof common_1.UnauthorizedException) {
            return response.status(401).json({
                statusCode: 401,
                message: exception.message || '未授权访问',
                error: 'Unauthorized',
            });
        }
        if (exception instanceof common_1.HttpException) {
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
};
AuthExceptionFilter = __decorate([
    (0, common_1.Catch)()
], AuthExceptionFilter);
exports.AuthExceptionFilter = AuthExceptionFilter;
//# sourceMappingURL=http-exception.filter.js.map