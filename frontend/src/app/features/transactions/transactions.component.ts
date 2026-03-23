import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { TitleCasePipe, CurrencyPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TransactionService, Transaction } from '../../core/services/transaction.service';
import { AccountService, Account } from '../../core/services/account.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { InputComponent } from '../../shared/components/input/input.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { TableComponent, TableColumn } from '../../shared/components/table/table.component';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TitleCasePipe,
    CurrencyPipe,
    ButtonComponent,
    InputComponent,
    CardComponent,
    ModalComponent,
    TableComponent
  ],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.css'
})
export class TransactionsComponent implements OnInit {
  private transactionService = inject(TransactionService);
  private accountService = inject(AccountService);
  private fb = inject(FormBuilder);

  transactions = signal<Transaction[]>([]);
  accounts = signal<Account[]>([]);
  isModalOpen = signal(false);
  isSubmitting = signal(false);

  tableData = computed(() => {
    const accounts = this.accounts();
    return this.transactions().map(t => {
      const account = accounts.find(a => a.id === t.account_id);
      return {
        ...t,
        accountName: account ? account.name : 'Unknown',
        date: new Date(t.date).toLocaleDateString(),
        amount: t.type === 'expense' ? `-$${t.amount}` : `+$${t.amount}`
      };
    });
  });

  columns: TableColumn[] = [
    { field: 'date', header: 'Date' },
    { field: 'accountName', header: 'Account' },
    { field: 'description', header: 'Description' },
    { field: 'amount', header: 'Amount' }
  ];

  transactionForm = this.fb.nonNullable.group({
    type: ['expense' as 'income' | 'expense', Validators.required],
    account_id: [0, [Validators.required, Validators.min(1)]],
    amount: [0, [Validators.required, Validators.min(0.01)]],
    description: ['']
  });

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.transactionService.getTransactions().subscribe({
      next: (data) => this.transactions.set(data),
      error: (err) => console.error(err)
    });

    this.accountService.getAccounts().subscribe({
      next: (data) => this.accounts.set(data),
      error: (err) => console.error(err)
    });
  }

  openCreateModal() {
    this.resetForm();
    this.isModalOpen.set(true);
    const accountsData = this.accounts();
    if (accountsData.length > 0) {
      this.transactionForm.patchValue({ account_id: accountsData[0].id });
    }
  }

  closeModal() {
    this.isModalOpen.set(false);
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
        this.loadData();
        this.closeModal();
      },
      error: (err) => console.error(err)
    });
  }

  private resetForm() {
    this.transactionForm.reset({
      type: 'expense',
      account_id: 0,
      amount: 0,
      description: ''
    });
  }
}
