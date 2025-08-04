import { Module } from '@nestjs/common';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';
import { Task } from '../../entities/task.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../authModule/auth.module';
import { JwtService } from '@nestjs/jwt';
import { ListenerService } from './listener.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Task]),
    AuthModule
  ],
  controllers: [TaskController],
  providers: [TaskService, JwtService, ListenerService],
  exports: [JwtService]
})
export class TaskModule {}
