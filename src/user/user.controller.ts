import { Controller, Post, Body, Get, Param, Patch, Delete, Req } from '@nestjs/common';
import { Roles } from '../auth/role.decorator';
import { UsersService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserRole } from 'src/common/enum/user.enums';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  async register(@Body() dto: CreateUserDto) {
    const user = await this.usersService.create(dto);
    const { password, ...rest } = user.toObject();
    return rest;
  }

  @Get()
  async findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.usersService.findById(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.update(id, dto);
  }

 
  @Delete(':id')
  @Roles(UserRole.ADMIN) 
  async deleteUser(@Param('id') id: string) {
    return this.usersService.remove(id);
  }

  @Delete('me')
  @Roles(UserRole.USER, UserRole.ADMIN) 
  async deleteMe(@Req() req) {
    return this.usersService.remove(req.user.id);
  }
}
