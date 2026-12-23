import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { AuthGuard } from "@nestjs/passport";
import { IS_PUBLIC_KEY } from "@/common/decorators/public.decorator";

@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {
  constructor(private readonly reflector: Reflector) {
    super();
  }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }
    return super.canActivate(context);
  }

  handleRequest(err: any, user: any, _info: any, context: ExecutionContext) {
    if (err || !user) {
      throw err || new UnauthorizedException();
    }
    const method = context.switchToHttp().getRequest().method;
    const policy = this.reflector.get<string>("afc:write", context.getClass());
    // Account mutations check the caller and target inside AuthService.
    if (policy !== "account" && !["GET", "HEAD"].includes(method)) {
      if (
        user.role !== "admin" &&
        !(policy === "coach" && user.role === "coach")
      )
        throw new ForbiddenException();
    }
    return user;
  }
}
