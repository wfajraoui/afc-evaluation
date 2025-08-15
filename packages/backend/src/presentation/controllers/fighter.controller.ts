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
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname } from "path";
import { v4 as uuidv4 } from "uuid";
import { CreateFighterDto } from "@/application/dtos/create-fighter.dto";
import { UpdateFighterDto } from "@/application/dtos/update-fighter.dto";
import {
  CreateFighterUseCase,
  GetFightersUseCase,
  GetFighterByIdUseCase,
  UpdateFighterUseCase,
  DeleteFighterUseCase,
} from "@/application/use-cases/fighter";

@Controller("fighters")
export class FighterController {
  constructor(
    private readonly createFighterUseCase: CreateFighterUseCase,
    private readonly getFightersUseCase: GetFightersUseCase,
    private readonly getFighterByIdUseCase: GetFighterByIdUseCase,
    private readonly updateFighterUseCase: UpdateFighterUseCase,
    private readonly deleteFighterUseCase: DeleteFighterUseCase,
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
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const photoUrl = file ? `/uploads/fighters/${file.filename}` : undefined;
    return this.createFighterUseCase.execute(createFighterDto, photoUrl);
  }

  @Get()
  findAll() {
    return this.getFightersUseCase.execute();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.getFighterByIdUseCase.execute(id);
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
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const photoUrl = file ? `/uploads/fighters/${file.filename}` : undefined;
    return this.updateFighterUseCase.execute(id, updateFighterDto, photoUrl);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.deleteFighterUseCase.execute(id);
  }
}
