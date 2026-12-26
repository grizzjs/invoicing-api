import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Customer } from 'src/customers/entities/customer.entity';
import { JobOrderLineItem } from './job-order-line-item.entity';
import { CompletionReport } from 'src/completion-reports/entities/completion-report.entity';

@Entity()
export class JobOrder {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  status:
    'Draft' | 'Finalized' | 'Approved' | 'Cancelled' | 'Pending' | 'Completed';

  @Column({ name: 'create_date' })
  createDate: Date;

  @Column({ nullable: true })
  notes: string;

  @JoinColumn({ name: 'customer_id' })
  @ManyToOne(() => Customer)
  customer: Customer;

  @OneToMany(() => JobOrderLineItem, (lineItem) => lineItem.jobOrder)
  lineItems: JobOrderLineItem[];

  @OneToMany(
    () => CompletionReport,
    (completionReport) => completionReport.jobOrder,
  )
  completionReports: CompletionReport[];
}
