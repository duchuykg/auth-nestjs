import {
  IsString,
  IsEmail,
  MinLength,
  IsOptional,
  IsBoolean,
} from 'class-validator';

export class CreateUserCommand {
  @IsString()
  name: string;

  @IsString()
  username: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsOptional()
  @IsString()
  signature?: string;

  @IsOptional()
  @IsString()
  aboutMe?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsBoolean()
  isAdmin?: boolean = false;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean = true;

  constructor(partial: Partial<CreateUserCommand>) {
    Object.assign(this, partial);

    if (this.isAdmin === undefined) this.isAdmin = false;
    if (this.isActive === undefined) this.isActive = true;
  }
}
