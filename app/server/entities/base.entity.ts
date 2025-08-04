import { Column,CreateDateColumn, PrimaryColumn, PrimaryGeneratedColumn, } from 'typeorm'

export class BaseEntity {
  //自增长主键
  @PrimaryGeneratedColumn()
  @Column({ type: 'bigint', comment: '主键' })
  @PrimaryColumn()
  id: number
 
  @Column({ type: 'datetime', comment: '创建时间', default: 'now()' })
  @CreateDateColumn()
  createdTime: Date
 
  @Column({ type: 'datetime', comment: '更新时间', default: 'now()' })
  @CreateDateColumn()
  updatedTime?: Date
  
}