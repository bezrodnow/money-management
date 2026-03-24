import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../../shared/components/card/card.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { AccountService, Account } from '../../core/services/account.service';
import { TransactionModalComponent } from '../transactions/components/transaction-modal/transaction-modal.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, CardComponent, ButtonComponent, TransactionModalComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private accountService = inject(AccountService);

  accounts = signal<Account[]>([]);
  isModalOpen = signal(false);
  
  totalBalance = computed(() => {
    return this.accounts().reduce((sum, acc) => sum + (Number(acc.balance) || 0), 0);
  });

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.accountService.getAccounts().subscribe({
      next: (data) => {
        this.accounts.set(data);
      },
      error: (err) => {
        console.error('Error loading accounts', err);
      }
    });
  }

  openTransactionModal() {
    this.isModalOpen.set(true);
  }
}
