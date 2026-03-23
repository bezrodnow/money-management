import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Transaction {
  id: number;
  account_id: number;
  category_id?: number | null;
  amount: number;
  date: string;
  description?: string;
  type: string;
}

export interface TransactionCreate {
  account_id: number;
  category_id?: number | null;
  amount: number;
  type: string;
  description?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private apiUrl = 'http://localhost:8000/api/v1/transactions';

  constructor(private http: HttpClient) {}

  getTransactions(skip = 0, limit = 100): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.apiUrl}/?skip=${skip}&limit=${limit}`);
  }

  createTransaction(transaction: TransactionCreate): Observable<Transaction> {
    return this.http.post<Transaction>(`${this.apiUrl}/`, transaction);
  }
}
