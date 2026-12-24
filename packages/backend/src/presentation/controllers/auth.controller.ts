import { ForbiddenException, SetMetadata } from "@nestjs/common";
import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { AuthService } from "@/application/services/auth.service";
import { Public } from "@/common/decorators/public.decorator";
import { LoginDto } from "../dtos/login.dto";
import { RegisterDto } from "../dtos/register.dto";

import { IsEmail, IsIn, IsMongoId } from "class-validator";

type Session = Request & { user: { userId: string; role: string } };

class TargetDto {
  @IsMongoId()
  id: string;
}

class RoleDto extends TargetDto {
  @IsIn(["member", "coach", "admin"])
  role: "member" | "coach" | "admin";
}

class InviteDto {
  @IsEmail()
  email: string;

  @IsIn(["member", "coach"])
  role: "member" | "coach";
}

@SetMetadata("afc:write", "account")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post("register")
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto.email, dto.password, dto.token);
  }

  @Get("team")
  team(@Req() req: Session) {
    if (req.user.role !== "admin") throw new ForbiddenException();
    return this.authService.team(req.user.userId);
  }

  @Post("role")
  changeRole(@Req() req: Session, @Body() dto: RoleDto) {
    return this.authService.changeRole(req.user.userId, dto.id, dto.role);
  }

  @Post("revoke")
  revoke(@Req() req: Session, @Body() dto: TargetDto) {
    return this.authService.revoke(req.user.userId, dto.id);
  }

  @Post("invitations")
  invite(
    @Req() req: Request & { user: { userId: string } },
    @Body() dto: InviteDto,
  ) {
    return this.authService.invite(req.user.userId, dto.email, dto.role);
  }

  @Public()
  @Post("login")
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto.email, dto.password);
  }

  @Get("me")
  me(@Req() req: Request & { user?: { userId: string; email: string } }) {
    return req.user;
  }
}
