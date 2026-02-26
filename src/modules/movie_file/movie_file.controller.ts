import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
  Req,
  ParseIntPipe,
  Put,
  UseGuards,
} from '@nestjs/common';
import { MovieFileService } from './movie_file.service';
import { CreateMovieFileDto } from './dto/create-movie_file.dto';
import { UpdateMovieFileDto } from './dto/update-movie_file.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { AuthGuard } from 'src/common/guards/token.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles';

@Controller('movie-file')
@UseGuards(AuthGuard, RoleGuard)
@ApiBearerAuth()
export class MovieFileController {
  constructor(private readonly movieFileService: MovieFileService) {}
  
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN}` })
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  @Post()
  @ApiConsumes('multipart/form-data')
    @ApiBody({
      schema: {
        type: 'object',
        properties: {
          movie_id: {type: 'number'},
          quality: {type: 'string', enum: ['1080p', '720p', '480p', '360p', '240p', '144p']},
          language: {type: 'string', enum: ['uz', 'ru', 'en']},
          fileUrl: {
            type: 'string',
            format: 'binary',
          },
        }
      }
    })
    @UseInterceptors(
      FileInterceptor('fileUrl', {
        storage: diskStorage({
          destination: './src/uploads',
          filename: (req, file, cb) => {
            const filename = Date.now() + '.' + file.originalname.split('.')[1];
            cb(null, filename);
          },
        }),
      }),
    )
  async create(
    @Body() payload: CreateMovieFileDto,
    @UploadedFile() file: Express.Multer.File
  ) {
    return this.movieFileService.create(payload, file?.filename);
  }
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN}, ${Role.USER}` })
  @Roles(Role.ADMIN, Role.SUPERADMIN, Role.USER)
  @Get()
  findAll(@Req() req: Request) {
    return this.movieFileService.findAll(req['user']);
  }
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN}, ${Role.USER}` })
  @Roles(Role.ADMIN, Role.SUPERADMIN, Role.USER)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.movieFileService.findOne(id, req['user']);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN}` })
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  @Put(':id')
  @ApiConsumes('multipart/form-data')
    @ApiBody({
      schema: {
        type: 'object',
        properties: {
          movie_id: {type: 'number'},
          quality: {type: 'string', enum: ['1080p', '720p', '480p', '360p', '240p', '144p']},
          language: {type: 'string', enum: ['uz', 'ru', 'en']},
          posterUrl: {type: 'string', format: 'binary',},
          status: {type: 'string', enum: ['active', 'inactive']},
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
    @Body() payload: UpdateMovieFileDto,
    @UploadedFile() file: Express.Multer.File
  ) {
    return this.movieFileService.update(id, payload, file?.filename);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN}, ${Role.ADMIN}` })
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.movieFileService.remove(id);
  }
}
