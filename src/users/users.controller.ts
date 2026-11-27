import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { Roles } from '../auth/decorators';
import { UserRole } from './entities/user.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

 @Roles(UserRole.LANDLORD)
 @Post('tenants')
 createTenant(@Body() dto: CreateUserDto){
    return this.usersService.create(dto, UserRole.TENANT)
 }

}
