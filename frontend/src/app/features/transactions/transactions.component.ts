import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { TransactionService, Transaction } from '../../core/services/transaction.service';
import { AccountService, Account } from '../../core/services/account.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { TableComponent, TableColumn } from '../../shared/components/table/table.component';
import { TransactionModalComponent } from './components/transaction-modal/transaction-modal.component';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [
    TitleCasePipe,
    ButtonComponent,
    CardComponent,
    TableComponent,
    TransactionModalComponent
  ],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.css'
})
export class TransactionsComponent implements OnInit {
  private transactionService = inject(TransactionService);
  private accountService = inject(AccountService);

  transactions = signal<Transaction[]>([]);
  accounts = signal<Account[]>([]);
  isModalOpen = signal(false);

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
    this.isModalOpen.set(true);
  }
}
