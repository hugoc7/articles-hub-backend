
import { IsString, IsInt, Min, IsEmail } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsInt()
  @Min(0)
  coffeeConsumption: number;
}

