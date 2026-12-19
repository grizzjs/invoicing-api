import {
  Body,
  Controller,
  Get,
  Header,
  NotFoundException as HttpNotFoundException,
  Param,
  Post,
  Query,
  UnprocessableEntityException as HttpUnprocessableEntityException,
} from '@nestjs/common';
import { InvoicesService } from './invoices.service';
import { PdfGeneratorService } from 'src/pdf/pdf-generator.service';
import { PDF_CACHE_CONTROL } from 'src/pdf/pdf.constants';
import { ApiBody, ApiOkResponse, ApiProduces } from '@nestjs/swagger';
import { InvoiceDto } from './dto/invoice.dto';
import { GetAllQueryDto } from 'src/common/dto/pagination-query.dto';

import { CreateInvoiceDto } from './dto/create-invoice.dto';
import {
  NotFoundException,
  UnprocessableEntityException,
} from 'src/exceptions';

@Controller('invoices')
export class InvoicesController {
  constructor(
    readonly invoiceService: InvoicesService,
    private readonly pdfGenerator: PdfGeneratorService,
  ) {}

  @Get('/')
  @ApiOkResponse({
    description: 'List of invoices',
    type: [InvoiceDto],
  })
  getInvoices(
    @Query() { search, limit, offset }: GetAllQueryDto,
  ): Promise<InvoiceDto[]> {
    return this.invoiceService.getAll(search, { limit, offset });
  }

  @Get('/:id')
  @ApiOkResponse({
    description: 'Invoice details',
    type: InvoiceDto,
  })
  async getInvoice(@Param('id') id: number): Promise<InvoiceDto> {
    try {
      return await this.invoiceService.get(id);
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
    description: 'Sales / service invoice PDF',
    schema: { type: 'string', format: 'binary' },
  })
  async getInvoicePdf(@Param('id') id: number) {
    try {
      return await this.pdfGenerator.invoice(await this.invoiceService.get(id));
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw new HttpNotFoundException(error.message);
      } else {
        throw error;
      }
    }
  }

  @Get('/:id/official-receipt/pdf')
  @Header('Cache-Control', PDF_CACHE_CONTROL)
  @ApiProduces('application/pdf')
  @ApiOkResponse({
    description: 'Official receipt PDF',
    schema: { type: 'string', format: 'binary' },
  })
  async getOfficialReceiptPdf(@Param('id') id: number) {
    try {
      return await this.pdfGenerator.officialReceipt(
        await this.invoiceService.get(id),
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
    description: 'Invoice details',
    type: InvoiceDto,
  })
  @ApiBody({ type: CreateInvoiceDto })
  async createInvoice(@Body() body: CreateInvoiceDto): Promise<InvoiceDto> {
    try {
      return await this.invoiceService.create(body);
    } catch (error: unknown) {
      if (error instanceof UnprocessableEntityException) {
        throw new HttpUnprocessableEntityException(error.message);
      } else {
        throw error;
      }
    }
  }
}
