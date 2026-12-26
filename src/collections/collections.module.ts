import { Module } from '@nestjs/common';
import { PdfModule } from 'src/pdf/pdf.module';
import { CollectionsService } from './collections.service';
import { CollectionsController } from './collections.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Collection } from './entities/collection.entity';
import { Invoice } from 'src/invoices/entities/invoice.entity';
import { DeliveryState } from 'src/delivery-receipts/entities/delivery-states.entity';
import { CompletionState } from 'src/completion-reports/entities/completion-states.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Collection,
      Invoice,
      DeliveryState,
      CompletionState,
    ]),
    PdfModule,
  ],
  controllers: [CollectionsController],
  providers: [CollectionsService],
})
export class CollectionsModule {}
