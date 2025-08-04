import { ConfigService } from "@nestjs/config";
export declare class CryptoService {
    private readonly config;
    constructor(config: ConfigService);
    createPassword(password: string): Promise<string>;
    checkPassword(password: string, hash_password: string): Promise<boolean>;
}
