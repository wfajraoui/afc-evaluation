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
} from "@nestjs/common";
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
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const photoUrl = file ? `/uploads/fighters/${file.filename}` : undefined;
    return this.fighterRepository.create({
      ...createFighterDto,
      birthDate: new Date(createFighterDto.birthDate),
      photoUrl,
      documentsUpToDate: createFighterDto.documentsUpToDate || false,
    });
  }

  @Get()
  findAll() {
    return this.fighterRepository.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.fighterRepository.findById(id);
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
    const updateData: any = { ...updateFighterDto };

    if (updateFighterDto.birthDate) {
      updateData.birthDate = new Date(updateFighterDto.birthDate);
    }

    if (photoUrl) {
      updateData.photoUrl = photoUrl;
    }

    return this.fighterRepository.update(id, updateData);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.fighterRepository.delete(id);
  }
}
