import { Module } from '@nestjs/common';
import { FocusController } from './focus.controller';
import { FocusService } from './focus.service';
import { UserTasks } from '../../entities/focus.entity';
import { Task } from '../../entities/task.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserTasks, Task]),
  ],
  controllers: [FocusController],
  providers: [FocusService, JwtService],
  exports: [JwtService]
})
export class FocusModule {}
