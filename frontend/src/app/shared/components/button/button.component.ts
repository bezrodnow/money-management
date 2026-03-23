import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  template: `
    <button
      [type]="type"
      [attr.form]="formId || null"
      [disabled]="disabled"
      [class]="'btn ' + variant + ' ' + size"
      (click)="onClick.emit($event)"
    >
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-family);
      font-weight: 500;
      border: none;
      border-radius: var(--border-radius-md);
      cursor: pointer;
      transition: all 0.2s ease-in-out;
      outline: none;
    }
    
    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    /* Sizes */
    .sm { padding: var(--spacing-2) var(--spacing-3); font-size: 0.875rem; }
    .md { padding: var(--spacing-3) var(--spacing-4); font-size: 1rem; }
    .lg { padding: var(--spacing-4) var(--spacing-5); font-size: 1.125rem; }

    /* Variants */
    .primary {
      background: var(--accent-primary);
      color: white;
      box-shadow: var(--shadow-md);
    }
    .primary:hover:not(:disabled) {
      background: var(--accent-primary-hover);
      transform: translateY(-1px);
      box-shadow: var(--shadow-lg);
    }

    .secondary {
      background: var(--bg-secondary);
      color: var(--text-primary);
      border: 1px solid var(--border-color);
    }
    .secondary:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.1);
    }
    
    .danger {
      background: var(--danger);
      color: white;
    }
    .danger:hover:not(:disabled) {
      filter: brightness(1.1);
    }
  `]
})
export class ButtonComponent {
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() formId?: string;
  @Input() disabled: boolean = false;
  @Input() variant: 'primary' | 'secondary' | 'danger' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Output() onClick = new EventEmitter<Event>();
}
