import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDate,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import {
  JobOrderDto,
  JobOrderLineItemDto,
} from 'src/job-orders/dto/job-order.dto';

export class CreateCompletionReportLineItemDto {
  @ApiProperty({
    description: 'Quantity of the product completed in line item',
  })
  @IsNumber()
  quantity: number;

  @ApiProperty({
    description: 'Job order line item completed in line item',
  })
  @Type(() => PartialType(JobOrderLineItemDto))
  @ValidateNested()
  jobOrderLineItem: Partial<JobOrderLineItemDto>;
}

export class CreateCompletionStateDto {
  @ApiProperty({
    description: 'Status of the completion state',
    enum: ['New', 'Completed', 'Paid'],
  })
  @IsString()
  readonly status: 'New' | 'Completed' | 'Paid';

  @ApiProperty({ description: 'Additional details of the completion state' })
  @IsObject()
  readonly details: any;

  @ApiProperty({ description: 'Date the completion report status was made' })
  @IsDate()
  readonly date: Date;

  @ApiProperty({ description: 'Id of the completion report' })
  @IsString()
  readonly completionReportId: number;
}

export class CreateCompletionReportDto {
  @ApiProperty({
    description: 'ID of the job order associated with the completion report',
  })
  @ValidateNested()
  @Type(() => PartialType(JobOrderDto))
  readonly jobOrder: Partial<JobOrderDto>;

  @ApiProperty({ description: 'Date the completion report was created' })
  @IsDate()
  readonly createDate: Date;

  @ApiPropertyOptional({
    description: 'Notes for this completion report',
    nullable: true,
  })
  @IsString()
  @IsOptional()
  notes: string;

  @ApiProperty({
    description: 'Line items of the completion report',
    type: [CreateCompletionReportLineItemDto],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateCompletionReportLineItemDto)
  readonly lineItems: CreateCompletionReportLineItemDto[];
}
