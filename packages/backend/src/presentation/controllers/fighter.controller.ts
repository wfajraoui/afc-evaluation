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
import { CreateFighterDto } from "@/application/dtos/create-fighter.dto";
import { UpdateFighterDto } from "@/application/dtos/update-fighter.dto";
import {
  CreateFighterUseCase,
  GetFighterByIdUseCase,
  UpdateFighterUseCase,
  DeleteFighterUseCase,
} from "@/application/use-cases/fighter";
import { SearchFightersUseCase } from "@/application/use-cases/fighter/search-fighters.use-case";
import { buildFileUrl } from "@/common/utils/url.utils";

@Controller("fighters")
export class FighterController {
  constructor(
    @Inject(FIGHTER_REPOSITORY)
    private readonly fighterRepository: FighterRepository,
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
    const createFighterUseCase = new CreateFighterUseCase(
      this.fighterRepository,
    );
    return createFighterUseCase.execute(createFighterDto, photoUrl);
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
    const updateFighterUseCase = new UpdateFighterUseCase(
      this.fighterRepository,
    );
    return updateFighterUseCase.execute(id, updateFighterDto, photoUrl);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    const deleteFighterUseCase = new DeleteFighterUseCase(
      this.fighterRepository,
    );
    return deleteFighterUseCase.execute(id);
  }
}
