import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDate,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CustomerDto } from 'src/customers/dto/customer.dto';
import {
  CompletionReportDto,
  CompletionReportLineItemDto,
} from 'src/completion-reports/dto/completion-report.dto';

export class JobOrderLineItemDto {
  @ApiProperty({ description: 'ID of the line item' })
  @IsNumber()
  id: number;

  @ApiProperty({ description: 'Name of the product in line item' })
  @IsString()
  name: string;

  @ApiPropertyOptional({
    description: 'Description of the product in line item',
    nullable: true,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Quantity of the product in line item' })
  @IsNumber()
  quantity: number;

  @ApiProperty({ description: 'Unit price of the product in line item' })
  @IsNumber()
  unitPrice: number;

  @ApiProperty({
    description:
      'Completion report line items related to this job order line item',
    type: () => [CompletionReportLineItemDto],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CompletionReportLineItemDto)
  completions: CompletionReportLineItemDto[];
}

export class JobOrderDto {
  @ApiProperty({ description: 'Unique identifier of the Job order' })
  @IsNumber()
  id: number;

  @ApiProperty({
    description: 'Status of the Job order',
    enum: [
      'Draft',
      'Finalized',
      'Approved',
      'Cancelled',
      'Pending',
      'Completed',
    ],
  })
  @IsString()
  status:
    'Draft' | 'Finalized' | 'Approved' | 'Cancelled' | 'Pending' | 'Completed';

  @ApiPropertyOptional({
    description: 'Notes for this Job order',
    nullable: true,
  })
  @IsString()
  @IsOptional()
  notes?: string;

  @ApiProperty({
    description: 'Customer associated with the Job order',
    type: () => CustomerDto,
  })
  customer: CustomerDto;

  @ApiProperty({ description: 'Date the Job order was created' })
  @IsDate()
  createDate: Date;

  @ApiProperty({
    description: 'Line items in the Job order',
    type: [JobOrderLineItemDto],
  })
  lineItems: JobOrderLineItemDto[];

  @ApiProperty({
    description: 'Completion reports associated with the Job order',
    type: () => CompletionReportDto,
    isArray: true,
  })
  completionReports: CompletionReportDto[];
}
