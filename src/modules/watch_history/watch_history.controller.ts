import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  ParseIntPipe,
  Put,
  UseGuards,
} from '@nestjs/common';
import { WatchHistoryService } from './watch_history.service';
import { CreateWatchHistoryDto } from './dto/create-watch_history.dto';
import { UpdateWatchHistoryDto } from './dto/update-watch_history.dto';
import { AuthGuard } from 'src/common/guards/token.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles';
import { Role } from '@prisma/client';

@Controller('watch-history')
@UseGuards(AuthGuard, RoleGuard)
@ApiBearerAuth()
export class WatchHistoryController {
  constructor(private readonly watchHistoryService: WatchHistoryService) {}
  
  @ApiOperation({ summary: `${Role.USER}` })
  @Roles(Role.USER)
  @Post()
  create(@Body() payload: CreateWatchHistoryDto, @Req() req: Request) {
    return this.watchHistoryService.create(payload, req['user']);
  }
  @ApiOperation({ summary: `${Role.USER}` })
  @Roles(Role.USER)
  @Get()
  findAll(@Req() req: Request) {
    return this.watchHistoryService.findAll(req['user']);
  }
  @ApiOperation({ summary: `${Role.USER}` })
  @Roles(Role.USER)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.watchHistoryService.findOne(id, req['user']);
  }
}
