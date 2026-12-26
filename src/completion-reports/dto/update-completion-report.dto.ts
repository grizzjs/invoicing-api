import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class UpdateCompletionReportLineItemDto {
  @ApiProperty({
    description: 'Quantity of the product completed in line item',
  })
  @IsNumber()
  quantity: number;
}

export class UpdateCompletionReportDto {
  @ApiProperty({
    description: 'Status of the completion report',
    enum: ['New', 'Completed', 'Paid'],
  })
  @IsString()
  status: 'New' | 'Completed' | 'Paid';
}
