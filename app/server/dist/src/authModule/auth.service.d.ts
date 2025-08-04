import { JwtService } from '@nestjs/jwt';
import { LoginDto, UserInfo } from './dto/auth.dto';
import { Response } from '../dto/common.dto';
import { UserService } from '../userModule/user.service';
import { CryptoService } from '../userModule/crypto.service';
export declare class AuthService {
    private readonly jwtService;
    private readonly userService;
    private readonly cryptoService;
    constructor(jwtService: JwtService, userService: UserService, cryptoService: CryptoService);
    validateUser({ username, password }: LoginDto): Promise<Partial<UserInfo>>;
    createToken(user: any): Promise<Response>;
    register({ username, password }: LoginDto): Promise<Response>;
}
