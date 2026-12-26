import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CompletionReport } from './completion-report.entity';

@Entity()
export class CompletionState {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  status: 'New' | 'Completed' | 'Paid';

  @Column('jsonb', { nullable: true })
  details: any;

  @Column()
  date: Date;

  @JoinColumn({ name: 'completion_report_id' })
  @ManyToOne(
    () => CompletionReport,
    (completionReport) => completionReport.states,
  )
  completionReport: CompletionReport;
}
