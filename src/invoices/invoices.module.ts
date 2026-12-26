import { Module } from '@nestjs/common';
import { InvoicesController } from './invoices.controller';
import { InvoicesService } from './invoices.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Invoice } from './entities/invoice.entity';
import { DeliveryReceipt } from 'src/delivery-receipts/entities/delivery-receipt.entity';
import { PdfModule } from 'src/pdf/pdf.module';
import { CompletionReport } from 'src/completion-reports/entities/completion-report.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Invoice, DeliveryReceipt, CompletionReport]),
    PdfModule,
  ],
  controllers: [InvoicesController],
  providers: [InvoicesService],
})
export class InvoicesModule {}
