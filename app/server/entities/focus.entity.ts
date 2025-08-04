import { Column, Entity } from 'typeorm'
import { BaseEntity } from './base.entity'; 

@Entity('user_tasks')
export class UserTasks extends BaseEntity{
 
  @Column({ type: 'int', comment: '用户ID（关联users表）' })
  userId: number
 
  @Column({ type: 'int', comment: '任务ID（关联tasks表)' })
  taskId: number
 
  @Column({ type: 'int', comment: '关联类型：1-创建人，2-负责人，3-抄送人', nullable: true })
  relationType: number
}