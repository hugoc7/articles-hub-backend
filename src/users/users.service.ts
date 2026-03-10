import { Injectable } from '@nestjs/common';
import { User } from './user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class UsersService {

  constructor(@InjectModel(User.name) private UserModel: Model<User>) {}

  public async create(email: string, password: string, coffeeConsumption: number): Promise<User> {

    return this.UserModel.create({ email, password, coffeeConsumption});
  }

  public async findOne(email: string) {
    return this.UserModel.findOne({ email });
  }

  public async getAll()
  {
    const users = await this.UserModel.find()
    return users.map((user) => { 
      return {
        email: user.email,
        coffeeConsumption: user.coffeeConsumption
      }
    });
  } 
}
