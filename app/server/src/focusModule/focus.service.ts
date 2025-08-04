import { Injectable } from '@nestjs/common'
import { Repository, In } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserTasks } from '../../entities/focus.entity';
import { Task } from '../../entities/task.entity';

@Injectable()
export class FocusService{

  constructor(
    @InjectRepository(UserTasks)
    private readonly userTasksRepository: Repository<UserTasks>,

    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>
  ){}


  async focus(userId:number, taskId:number){
    return await this.userTasksRepository.save({userId, taskId, relationType:1})
  }


  async findSelfAll(userId:number, page:number = 1, limit:number = 10):Promise<any> {
    const skip = (page - 1) * limit;
    
    // 执行分页查询
    const [follows, total] = await this.userTasksRepository.findAndCount({
      skip,
      take: limit,
      where: {
        userId
      },
      // // 可选：添加排序
      order: {
        id: "DESC" // 按创建时间降序排列
      }
    });

    const taskIds = follows.map(task => task.taskId);
    const tasks = await this.taskRepository.find({
      where: {id: In([...taskIds]) }
    });
    // console.log(res);
    return {
      data: tasks,
      pagination: {
        total, // 总记录数
        page,  // 当前页码
        limit, // 每页条数
        totalPages: Math.ceil(total / limit) // 总页数
      }
    }
  }


}


