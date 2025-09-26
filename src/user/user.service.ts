import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async create(dto: CreateUserDto): Promise<UserDocument> {
  const exists = await this.userModel.findOne({ username: dto.username }).exec();
  if (exists) throw new ConflictException('Username already exists');
  const created = new this.userModel(dto);
  return created.save();
 }

  async findAll(): Promise<User[]> {
    return this.userModel.find().select('-password').exec();
  }

  async findById(id: string): Promise<User> {
    const u = await this.userModel.findById(id).select('-password').exec();
    if (!u) throw new NotFoundException('User not found');
    return u;
  }

  async findByUsername(username: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ username }).exec();
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    const u = await this.userModel.findByIdAndUpdate(id, dto, { new: true }).select('-password').exec();
    if (!u) throw new NotFoundException('User not found');
    return u;
  }

  async remove(id: string): Promise<void> {
    const r = await this.userModel.findByIdAndDelete(id).exec();
    if (!r) throw new NotFoundException('User not found');
    return;
  }
}
