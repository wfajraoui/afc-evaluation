import { SetMetadata } from "@nestjs/common";
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
  Inject,
  Query,
  Req,
} from "@nestjs/common";
import { Request } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname } from "path";
import { v4 as uuidv4 } from "uuid";
import {
  FIGHTER_REPOSITORY,
  FighterRepository,
} from "@/domain/repositories/fighter.repository";
import {
  GRADE_REPOSITORY,
  GradeRepository,
} from "@/domain/repositories/grade.repository";
import {
  COMPETITOR_REPOSITORY,
  CompetitorRepository,
} from "@/domain/repositories/competitor.repository";
import {
  WEIGHT_CATEGORY_REPOSITORY,
  WeightCategoryRepository,
} from "@/domain/repositories/weight-category.repository";
import { CreateFighterDto } from "@/presentation/dtos/create-fighter.dto";
import { UpdateFighterDto } from "@/presentation/dtos/update-fighter.dto";
import {
  CreateFighterCommand,
  UpdateFighterCommand,
} from "@/application/commands/fighter";
import {
  CreateFighterUseCase,
  GetFighterByIdUseCase,
  UpdateFighterUseCase,
  DeleteFighterUseCase,
} from "@/application/use-cases/fighter";
import { SearchFightersUseCase } from "@/application/use-cases/fighter/search-fighters.use-case";
import { buildFileUrl } from "@/common/utils/url.utils";

@SetMetadata("afc:write", "coach")
@Controller("fighters")
export class FighterController {
  constructor(
    @Inject(FIGHTER_REPOSITORY)
    private readonly fighterRepository: FighterRepository,
    @Inject(GRADE_REPOSITORY)
    private readonly gradeRepository: GradeRepository,
    @Inject(COMPETITOR_REPOSITORY)
    private readonly competitorRepository: CompetitorRepository,
    @Inject(WEIGHT_CATEGORY_REPOSITORY)
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  @Post()
  @UseInterceptors(
    FileInterceptor("photo", {
      storage: diskStorage({
        destination: "./uploads/fighters",
        filename: (req, file, cb) => {
          const filename = `${uuidv4()}${extname(file.originalname)}`;
          cb(null, filename);
        },
      }),
    }),
  )
  async create(
    @Body() createFighterDto: CreateFighterDto,
    @Req() req: Request,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const photoUrl = file
      ? buildFileUrl(`/uploads/fighters/${file.filename}`, baseUrl)
      : undefined;

    const command: CreateFighterCommand = {
      firstName: createFighterDto.firstName,
      lastName: createFighterDto.lastName,
      birthDate: new Date(createFighterDto.birthDate),
      photoUrl,
      gender: createFighterDto.gender,
      palmares: createFighterDto.palmares,
      gradeId: createFighterDto.gradeId,
      competitorId: createFighterDto.competitorId,
      weightCategoryId: createFighterDto.weightCategoryId,
      documentsUpToDate: createFighterDto.documentsUpToDate,
    };

    const createFighterUseCase = new CreateFighterUseCase(
      this.fighterRepository,
      this.gradeRepository,
      this.competitorRepository,
      this.weightCategoryRepository,
    );
    return createFighterUseCase.execute(command);
  }

  @Get()
  findAll(
    @Query("search") keyword?: string,
    @Query("page") page?: number,
    @Query("limit") limit?: number,
  ) {
    const paginationOptions = {
      page: page || 1,
      limit: limit || 10,
      skip: ((page || 1) - 1) * (limit || 10),
    };

    const searchFightersUseCase = new SearchFightersUseCase(
      this.fighterRepository,
    );
    return searchFightersUseCase.execute(paginationOptions, keyword);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    const getFighterByIdUseCase = new GetFighterByIdUseCase(
      this.fighterRepository,
    );
    return getFighterByIdUseCase.execute(id);
  }

  @Patch(":id")
  @UseInterceptors(
    FileInterceptor("photo", {
      storage: diskStorage({
        destination: "./uploads/fighters",
        filename: (req, file, cb) => {
          const filename = `${uuidv4()}${extname(file.originalname)}`;
          cb(null, filename);
        },
      }),
    }),
  )
  async update(
    @Param("id") id: string,
    @Body() updateFighterDto: UpdateFighterDto,
    @Req() req: Request,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const photoUrl = file
      ? buildFileUrl(`/uploads/fighters/${file.filename}`, baseUrl)
      : undefined;

    const command: UpdateFighterCommand = {
      ...(updateFighterDto.firstName && {
        firstName: updateFighterDto.firstName,
      }),
      ...(updateFighterDto.lastName && { lastName: updateFighterDto.lastName }),
      ...(updateFighterDto.birthDate && {
        birthDate: new Date(updateFighterDto.birthDate),
      }),
      ...(photoUrl && { photoUrl }),
      ...(updateFighterDto.gender && { gender: updateFighterDto.gender }),
      ...(updateFighterDto.palmares !== undefined && {
        palmares: updateFighterDto.palmares,
      }),
      ...(updateFighterDto.gradeId && { gradeId: updateFighterDto.gradeId }),
      ...(updateFighterDto.competitorId && {
        competitorId: updateFighterDto.competitorId,
      }),
      ...(updateFighterDto.weightCategoryId && {
        weightCategoryId: updateFighterDto.weightCategoryId,
      }),
      ...(updateFighterDto.documentsUpToDate !== undefined && {
        documentsUpToDate: updateFighterDto.documentsUpToDate,
      }),
    };

    const updateFighterUseCase = new UpdateFighterUseCase(
      this.fighterRepository,
      this.gradeRepository,
      this.competitorRepository,
      this.weightCategoryRepository,
    );
    return updateFighterUseCase.execute(id, command);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    const deleteFighterUseCase = new DeleteFighterUseCase(
      this.fighterRepository,
    );
    return deleteFighterUseCase.execute(id);
  }
}
