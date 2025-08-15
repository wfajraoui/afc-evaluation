import { IsString, IsNotEmpty } from 'class-validator';

export class CreateCompetitorDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}