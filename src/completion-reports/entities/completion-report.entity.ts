import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CompletionState } from './completion-states.entity';
import { JobOrder } from 'src/job-orders/entities/job-order.entity';
import { CompletionReportLineItem } from './completion-report-line-item.entity';
import { Invoice } from 'src/invoices/entities/invoice.entity';

@Entity()
export class CompletionReport {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'create_date' })
  createDate: Date;

  @Column({ name: 'status' })
  status: 'New' | 'Completed' | 'Paid';

  @Column({ nullable: true })
  notes: string;

  @JoinColumn({ name: 'jo_id' })
  @ManyToOne(() => JobOrder, (jobOrder) => jobOrder.completionReports)
  jobOrder: JobOrder;

  @JoinColumn({ name: 'completion_report_id' })
  @OneToMany(
    () => CompletionState,
    (completionState) => completionState.completionReport,
  )
  states: CompletionState[];

  @JoinColumn({ name: 'completion_report_id' })
  @OneToMany(
    () => CompletionReportLineItem,
    (completionReportLineItem) => completionReportLineItem.completionReport,
  )
  lineItems: CompletionReportLineItem[];

  @JoinColumn({ name: 'invoice_id' })
  @ManyToOne(() => Invoice, (invoice) => invoice.completionReports)
  invoice: Invoice;
}
