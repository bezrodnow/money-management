import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [NgIf],
  template: `
    <div class="card glass-panel" [class.no-padding]="noPadding">
      <div class="card-header" *ngIf="title">
        <h3 class="card-title">{{ title }}</h3>
        <ng-content select="[header-actions]"></ng-content>
      </div>
      <div class="card-body">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .card {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      margin-bottom: var(--spacing-4);
    }
    
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: var(--spacing-4) var(--spacing-5);
      border-bottom: 1px solid var(--border-color);
    }
    
    .card-title {
      font-size: 1.125rem;
      font-weight: 600;
      color: var(--text-primary);
      margin: 0;
    }
    
    .card-body {
      padding: var(--spacing-5);
      flex: 1;
    }
    
    .no-padding .card-body {
      padding: 0;
    }
  `]
})
export class CardComponent {
  @Input() title: string = '';
  @Input() noPadding: boolean = false;
}
