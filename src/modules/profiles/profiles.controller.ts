import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
  ParseIntPipe,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles';
import { Role } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/token.guard';
import { RoleGuard } from 'src/common/guards/role.guard';

@Controller('profiles')
@UseGuards(AuthGuard, RoleGuard)
@ApiBearerAuth()
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}
  
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN},${Role.USER}` })
  @Roles(Role.USER, Role.ADMIN, Role.SUPERADMIN)
  @Post()
  create(
    @Body() payload: CreateProfileDto,
    @Req() req: Request
  ) {
    return this.profilesService.create(payload, req['user']);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN}` })
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  @Get('all')
  findAll() {
    return this.profilesService.findAll();
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN},${Role.USER}` })
  @Roles(Role.USER, Role.ADMIN, Role.SUPERADMIN)
  @Get('one')
  findOne(@Req() req: Request) {
    return this.profilesService.findOne(req['user']);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN},${Role.USER}` })
  @Roles(Role.USER, Role.ADMIN, Role.SUPERADMIN)
  @Put("Update")
  update(
    @Body() payload: UpdateProfileDto,
    @Req() req: Request
  ) {
    return this.profilesService.update(payload, req['user']);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN},${Role.USER}` })
  @Roles(Role.USER, Role.ADMIN, Role.SUPERADMIN)
  @Delete("Delete")
  remove(@Req() req: Request) {
    return this.profilesService.remove(req['user']);
  }
}
