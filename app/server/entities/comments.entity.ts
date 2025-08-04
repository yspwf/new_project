import { Column, Entity } from 'typeorm'
import { BaseEntity } from './base.entity'; 

@Entity('comments')
export class Comments extends BaseEntity{
 
  @Column({ type: 'int', comment: '用户ID（关联users表）' })
  userId: number
 
  @Column({ type: 'int', comment: '任务ID（关联tasks表)' })
  taskId: number
 
  @Column({ type: 'varchar', comment: '评论'})
  message: string

  @Column({ type: 'int', comment: '父ID' })
  parentId: number
}