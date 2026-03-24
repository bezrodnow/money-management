import { Component, Output, EventEmitter, inject, signal, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TransactionService } from '../../../../core/services/transaction.service';
import { Account } from '../../../../core/services/account.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { InputComponent } from '../../../../shared/components/input/input.component';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-transaction-modal',
  standalone: true,
  imports: [ReactiveFormsModule, CurrencyPipe, ButtonComponent, InputComponent, ModalComponent],
  styleUrl: './transaction-modal.component.css',
  template: `
    <app-modal [isOpen]="isOpen" (isOpenChange)="isOpenChange.emit($event)" title="Log Transaction" [showFooter]="true">
      <form id="txForm" [formGroup]="transactionForm" (ngSubmit)="createTransaction()" class="form-container">
        
        <div class="input-wrapper">
          <label class="label">Transaction Type</label>
          <select formControlName="type" class="native-select">
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div class="input-wrapper">
          <label class="label">Account</label>
          <select formControlName="account_id" class="native-select">
            <option [ngValue]="0" disabled>Select Account</option>
            @for (acc of accounts; track acc.id) {
              <option [ngValue]="acc.id">{{ acc.name }} - {{ acc.balance | currency:acc.currency }}</option>
            }
          </select>
          @if (accounts.length === 0) {
            <p class="error-msg">Please create an account first.</p>
          }
        </div>

        <app-input label="Amount" type="number" formControlName="amount"></app-input>
        <app-input label="Description" placeholder="e.g. Groceries" formControlName="description"></app-input>
        
      </form>
      
      <app-button footer variant="secondary" type="button" (onClick)="closeModal()">Cancel</app-button>
      <app-button footer variant="primary" type="submit" formId="txForm" [disabled]="transactionForm.invalid || isSubmitting()">
        Save Transaction
      </app-button>
    </app-modal>
  `
})
export class TransactionModalComponent {
  private transactionService = inject(TransactionService);
  private fb = inject(FormBuilder);

  private _isOpen = false;
  @Input() 
  set isOpen(val: boolean) {
    this._isOpen = val;
    if (val) {
      this.resetForm();
    }
  }
  get isOpen(): boolean {
    return this._isOpen;
  }
  
  @Output() isOpenChange = new EventEmitter<boolean>();
  @Output() transactionCreated = new EventEmitter<void>();

  @Input() accounts: Account[] = [];

  isSubmitting = signal(false);

  transactionForm = this.fb.nonNullable.group({
    type: ['expense' as 'income' | 'expense', Validators.required],
    account_id: [0, [Validators.required, Validators.min(1)]],
    amount: [0, [Validators.required, Validators.min(0.01)]],
    description: ['']
  });

  closeModal() {
    this.isOpen = false;
    this.isOpenChange.emit(this.isOpen);
  }

  createTransaction() {
    if (this.transactionForm.invalid || this.isSubmitting()) return;

    this.isSubmitting.set(true);
    const formValue = this.transactionForm.getRawValue();
    
    const payload = {
      ...formValue,
      account_id: Number(formValue.account_id),
      amount: Number(formValue.amount)
    };

    this.transactionService.createTransaction(payload).pipe(
      finalize(() => this.isSubmitting.set(false))
    ).subscribe({
      next: () => {
        this.transactionCreated.emit();
        this.closeModal();
      },
      error: (err) => console.error(err)
    });
  }

  private resetForm() {
    this.transactionForm.reset({
      type: 'expense',
      account_id: this.accounts.length > 0 ? this.accounts[0].id : 0,
      amount: 0,
      description: ''
    });
  }
}
