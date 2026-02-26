import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
  Put,
  ParseIntPipe,
  UseInterceptors,
  UploadedFile,
  Query,
} from '@nestjs/common';
import { MovieService } from './movie.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { AuthGuard } from 'src/common/guards/token.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles';
import { title } from 'process';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { QueryDto } from './dto/query.dto';

@Controller('movie')
@UseGuards(AuthGuard, RoleGuard)
@ApiBearerAuth()
export class MovieController {
  constructor(private readonly movieService: MovieService) {}
  
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN}` })
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        slug: { type: 'string' },
        description: { type: 'string' },
        releaseYear: { type: 'number' },
        durationMinutes: { type: 'number' },
        posterUrl: { type: 'string', format: 'binary' },
        subscriptionType: { type: 'string', enum: ['free', 'premium'] },
      }
    }
  })
  @UseInterceptors(
    FileInterceptor('posterUrl', {
      storage: diskStorage({
        destination: './src/uploads',
        filename: (req, file, cb) => {
          const filename = Date.now() + '.' + file.originalname.split('.')[1];
          cb(null, filename);
        },
      }),
    }),
  )
  create(
    @Body() payload: CreateMovieDto, 
    @UploadedFile() file: Express.Multer.File,
    @Req() req: Request
  ) {
    return this.movieService.create(payload, file?.filename,req['user']);
  }

  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN}, ${Role.USER}` })
  @Roles(Role.ADMIN, Role.SUPERADMIN, Role.USER)
  @Get()
  findAll(@Query() query: QueryDto,@Req() req: Request) {
    return this.movieService.findAll(query,req['user']);
  }
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN}, ${Role.USER}` })
  @Roles(Role.ADMIN, Role.SUPERADMIN, Role.USER)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.movieService.findOne(id, req['user']);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN}` })
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  @Put(':id')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        slug: { type: 'string' },
        description: { type: 'string' },
        releaseYear: { type: 'number' },
        durationMinutes: { type: 'number' },
        posterUrl: { type: 'string', format: 'binary' },
        subscriptionType: { type: 'string', enum: ["free", "premium",] },
      }
    }
  })
  @UseInterceptors(
    FileInterceptor('posterUrl', {
      storage: diskStorage({
        destination: './src/uploads',
        filename: (req, file, cb) => {
          const filename = Date.now() + '.' + file.originalname.split('.')[1];
          cb(null, filename);
        },
      }),
    }),
  )
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() payload: UpdateMovieDto,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: Request
  ) {
    return this.movieService.update(id, payload, file?.filename,req['user']);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN}` })
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.movieService.remove(id, req['user']);
  }
}
