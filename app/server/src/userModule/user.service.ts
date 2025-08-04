import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CryptoService } from './crypto.service';
 
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly cryptoService: CryptoService
  ) {}
 
  async create(createUserDto: CreateUserDto):Promise<boolean> {
    createUserDto.password = await this.cryptoService.createPassword(createUserDto.password);
    try {
      await this.userRepository.save({ ...createUserDto })
      return true;
    } catch (error) {
      throw new HttpException({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        error: 'This is a service error message',
      }, HttpStatus.INTERNAL_SERVER_ERROR, {
        cause: error
      });
    }
  }
 
  findAll() {
    return this.userRepository.find()
  }
 
  async findOne(id: number): Promise<User | null> {
    return await this.userRepository.findOneBy({ id });
  }
 
  async update(id: number, updateUserDto: UpdateUserDto) {
    let model = await this.userRepository.findOneBy({ id }) as User;
    model.email = updateUserDto.email;
    return await this.userRepository.update(id, model);
  }
 
  async remove(id: number) {
    let model = await this.userRepository.findOneBy({ id }) as User;
    return await this.userRepository.update(id, model);
  }

  async findUserByName(username: string):Promise<User | null>{
    return await this.userRepository.findOneBy({ username });
  }
}