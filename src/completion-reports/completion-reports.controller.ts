import {
  Body,
  Controller,
  Get,
  Header,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CompletionReportsService } from './completion-reports.service';
import { PdfGeneratorService } from 'src/pdf/pdf-generator.service';
import { PDF_CACHE_CONTROL } from 'src/pdf/pdf.constants';
import { ApiBody, ApiOkResponse, ApiProduces } from '@nestjs/swagger';
import { CompletionReportDto } from './dto/completion-report.dto';
import { GetAllQueryDto } from 'src/common/dto/pagination-query.dto';
import { NotFoundException } from 'src/exceptions';
import { NotFoundException as HttpNotFoundException } from '@nestjs/common';
import { CreateCompletionReportDto } from './dto/create-completion-report.dto';
import { UpdateCompletionReportDto } from './dto/update-completion-report.dto';

@Controller('completion-reports')
export class CompletionReportsController {
  constructor(
    readonly completionReportService: CompletionReportsService,
    private readonly pdfGenerator: PdfGeneratorService,
  ) {}

  @Get('/')
  @ApiOkResponse({
    description: 'List of completion reports',
    type: [CompletionReportDto],
  })
  getCompletionReports(
    @Query() { search, limit, offset }: GetAllQueryDto,
  ): Promise<CompletionReportDto[]> {
    return this.completionReportService.getAll(search, { limit, offset });
  }

  @Get('/:id')
  @ApiOkResponse({
    description: 'Completion report details',
    type: CompletionReportDto,
  })
  async getCompletionReport(
    @Param('id') id: number,
  ): Promise<CompletionReportDto> {
    try {
      return await this.completionReportService.get(id);
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw new HttpNotFoundException(error.message);
      } else {
        throw error;
      }
    }
  }

  @Get('/:id/pdf')
  @Header('Cache-Control', PDF_CACHE_CONTROL)
  @ApiProduces('application/pdf')
  @ApiOkResponse({
    description: 'Completion report PDF',
    schema: { type: 'string', format: 'binary' },
  })
  async getCompletionReportPdf(@Param('id') id: number) {
    try {
      return await this.pdfGenerator.completionReport(
        await this.completionReportService.get(id),
      );
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw new HttpNotFoundException(error.message);
      } else {
        throw error;
      }
    }
  }

  @Post('/')
  @ApiOkResponse({
    description: 'Completion report created successfully',
    type: CompletionReportDto,
  })
  @ApiBody({ type: CreateCompletionReportDto })
  createCompletionReport(
    @Body() body: CreateCompletionReportDto,
  ): Promise<CompletionReportDto> {
    return this.completionReportService.create(body);
  }

  @Patch('/:id')
  @ApiOkResponse({
    description: 'Completion report updated successfully',
    type: CompletionReportDto,
  })
  @ApiBody({ type: UpdateCompletionReportDto })
  updateCompletionReport(
    @Param('id') id: number,
    @Body() body: UpdateCompletionReportDto,
  ): Promise<CompletionReportDto> {
    return this.completionReportService.update(id, body);
  }
}
