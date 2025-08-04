import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';
// import { AuthGuard } from './jwt-auth.guard';
import { ConfigService } from "@nestjs/config";
import { UserModule } from "../userModule/user.module";

@Module({
  imports:[
    UserModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: async (config: ConfigService)=>{
      return {
          secret: config.get<string>('JWT_SECRET', 'my-secret-key'), 
          signOptions: { 
            algorithm: 'HS256',
            // expiresIn: '24h',
            expiresIn: '1h',
          },
        }
      }
    })
    // JwtModule.register({
    //   secret: 'my-secret-key', // 实际项目应放在 .env 文件
    //   signOptions: { expiresIn: '1h' },
    // })
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService, JwtStrategy]
})
export class AuthModule{}
