import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { CreateJobOrderLineItemDto } from './create-job-order.dto';

export class UpdateJobOrderDto {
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
  notes: string;
}

export class UpdateJobOrderLineItemDto extends PartialType(
  CreateJobOrderLineItemDto,
) {}
