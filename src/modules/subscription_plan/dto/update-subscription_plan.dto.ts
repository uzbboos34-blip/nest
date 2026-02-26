import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateSubscriptionPlanDto } from './create-subscription_plan.dto';
import { IsBoolean, IsOptional } from 'class-validator';
import { Optional } from '@nestjs/common';
import { Type } from 'class-transformer';

export class UpdateSubscriptionPlanDto extends PartialType(
  CreateSubscriptionPlanDto,
) {
  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  isActive?: boolean;
}
