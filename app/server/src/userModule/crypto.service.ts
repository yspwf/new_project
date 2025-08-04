import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as crypto from "crypto";
 
@Injectable()
export class CryptoService {
 
    constructor(
        private readonly config: ConfigService,
    ){}
 
    //加密
    async createPassword(password: string): Promise<string> {
        const hmac = crypto.createHmac('sha256', this.config.get<string>('SECRET', '1345'));
        hmac.update(password);
        return hmac.digest('hex');
    }
 
    //验证密码
    async checkPassword(password: string, hash_password: string): Promise<boolean> {
        password = await this.createPassword(password);
        return password === hash_password;
    }
}