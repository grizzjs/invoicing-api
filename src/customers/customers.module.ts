import { Module } from '@nestjs/common';
import { PdfModule } from 'src/pdf/pdf.module';
import { CustomersService } from './customers.service';
import { CustomersController } from './customers.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from './entities/customer.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Customer]), PdfModule],
  controllers: [CustomersController],
  providers: [CustomersService],
})
export class CustomersModule {}
