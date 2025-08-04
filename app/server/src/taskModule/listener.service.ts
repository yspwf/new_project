import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from '../../entities/task.entity';

@Injectable()
export class ListenerService {

  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ){}

  @OnEvent('eventChangeParentStatus')
  async handleEvent(data: any) {
    console.log('Received data:', data);
    const allChildResult = await this.taskRepository.find({
      where: {
        parentId: data.pid
      }
    });
    if(allChildResult.every(item => item.status==3)){
      await this.taskRepository.update(
        {
          id: data.pid
        },
        {status:3}
      )
    }
  }
}
