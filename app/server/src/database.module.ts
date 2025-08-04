import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import * as path from 'path';


@Module({
  imports: [
    // TypeOrmModule.forRootAsync({
    //   inject: [ConfigService],
    //   useFactory: (configService: ConfigService) => ({
    //     type: configService.get<string>('DB_TYPE', 'mysql'),
    //     // type: configService.get<string>('DB_TYPE', 'mysql'),
    //     host: configService.get<string>('DB_HOST', 'localhost'),
    //     port: configService.get<number>('DB_PORT', 3306),
    //     username: configService.get<string>('DB_USERNAME', 'root'),
    //     password: configService.get<string>('DB_PASSWORD', '123456'),
    //     database: configService.get<string>('DB_NAME', 'login_nest'),
    //     entities: [path.join(__dirname, '/**/*.entity{.ts,.js}')],
    //     synchronize: configService.get<boolean>('DB_SYNCHRONIZE', false),
    //     logging: configService.get<boolean>('DB_LOG', true),
    //     autoLoadEntities: true,
    //   }),
    // }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
          return {
            type: 'mysql',
            host: config.get<string>('DB_HOST'),
            port: config.get<number>('DB_PORT'),
            username: config.get<string>('DB_USERNAME'),
            password: config.get<string>('DB_PASSWORD'),
            database: config.get<string>('DB_NAME'),
            entities: [__dirname + '/**/*.entity{.ts,.js}'],
            charset: 'utf8mb4',
            autoLoadEntities: true,
            // 生产环境中禁止开启，应该使用数据迁移
            synchronize: true,
            logging: true,//开启日志
            //解决时间时区问题
            extra: { timezone: 'Asia/Shanghai' }
          };
      },
      
      // useFactory: (configService: ConfigService) => ({
      //   type: configService.get<string>('DB_TYPE', 'mysql'),
      //   host: configService.get<string>('DB_HOST', 'localhost'),
      //   port: configService.get<number>('DB_PORT', 3306),
      //   username: configService.get<string>('DB_USERNAME', 'root'),
      //   password: configService.get<string>('DB_PASSWORD', '123456'),
      //   database: configService.get<string>('DB_NAME', 'login_nest'),
      //   entities: [path.join(__dirname, '../../common/entities/*.entity{.ts,.js}')],
      //   synchronize: configService.get<boolean>('DB_SYNCHRONIZE', false),
      //   logging: configService.get<boolean>('DB_LOG', true),
      //   autoLoadEntities: true,
      // }),
    })
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}