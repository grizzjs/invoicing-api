import {
  BadRequestException,
  Injectable,
  OnModuleInit,
  StreamableFile,
} from '@nestjs/common';
import { renderToBuffer } from '@react-pdf/renderer';
import { DateTime } from 'luxon';
import type { ReactElement } from 'react';
import type { CollectionDto } from 'src/collections/dto/collection.dto';
import type { CustomerDto } from 'src/customers/dto/customer.dto';
import type { CompletionReportDto } from 'src/completion-reports/dto/completion-report.dto';
import type { DeliveryReceiptDto } from 'src/delivery-receipts/dto/delivery-receipt.dto';
import type { InvoiceDto } from 'src/invoices/dto/invoice.dto';
import type { JobOrderDto } from 'src/job-orders/dto/job-order.dto';
import type { PurchaseOrderDto } from 'src/purchase-orders/dto/purchase-order.dto';
import { buildStatementOfAccount } from './lib/statement-of-account';
import { registerPdfFonts } from './pdf-fonts';
import CollectionPDF from './templates/collection-pdf';
import CompletionReportPDF from './templates/completion-report-pdf';
import DeliveryReceiptPDF from './templates/delivery-receipt-pdf';
import InvoicePDF from './templates/invoice-pdf';
import JobOrderPDF from './templates/job-order-pdf';
import OfficialReceiptPDF from './templates/official-receipt-pdf';
import PurchaseOrderPDF from './templates/purchase-order-pdf';
import StatementPDF from './templates/statement-pdf';

@Injectable()
export class PdfGeneratorService implements OnModuleInit {
  onModuleInit() {
    registerPdfFonts();
  }

  invoice(invoice: InvoiceDto) {
    return this.render(
      <InvoicePDF entity={invoice} />,
      `invoice-${invoice.id}.pdf`,
    );
  }

  officialReceipt(invoice: InvoiceDto) {
    return this.render(
      <OfficialReceiptPDF entity={invoice} />,
      `official-receipt-${invoice.id}.pdf`,
    );
  }

  deliveryReceipt(deliveryReceipt: DeliveryReceiptDto) {
    return this.render(
      <DeliveryReceiptPDF entity={deliveryReceipt} />,
      `delivery-receipt-${deliveryReceipt.id}.pdf`,
    );
  }

  completionReport(completionReport: CompletionReportDto) {
    return this.render(
      <CompletionReportPDF entity={completionReport} />,
      `completion-report-${completionReport.id}.pdf`,
    );
  }

  purchaseOrder(purchaseOrder: PurchaseOrderDto) {
    return this.render(
      <PurchaseOrderPDF entity={purchaseOrder} />,
      `purchase-order-${purchaseOrder.id}.pdf`,
    );
  }

  jobOrder(jobOrder: JobOrderDto) {
    return this.render(
      <JobOrderPDF entity={jobOrder} />,
      `job-order-${jobOrder.id}.pdf`,
    );
  }

  collection(collection: CollectionDto) {
    return this.render(
      <CollectionPDF entity={collection} />,
      `collection-${collection.id}.pdf`,
    );
  }

  /**
   * @param period month the statement covers, formatted `yyyyMM`.
   */
  statement(customer: CustomerDto, period: string) {
    // The statement covers the month before `now`, so use the month after `period`.
    const periodStart = DateTime.fromFormat(period, 'yyyyMM');
    if (!periodStart.isValid)
      throw new BadRequestException('period must be formatted as yyyyMM');
    const now = periodStart.plus({ months: 1 });
    const account = buildStatementOfAccount(customer.invoices ?? [], now);
    return this.render(
      <StatementPDF entity={customer} account={account} />,
      `statement-${customer.id}-${period}.pdf`,
    );
  }

  private async render(document: ReactElement, filename: string) {
    const buffer = await renderToBuffer(document as never);
    return new StreamableFile(buffer, {
      type: 'application/pdf',
      disposition: `inline; filename="${filename}"`,
      length: buffer.length,
    });
  }
}
