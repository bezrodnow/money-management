import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Account {
  id: number;
  user_id: number;
  name: string;
  type: string;
  balance: number;
  currency: string;
}

export interface AccountCreate {
  name: string;
  type: string;
  balance?: number;
  currency?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private apiUrl = 'http://localhost:8000/api/v1/accounts';

  constructor(private http: HttpClient) {}

  getAccounts(skip = 0, limit = 100): Observable<Account[]> {
    return this.http.get<Account[]>(`${this.apiUrl}/?skip=${skip}&limit=${limit}`);
  }

  createAccount(account: AccountCreate): Observable<Account> {
    return this.http.post<Account>(`${this.apiUrl}/`, account);
  }

  deleteAccount(id: number): Observable<Account> {
    return this.http.delete<Account>(`${this.apiUrl}/${id}`);
  }
}
