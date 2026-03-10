import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('create')
  async create(@Body() createUserDto: CreateUserDto) {
    await this.usersService.create(createUserDto.email, createUserDto.password, createUserDto.coffeeConsumption);
    return {success: true};
  }

  @Get()
  async get() {
    const users = await this.usersService.getAll();
    return {
      success: true,
      users
    };
  }
}
