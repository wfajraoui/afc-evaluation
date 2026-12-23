import { Transform } from "class-transformer";
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsBoolean,
  IsDateString, IsMongoId, Matches, MaxLength,
} from "class-validator";
import { Gender } from "@/domain/entities/fighter.entity";

export class CreateFighterDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  @Matches(/\S/)
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  @Matches(/\S/)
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
  @Matches(/^(?:https?:\/\/\S+)?$/i)
  palmares?: string;

  @IsString()
  @IsNotEmpty()
  @IsMongoId()
  gradeId: string;

  @IsString()
  @IsNotEmpty()
  @IsMongoId()
  competitorId: string;

  @IsString()
  @IsNotEmpty()
  @IsMongoId()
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
