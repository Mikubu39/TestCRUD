import { IsString, MinLength, MaxLength, IsOptional, IsIn } from 'class-validator';
import { UserRole } from '../../common/enum/user.enums';

export class CreateUserDto {
  @IsString()
  readonly username: string;

  @IsString()
  @MinLength(6)
  @MaxLength(128)
  readonly password: string;

  @IsOptional()
  @IsIn([UserRole.USER, UserRole.ADMIN])
  readonly role?: UserRole;
}
