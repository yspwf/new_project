import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database.module';
import { UserModule } from './userModule/user.module';
import { TaskModule } from './taskModule/task.module';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { AuthModule } from './authModule/auth.module';
import { APP_FILTER } from '@nestjs/core';
import { AuthExceptionFilter } from './http-exception.filter';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { FocusModule } from './focusModule/focus.module';
import { CommentsModule } from './commentsModule/comments.module';

@Module({
  imports: [
    EventEmitterModule.forRoot(),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    UserModule,
    TaskModule,
    AuthModule,
    FocusModule,
    CommentsModule
  ],
  controllers: [AppController],
  providers: [
    AppService, 
    {
      provide: APP_FILTER,
      useClass: AuthExceptionFilter,
    }
  ],
})
export class AppModule {}
