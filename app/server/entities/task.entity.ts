import { Column,CreateDateColumn, Entity, PrimaryColumn, PrimaryGeneratedColumn, } from 'typeorm'
import { BaseEntity } from './base.entity';

@Entity('tasks')
export class Task extends BaseEntity{
  
  @Column({ type: 'varchar', length: 100, comment: '任务标题' })
  title: string

  @Column({ type: 'varchar', length: 250, comment: '任务描述' })
  description: string

  @Column({ type: 'tinyint', comment: '任务状态：0-待处理，1-进行中，2-已完成，3-已取消' })
  status: number

  @Column({ type: 'tinyint', comment: '优先级：0-低，1-中，2-高' })
  priority: number

  @Column({ type: 'int', comment: '负责人ID（关联用户表)' })
  assigneeId: number

  @Column({ type: 'int', comment: '父ID' })
  parentId: number

  @Column({ type: 'int', comment: '创建人ID（关联用户表）' })
  creatorId: number

  @Column({ type: 'datetime', comment: '截止时间', default: null  })
  dueTime: Date

  @Column({ type: 'datetime', comment: '完成时间', default: null })
  completedTime: Date
 
  @Column({ type: 'datetime', comment: '删除时间', default: 'now()' })
  @CreateDateColumn()
  deletedTime: Date
}