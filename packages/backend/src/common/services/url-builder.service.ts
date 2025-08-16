import { Global, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Global()
@Injectable()
export class UrlBuilderService {
  constructor(private configService: ConfigService) {}

  buildFileUrl(relativePath: string): string {
    if (!relativePath) return relativePath;
    if (relativePath.startsWith("http")) return relativePath;

    const port = this.configService.get<number>("PORT") || 3001;
    const host = this.configService.get<string>("HOST") || "localhost";
    const protocol = this.configService.get<string>("PROTOCOL") || "http";

    return `${protocol}://${host}:${port}${relativePath}`;
  }
}
