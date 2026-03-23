import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AccountService, Account } from '../../core/services/account.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { InputComponent } from '../../shared/components/input/input.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CurrencyPipe,
    ButtonComponent,
    InputComponent,
    CardComponent,
    ModalComponent
  ],
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.css'
})
export class AccountsComponent implements OnInit {
  private accountService = inject(AccountService);
  private fb = inject(FormBuilder);

  accounts = signal<Account[]>([]);
  isModalOpen = signal(false);
  isSubmitting = signal(false);
  
  accountForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    type: ['Checking', Validators.required],
    balance: [0, Validators.required],
    currency: ['USD', Validators.required]
  });

  ngOnInit() {
    this.loadAccounts();
  }

  loadAccounts() {
    this.accountService.getAccounts().subscribe({
      next: (data) => this.accounts.set(data),
      error: (err) => console.error(err)
    });
  }

  openCreateModal() {
    this.resetForm();
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  createAccount() {
    if (this.accountForm.invalid || this.isSubmitting()) return;
    
    this.isSubmitting.set(true);
    const formValue = this.accountForm.getRawValue();

    this.accountService.createAccount(formValue).pipe(
      finalize(() => this.isSubmitting.set(false))
    ).subscribe({
      next: (created) => {
        this.accounts.update(accs => [...accs, created]);
        this.closeModal();
      },
      error: (err) => console.error(err)
    });
  }
  
  private resetForm() {
    this.accountForm.reset({
      name: '',
      type: 'Checking',
      balance: 0,
      currency: 'USD'
    });
  }

  deleteAccount(id: number) {
    if (confirm('Are you sure you want to delete this account?')) {
      this.accountService.deleteAccount(id).subscribe({
        next: () => {
          this.accounts.update(accs => accs.filter(a => a.id !== id));
        },
        error: (err) => alert(err.error?.detail || 'Failed to delete account')
      });
    }
  }
}
