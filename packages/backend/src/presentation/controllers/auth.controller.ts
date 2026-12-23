import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { Request } from "express";
import { AuthService } from "@/application/services/auth.service";
import { Public } from "@/common/decorators/public.decorator";
import { LoginDto } from "../dtos/login.dto";
import { RegisterDto } from "../dtos/register.dto";
import { JwtAuthGuard } from "@/infrastructure/guards/jwt-auth.guard";

import { IsEmail, IsIn } from "class-validator";

class InviteDto {
  @IsEmail()
  email: string;

  @IsIn(["member", "coach"])
  role: "member" | "coach";
}

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post("register")
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto.email, dto.password, dto.token);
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

  @UseGuards(JwtAuthGuard)
  @Get("me")
  me(@Req() req: Request & { user?: { userId: string; email: string } }) {
    return this.authService.profile(req.user.userId);
  }
}
