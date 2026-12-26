import { ApiProperty } from '@nestjs/swagger';
import {
  IsDate,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
} from 'class-validator';
import {
  JobOrderDto,
  JobOrderLineItemDto,
} from 'src/job-orders/dto/job-order.dto';
import { InvoiceDto } from 'src/invoices/dto/invoice.dto';

export class CompletionReportLineItemDto {
  @ApiProperty({
    description: 'Unique identifier of the completion report line item',
  })
  @IsNumber()
  id: number;

  @ApiProperty({
    description: 'Quantity of the product completed in line item',
  })
  @IsNumber()
  quantity: number;

  @ApiProperty({
    description: 'Job order line item completed in line item',
    type: () => JobOrderLineItemDto,
  })
  jobOrderLineItem: JobOrderLineItemDto;

  @ApiProperty({
    description: 'Completion report line item is associated with',
    type: () => CompletionReportDto,
  })
  completionReport: any;
}

export class CompletionStateDto {
  @ApiProperty({
    description: 'Unique identifier of the completion report state',
  })
  @IsNumber()
  id: number;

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
}

export class CompletionReportDto {
  @ApiProperty({ description: 'Unique identifier of the completion report' })
  @IsNumber()
  id: number;

  @ApiProperty({ description: 'Date the completion report was created' })
  @IsDate()
  readonly createDate: Date;

  @ApiProperty({
    description: 'Latest status of the completion report',
    enum: ['New', 'Completed', 'Paid'],
  })
  @IsString()
  readonly status: 'New' | 'Completed' | 'Paid';

  @ApiProperty({
    description: 'Job order associated with the completion report',
    type: () => JobOrderDto,
  })
  readonly jobOrder: JobOrderDto;

  @ApiProperty({
    description: 'Notes for this completion report',
    nullable: true,
  })
  @IsString()
  @IsOptional()
  notes: string;

  @ApiProperty({
    description: 'Status changes in the completion report',
    type: () => [CompletionStateDto],
  })
  states: CompletionStateDto[];

  @ApiProperty({
    description: 'Completion report line items',
    type: [CompletionReportLineItemDto],
  })
  lineItems: CompletionReportLineItemDto[];

  @ApiProperty({
    description: 'Invoice associated to the completion report',
    type: () => InvoiceDto,
  })
  invoice: InvoiceDto;
}
