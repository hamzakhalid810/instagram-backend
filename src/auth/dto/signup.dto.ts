import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MinLength,
} from 'class-validator';

export class SignupDto {
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsOptional()
  lastName?: string;

  @IsString()
  @Length(3, 20)
  userName: string;

  @IsOptional()
  @IsString()
  @Length(11, 15)
  mobileNumber?: string;

  @IsNotEmpty()
  @MinLength(6)
  password: string;
}
