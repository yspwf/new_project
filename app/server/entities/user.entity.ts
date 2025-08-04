import { Column,CreateDateColumn, Entity, PrimaryColumn, PrimaryGeneratedColumn, } from 'typeorm'
import { BaseEntity } from './base.entity'; 

@Entity('users')
export class User extends BaseEntity{
  
  @Column({ type: 'varchar', length: 100, comment: '账号' })
  username: string
 
  @Column({ type: 'varchar', length: 100, comment: '密码' })
  password: string
 
  @Column({ type: 'varchar', length: 100, comment: '邮箱', nullable: true })
  email?: string
}