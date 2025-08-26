import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  action: string;

  @Column()
  entityName: string;

  @Column()
  entityId: string;

  @Column('jsonb')
  changes: object;

  @CreateDateColumn()
  timestamp: Date;
}