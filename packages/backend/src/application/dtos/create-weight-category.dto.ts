import { IsString, IsNotEmpty } from 'class-validator';

export class CreateWeightCategoryDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}