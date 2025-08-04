import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
import { CryptoService } from './crypto.service';
export declare class UserService {
    private readonly userRepository;
    private readonly cryptoService;
    constructor(userRepository: Repository<User>, cryptoService: CryptoService);
    create(createUserDto: CreateUserDto): Promise<boolean>;
    findAll(): Promise<User[]>;
    findOne(id: number): Promise<User | null>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").UpdateResult>;
    findUserByName(username: string): Promise<User | null>;
}
