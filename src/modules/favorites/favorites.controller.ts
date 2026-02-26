import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Put,
  Req,
  ParseIntPipe,
} from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { CreateFavoriteDto } from './dto/create-favorite.dto';
import { UpdateFavoriteDto } from './dto/update-favorite.dto';
import { AuthGuard } from 'src/common/guards/token.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles';

@Controller('favorites')
@UseGuards(AuthGuard, RoleGuard)
@ApiBearerAuth()
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}
  @ApiOperation({ summary: `${Role.USER}` })
  @Roles(Role.USER)
  @Post()
  create(@Body() payload: CreateFavoriteDto, @Req() req: Request) {
    return this.favoritesService.create(payload, req['user']);
  }
  @ApiOperation({ summary: `${Role.USER}` })
  @Roles(Role.USER)
  @Get()
  findAll(@Req() req: Request) {
    return this.favoritesService.findAll(req['user']);
  }

  @ApiOperation({ summary: `${Role.USER}` })
  @Roles(Role.USER)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.favoritesService.findOne(id, req['user']);
  }

  @ApiOperation({ summary: `${Role.USER}` })
  @Roles(Role.USER)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.favoritesService.remove(id, req['user']);
  }
}
