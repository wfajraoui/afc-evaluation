import { Matches, IsEmail, IsString, MinLength } from "class-validator";

export class RegisterDto {
  @Matches(/^[a-f0-9]{64}$/)
  token: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;
}
