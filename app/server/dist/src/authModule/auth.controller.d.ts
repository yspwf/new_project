import { AuthService } from './auth.service';
import { LoginDto } from './dto/auth.dto';
import { Response } from '../dto/common.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginInfo: LoginDto): Promise<Response>;
    register(loginInfo: LoginDto): Promise<Response>;
    getProfile(req: any): any;
}
