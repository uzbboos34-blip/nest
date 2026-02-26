import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
  Req,
  UseGuards,
  Request,
  ParseIntPipe,
} from '@nestjs/common';
import { UserSubscriptionService } from './user_subscription.service';
import { CreateUserSubscriptionDto } from './dto/create-user_subscription.dto';
import { UpdateUserSubscriptionDto } from './dto/update-user_subscription.dto';
import { AuthGuard } from 'src/common/guards/token.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles';

@Controller('user-subscription')
@UseGuards(AuthGuard, RoleGuard)
@ApiBearerAuth()
export class UserSubscriptionController {
  constructor(
    private readonly userSubscriptionService: UserSubscriptionService,
  ) {}
  
  @ApiOperation({ summary: `${Role.USER}` })
  @Roles(Role.USER)
  @Post()
  create(@Body() payload: CreateUserSubscriptionDto, @Req() req: Request) {
    return this.userSubscriptionService.create(payload, req['user']);
  }
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN} ,${Role.USER}` })
  @Roles(Role.USER, Role.SUPERADMIN, Role.ADMIN)
  @Get()
  findAll(@Req() req: Request) {
    return this.userSubscriptionService.findAll(req['user']);
  }
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN} ,${Role.USER}` })
  @Roles(Role.USER, Role.SUPERADMIN, Role.ADMIN)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: string, @Req() req: Request) {
    return this.userSubscriptionService.findOne(id, req['user']);
  }
  @ApiOperation({ summary: `${Role.USER}` })
  @Roles(Role.USER)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.userSubscriptionService.remove(id, req['user']);
  }
}
