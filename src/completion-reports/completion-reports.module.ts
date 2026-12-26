import { Module } from '@nestjs/common';
import { PdfModule } from 'src/pdf/pdf.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompletionReport } from './entities/completion-report.entity';
import { CompletionState } from './entities/completion-states.entity';
import { CompletionReportLineItem } from './entities/completion-report-line-item.entity';
import { CompletionReportsController } from './completion-reports.controller';
import { CompletionReportsService } from './completion-reports.service';
import { LineItemsController } from './line-items.controller';
import { LineItemsService } from './line-items.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CompletionReport,
      CompletionState,
      CompletionReportLineItem,
    ]),
    PdfModule,
  ],
  controllers: [CompletionReportsController, LineItemsController],
  providers: [CompletionReportsService, LineItemsService],
})
export class CompletionReportsModule {}
