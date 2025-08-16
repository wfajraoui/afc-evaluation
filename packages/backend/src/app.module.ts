import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ServeStaticModule } from "@nestjs/serve-static";
import { join } from "path";
import { DatabaseModule } from "./infrastructure/database/database.module";
import { FighterModule } from "./presentation/modules/fighter.module";
import { EvaluationModule } from "./presentation/modules/evaluation.module";
import { GradeModule } from "./presentation/modules/grade.module";
import { CompetitorModule } from "./presentation/modules/competitor.module";
import { WeightCategoryModule } from "./presentation/modules/weight-category.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, "..", "uploads"),
      serveRoot: "/uploads",
    }),
    DatabaseModule,
    FighterModule,
    EvaluationModule,
    GradeModule,
    CompetitorModule,
    WeightCategoryModule,
  ],
})
export class AppModule {}
