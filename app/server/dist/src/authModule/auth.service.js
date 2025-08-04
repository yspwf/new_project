"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const user_service_1 = require("../userModule/user.service");
const crypto_service_1 = require("../userModule/crypto.service");
let AuthService = class AuthService {
    constructor(jwtService, userService, cryptoService) {
        this.jwtService = jwtService;
        this.userService = userService;
        this.cryptoService = cryptoService;
    }
    async validateUser({ username, password }) {
        const userInfo = await this.userService.findUserByName(username);
        if (!userInfo) {
            throw new common_1.HttpException('账号不正确', 500);
        }
        const comparePwd = await this.cryptoService.checkPassword(password, userInfo === null || userInfo === void 0 ? void 0 : userInfo.password);
        if (!comparePwd) {
            throw new common_1.HttpException('密码不正确', 500);
        }
        return { id: userInfo.id, username: userInfo.username };
    }
    async createToken(user) {
        const payload = { username: user.username, sub: user.id };
        return {
            code: 200,
            message: '登录成功',
            data: { access_token: this.jwtService.sign(payload) }
        };
    }
    async register({ username, password }) {
        const userInfo = await this.userService.findUserByName(username);
        if (userInfo) {
            throw new common_1.HttpException('用户已经注册', 500);
        }
        try {
            const createResult = await this.userService.create({ username, password });
            if (createResult) {
                return {
                    code: 200,
                    message: '注册成功'
                };
            }
            return {
                code: 200,
                message: '注册失败'
            };
        }
        catch (err) {
            throw new common_1.HttpException(err.message, 500);
        }
    }
};
AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        user_service_1.UserService,
        crypto_service_1.CryptoService])
], AuthService);
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map