import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Put,
  ParseIntPipe,
} from '@nestjs/common';
import { ReviewService } from './review.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { AuthGuard } from 'src/common/guards/token.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles';

@Controller('review')
@UseGuards(AuthGuard, RoleGuard)
@ApiBearerAuth()
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}
  
  @ApiOperation({ summary: `${Role.SUPERADMIN, Role.ADMIN, Role.USER}` })
  @Roles(Role.SUPERADMIN, Role.ADMIN, Role.USER)
  @Post()
  create(@Body() payload: CreateReviewDto, @Req() req: Request) {
    return this.reviewService.create(payload, req['user']);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN, Role.ADMIN, Role.USER}` })
  @Roles(Role.SUPERADMIN, Role.ADMIN, Role.USER)
  @Get()
  findAll(@Req() req: Request) {
    return this.reviewService.findAll(req['user']);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN, Role.ADMIN, Role.USER}` })
  @Roles(Role.SUPERADMIN, Role.ADMIN, Role.USER)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.reviewService.findOne(id, req['user']);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN, Role.ADMIN, Role.USER}` })
  @Roles(Role.SUPERADMIN, Role.ADMIN, Role.USER)
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() payload: UpdateReviewDto,
    @Req() req: Request
  ) {
    return this.reviewService.update(id, payload, req['user']);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN, Role.ADMIN, Role.USER}` })
  @Roles(Role.SUPERADMIN, Role.ADMIN, Role.USER)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.reviewService.remove(id, req['user']);
  }
}
