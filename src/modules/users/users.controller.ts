import { Controller, Get, Post, Body, Patch, Param, Delete, Put, ParseIntPipe, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('users')
@UseGuards(AuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Get("one")
  getOneUser(@Req() req: Request) {
    return this.usersService.getOneUser(req["user"]);
  }

  @Put()
  update(@Req() req: Request, @Body() body: UpdateUserDto) {
    const id = req["user"].id
    return this.usersService.update(id, body);
  }

  @Delete()
  delete(@Req() req: Request) {
    const id = req["user"].id
    return this.usersService.delete(id);
  }
}
