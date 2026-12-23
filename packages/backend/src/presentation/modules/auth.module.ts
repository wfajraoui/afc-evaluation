import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { MongooseModule } from "@nestjs/mongoose";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { AuthController } from "../controllers/auth.controller";
import { AuthService } from "@/application/services/auth.service";
import {
  USER_REPOSITORY,
  UserRepository,
} from "@/domain/repositories/user.repository";
import {
  UserSchema,
  UserSchemaFactory,
} from "@/infrastructure/database/schemas/user.schema";
import { MongooseUserRepository } from "@/infrastructure/repositories/mongoose-user.repository";
import { JwtStrategy } from "@/infrastructure/strategies/jwt.strategy";

@Module({
  imports: [
    ConfigModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>("JWT_SECRET") || "dev-secret",
        signOptions: {
          expiresIn: configService.get<string>("JWT_EXPIRES_IN") || "1d",
        },
      }),
    }),
    MongooseModule.forFeature([
      { name: UserSchema.name, schema: UserSchemaFactory },
    ]),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy,
    {
      provide: USER_REPOSITORY,
      useClass: MongooseUserRepository,
    },
  ],
  exports: [JwtModule, USER_REPOSITORY],
})
export class AuthModule {}
