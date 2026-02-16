import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Put, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { TokenGuard } from 'src/common/guards/token.guards';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { RolesGuard } from 'src/common/guards/role.guards';
import { Roles } from 'src/common/decorators/roles';
import { UserRole } from '@prisma/client';

@Controller('users')
@UseGuards(TokenGuard, RolesGuard)
@ApiBearerAuth()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiOperation({summary: `${UserRole.SUPERADMIN}, ${UserRole.ADMIN}`})
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  @Post("admin")
  create(@Body() payload: CreateUserDto) {
    return this.usersService.create(payload);
  }


  @ApiOperation({summary: `${UserRole.SUPERADMIN}, ${UserRole.ADMIN}`})
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  @Get("all")
  findAll() {
    return this.usersService.findAll();
  }


  
  @ApiOperation({summary: `${UserRole.SUPERADMIN}, ${UserRole.ADMIN}`})
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }


  @ApiOperation({summary: `${UserRole.SUPERADMIN}, ${UserRole.ADMIN}`})
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() payload: UpdateUserDto) {
    return this.usersService.update(id, payload);
  }



  @ApiOperation({summary: `${UserRole.SUPERADMIN}, ${UserRole.ADMIN}`})
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.delete(id);
  }
}
