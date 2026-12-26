import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiOkResponse } from '@nestjs/swagger';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { LineItemsService } from './line-items.service';
import { CompletionReportLineItemDto } from './dto/completion-report.dto';
import { CreateCompletionReportLineItemDto } from './dto/create-completion-report.dto';
import { UpdateCompletionReportLineItemDto } from './dto/update-completion-report.dto';

@Controller('completion-reports/:completionReportId/line-items')
export class LineItemsController {
  constructor(private readonly lineItemService: LineItemsService) {}
  @Get('/')
  @ApiOkResponse({
    description: 'List of completion report line items',
    type: CompletionReportLineItemDto,
  })
  async getLineItemsByCompletionReport(
    @Param('completionReportId') completionReportId: number,
    @Query() pagination: PaginationQueryDto,
  ): Promise<CompletionReportLineItemDto[]> {
    return this.lineItemService.getAll(completionReportId, pagination);
  }

  @Get('/:id')
  @ApiOkResponse({
    description: 'List of completion report line items',
    type: [CompletionReportLineItemDto],
  })
  async getLineItemsByCompletionReportAndId(
    @Param('completionReportId') completionReportId: number,
    @Param('id') id: number,
  ): Promise<CompletionReportLineItemDto> {
    return this.lineItemService.get(completionReportId, id);
  }

  @Post('/')
  @ApiOkResponse({
    description: 'Completion report line item created successfully',
    type: CompletionReportLineItemDto,
  })
  @ApiBody({ type: CreateCompletionReportLineItemDto })
  async createCompletionReportLineItem(
    @Param('completionReportId') completionReportId: number,
    @Body() body: CreateCompletionReportLineItemDto,
  ): Promise<CompletionReportLineItemDto> {
    return this.lineItemService.create(completionReportId, body);
  }

  @Patch('/:id')
  @ApiOkResponse({
    description: 'Completion report line item created successfully',
    type: CompletionReportLineItemDto,
  })
  @ApiBody({ type: UpdateCompletionReportLineItemDto })
  async updateCompletionReportLineItem(
    @Param('completionReportId') completionReportId: number,
    @Param('id') id: number,
    @Body() body: UpdateCompletionReportLineItemDto,
  ): Promise<CompletionReportLineItemDto> {
    return this.lineItemService.update(completionReportId, id, body);
  }

  @Delete('/:id')
  @ApiOkResponse({
    description: 'Completion report line item deleted successfully',
    type: CompletionReportLineItemDto,
  })
  async deleteCompletionReportLineItem(
    @Param('completionReportId') completionReportId: number,
    @Param('id') id: number,
  ): Promise<CompletionReportLineItemDto> {
    return this.lineItemService.delete(completionReportId, id);
  }
}
