import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { NotFoundException } from 'src/exceptions';
import { CompletionReportLineItem } from './entities/completion-report-line-item.entity';
import { UpdateCompletionReportLineItemDto } from './dto/update-completion-report.dto';
import { CreateCompletionReportLineItemDto } from './dto/create-completion-report.dto';

@Injectable()
export class LineItemsService {
  constructor(
    @InjectRepository(CompletionReportLineItem)
    readonly completionReportLineItemRepository: Repository<CompletionReportLineItem>,
  ) {}

  async getAll(
    completionReportId: number,
    pagination: PaginationQueryDto,
  ): Promise<CompletionReportLineItem[]> {
    return this.completionReportLineItemRepository.find({
      where: {
        completionReport: {
          id: completionReportId,
        },
      },
      relations: ['jobOrderLineItem'],
      skip: pagination?.offset,
      take: pagination?.limit,
    });
  }

  async get(
    completionReportId: number,
    id: number,
  ): Promise<CompletionReportLineItem> {
    const lineItem = await this.completionReportLineItemRepository.findOne({
      where: {
        id,
        completionReport: {
          id: completionReportId,
        },
      },
      relations: ['jobOrderLineItem'],
    });
    if (!lineItem)
      throw new NotFoundException(CompletionReportLineItem.name, `${id}`);
    return lineItem;
  }

  async create(
    completionReportId: number,
    completionReportLineItemDto: CreateCompletionReportLineItemDto,
  ): Promise<CompletionReportLineItem> {
    const lineItemWithId = this.completionReportLineItemRepository.create({
      ...completionReportLineItemDto,
      completionReport: { id: completionReportId },
    });
    await this.completionReportLineItemRepository.save(lineItemWithId);
    return this.get(completionReportId, lineItemWithId.id);
  }

  async update(
    completionReportId: number,
    id: number,
    completionReportLineItemDto: UpdateCompletionReportLineItemDto,
  ): Promise<CompletionReportLineItem> {
    const lineItemWithId =
      await this.completionReportLineItemRepository.preload({
        ...completionReportLineItemDto,
        completionReport: { id: completionReportId },
        id,
      });
    if (!lineItemWithId)
      throw new NotFoundException(CompletionReportLineItem.name, `${id}`);

    await this.completionReportLineItemRepository.save(lineItemWithId);
    return this.get(completionReportId, id);
  }

  async delete(
    jobOrderId: number,
    id: number,
  ): Promise<CompletionReportLineItem> {
    const completionReportLineItem = await this.get(jobOrderId, id);
    if (!completionReportLineItem)
      throw new NotFoundException(CompletionReportLineItem.name, `${id}`);
    await this.completionReportLineItemRepository.delete({ id });
    return completionReportLineItem;
  }
}
