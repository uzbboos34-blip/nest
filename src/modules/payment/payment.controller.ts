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
  ParseIntPipe,
  Put,
} from '@nestjs/common';
import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { ApiBearerAuth, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/token.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles';

@Controller('payment')
@UseGuards(AuthGuard, RoleGuard)
@ApiBearerAuth()
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}
  
  @ApiOperation({ summary: `${Role.USER}` })
  @Roles(Role.USER)
  @Post("payment")
  create(@Body() payload: CreatePaymentDto, @Req() req: Request) {
    return this.paymentService.create(payload, req['user']);
  }

  @ApiOperation({ summary: `${Role.USER}` })
  @Roles(Role.USER)
  @Post("confirm/:id")
  confirmPayment(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.paymentService.confirmPayment(id, req['user']);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN},${Role.ADMIN},${Role.USER}` })
  @Roles(Role.SUPERADMIN, Role.ADMIN, Role.USER)
  @Get()
  findAll(@Req() req: Request) {
    return this.paymentService.findAll(req['user']);
  }
  
  @ApiOperation({ summary: `${Role.SUPERADMIN},${Role.ADMIN},${Role.USER}` })
  @Roles(Role.SUPERADMIN, Role.ADMIN, Role.USER)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.paymentService.findOne(id, req['user']);
  }
}
