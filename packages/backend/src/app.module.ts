import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import { APP_FILTER, APP_GUARD } from "@nestjs/core";

import { DatabaseModule } from "./infrastructure/database/database.module";
import { FighterModule } from "./presentation/modules/fighter.module";
import { EvaluationModule } from "./presentation/modules/evaluation.module";
import { GradeModule } from "./presentation/modules/grade.module";
import { CompetitorModule } from "./presentation/modules/competitor.module";
import { WeightCategoryModule } from "./presentation/modules/weight-category.module";
import { DomainExceptionFilter } from "./infrastructure/filters/domain-exception.filter";
import { AuthModule } from "./presentation/modules/auth.module";
import { JwtAuthGuard } from "./infrastructure/guards/jwt-auth.guard";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    FighterModule,
    EvaluationModule,
    GradeModule,
    CompetitorModule,
    WeightCategoryModule,
    AuthModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: DomainExceptionFilter,
    },
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
