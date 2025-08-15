import { Transform } from "class-transformer";
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsBoolean,
  IsDateString,
} from "class-validator";
import { Gender } from "@/domain/entities/fighter.entity";

export class CreateFighterDto {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsDateString()
  birthDate: string;

  @IsString()
  @IsOptional()
  photoUrl?: string;

  @IsEnum(Gender)
  gender: Gender;

  @IsString()
  @IsOptional()
  palmares?: string;

  @IsString()
  @IsNotEmpty()
  gradeId: string;

  @IsString()
  @IsNotEmpty()
  competitorId: string;

  @IsString()
  @IsNotEmpty()
  weightCategoryId: string;

  @IsBoolean()
  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value === "string") {
      return value.toLowerCase() === "true";
    }
    return value;
  })
  documentsUpToDate?: boolean;
}
