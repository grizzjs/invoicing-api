import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CompletionReport } from './completion-report.entity';
import { JobOrderLineItem } from 'src/job-orders/entities/job-order-line-item.entity';

@Entity()
export class CompletionReportLineItem {
  @PrimaryGeneratedColumn()
  id: number;

  @JoinColumn({ name: 'completion_report_id' })
  @ManyToOne(
    () => CompletionReport,
    (completionReport) => completionReport.lineItems,
  )
  completionReport: CompletionReport;

  @JoinColumn({ name: 'job_order_line_item_id' })
  @ManyToOne(
    () => JobOrderLineItem,
    (jobOrderLineItem) => jobOrderLineItem.completions,
  )
  jobOrderLineItem: JobOrderLineItem;

  @Column()
  quantity: number;
}
