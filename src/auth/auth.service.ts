
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../user/user.service';
import { UserRole } from 'src/common/enum/user.enums';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string) {
    const user = await this.userService.findByUsername(username);
    if (!user) throw new UnauthorizedException('User not found');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Wrong password');

    return user;
  }


async login(user: any) {
  const payload = { sub: user._id.toString(), username: user.username, role: user.role };
  return {
    access_token: this.jwtService.sign(payload),
  };
}


  async register(username: string, password: string, role: UserRole = UserRole.USER) {
    const hashed = await bcrypt.hash(password, 10);
    return this.userService.create({
      username,
      password: hashed,
      role,
    });
  }
}
