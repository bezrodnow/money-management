import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf, NgFor, NgTemplateOutlet } from '@angular/common';

export interface TableColumn {
  field: string;
  header: string;
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [NgIf, NgFor, NgTemplateOutlet],
  template: `
    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th *ngFor="let col of columns">{{ col.header }}</th>
            <th *ngIf="actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let row of data; let i = index">
            <td *ngFor="let col of columns">{{ row[col.field] }}</td>
            <td *ngIf="actions" class="actions-cell">
              <ng-container *ngTemplateOutlet="actions; context: { $implicit: row, index: i }"></ng-container>
            </td>
          </tr>
          <tr *ngIf="data.length === 0">
            <td [colSpan]="columns.length + (actions ? 1 : 0)" class="empty-state">
              No data available
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .table-container {
      width: 100%;
      overflow-x: auto;
    }
    
    .data-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
    }
    
    th {
      padding: var(--spacing-3) var(--spacing-4);
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text-secondary);
      border-bottom: 1px solid var(--border-color);
      white-space: nowrap;
    }
    
    td {
      padding: var(--spacing-4);
      font-size: 0.875rem;
      color: var(--text-primary);
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    
    tr:last-child td {
      border-bottom: none;
    }
    
    tr:hover td {
      background: rgba(255, 255, 255, 0.02);
    }
    
    .empty-state {
      text-align: center;
      padding: var(--spacing-8);
      color: var(--text-muted);
      font-style: italic;
    }
    
    .actions-cell {
      white-space: nowrap;
      width: 1%;
    }
  `]
})
export class TableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() actions: any; // TemplateRef for actions
}
