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
    const request = context.switchToHttp().getRequest();
    const { method, headers } = request;
    const preview = headers["x-afc-preview"];
    if (preview !== undefined) {
      if (!user.owner || !["admin", "coach", "member"].includes(preview))
        throw new ForbiddenException();
      if (!["GET", "HEAD"].includes(method))
        throw new ForbiddenException("Aperçu en lecture seule");
      return { ...user, role: preview, owner: false, preview: true };
    }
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
