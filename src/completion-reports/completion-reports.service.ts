import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, DataSource, Repository } from 'typeorm';
import {
  NotFoundException,
  UnprocessableEntityException,
} from 'src/exceptions';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';

import { CompletionReport } from './entities/completion-report.entity';
import { CreateCompletionReportDto } from './dto/create-completion-report.dto';
import { CompletionReportDto } from './dto/completion-report.dto';
import { UpdateCompletionReportDto } from './dto/update-completion-report.dto';
import { CompletionState } from './entities/completion-states.entity';
import { assoc, dissoc, map, prop } from 'ramda';
import { CompletionReportLineItem } from './entities/completion-report-line-item.entity';

@Injectable()
export class CompletionReportsService {
  constructor(
    private dataSource: DataSource,
    @InjectRepository(CompletionReport)
    private completionReportRepository: Repository<CompletionReport>,
    @InjectRepository(CompletionReportLineItem)
    private completionReportLineItemRepository: Repository<CompletionReportLineItem>,
    @InjectRepository(CompletionState)
    private completionStateRepository: Repository<CompletionState>,
  ) {}

  async getAll(
    search?: string,
    pagination?: PaginationQueryDto,
  ): Promise<CompletionReportDto[]> {
    if (!search)
      return this.completionReportRepository.find({
        relations: {
          invoice: true,
          jobOrder: {
            customer: true,
          },
        },
        skip: pagination?.offset,
        take: pagination?.limit,
      });

    return this.completionReportRepository
      .createQueryBuilder('completion_report')
      .leftJoinAndSelect('completion_report.invoice', 'invoice')
      .leftJoin('completion_report.lineItems', 'line_item')
      .leftJoin('line_item.jobOrderLineItem', 'job_order_line_item')
      .where(
        new Brackets((qb) => {
          qb.where('completion_report.id::text ILIKE :search', {
            search: `${search}%`,
          })
            .orWhere('completion_report.notes ILIKE :notes', {
              notes: `%${search}%`,
            })
            .orWhere('job_order_line_item.name ILIKE :notes', {
              notes: `%${search}%`,
            })
            .orWhere('job_order_line_item.description ILIKE :notes', {
              notes: `%${search}%`,
            });
        }),
      )
      .distinct(true)
      .take(pagination?.limit ?? 5)
      .skip(pagination?.offset ?? 0)
      .getMany();
  }

  async get(id: number): Promise<CompletionReportDto> {
    const completionReport = await this.completionReportRepository.findOne({
      where: { id },
      relations: {
        invoice: true,
        jobOrder: {
          customer: true,
        },
        lineItems: {
          jobOrderLineItem: true,
        },
        states: true,
      },
    });
    if (!completionReport)
      throw new NotFoundException(CompletionReport.name, `${id}`);
    return completionReport;
  }

  async update(
    id: number,
    completionReportDto: UpdateCompletionReportDto,
  ): Promise<CompletionReportDto> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const completionReportPreloaded =
        await this.completionReportRepository.preload({
          id,
          status: completionReportDto.status,
        });
      if (!completionReportPreloaded)
        throw new NotFoundException(CompletionReport.name, `${id}`);
      const completionStateModel = this.completionStateRepository.create({
        status: completionReportDto.status,
        date: new Date(),
        completionReport: {
          id,
        },
      });

      await this.completionReportRepository.save(completionReportPreloaded);
      await this.completionStateRepository.save(completionStateModel);
      const completionReport = this.get(id);
      await queryRunner.commitTransaction();
      return completionReport;
    } catch {
      await queryRunner.rollbackTransaction();
      throw new UnprocessableEntityException(CompletionReport.name);
    } finally {
      await queryRunner.release();
    }
  }

  async create(
    createCompletionReportDto: CreateCompletionReportDto,
  ): Promise<CompletionReportDto> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const lineItemDtos = prop('lineItems', createCompletionReportDto);

      const completionReportWithId = this.completionReportRepository.create({
        ...dissoc('lineItems', createCompletionReportDto),
        status: 'New',
      });
      const completionReport = await queryRunner.manager.save(
        completionReportWithId,
      );

      const newCompletionStateModel = this.completionStateRepository.create(
        assoc('completionReport', completionReport, {
          status: 'New' as const,
          date: createCompletionReportDto.createDate,
        }),
      );

      await queryRunner.manager.save(newCompletionStateModel);

      const lineItemDtosWithCompletionReportId = map(
        assoc('completionReport', completionReport),
        lineItemDtos,
      );
      const completionReportLineItemsWithId =
        this.completionReportLineItemRepository.create(
          lineItemDtosWithCompletionReportId,
        );
      await queryRunner.manager.save(completionReportLineItemsWithId);
      await queryRunner.commitTransaction();
      return this.get(completionReportWithId.id);
    } catch (e) {
      // TODO: telemetry
      console.log(e);
      await queryRunner.rollbackTransaction();
      throw new UnprocessableEntityException(CompletionReport.name);
    } finally {
      await queryRunner.release();
    }
  }
}
