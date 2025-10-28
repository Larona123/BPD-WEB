import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateRisks, Risk } from '../models/risk.model';

@Injectable({
  providedIn: 'root'
})
export class RisksService {
  deleteRisk(arg0: number) {
    throw new Error('Method not implemented.');
  }
private apiUrl = 'http://localhost:8080/api/risks';

  constructor(private http: HttpClient) {}

  getAllRisks(): Observable<Risk[]> {
    return this.http.get<Risk[]>(this.apiUrl);
  }

  getRiskById(id: number): Observable<Risk> {
    return this.http.get<Risk>(`${this.apiUrl}/${id}`);
}

 createRisk(risk: CreateRisks): Observable<CreateRisks> {
    return this.http.post<CreateRisks>(this.apiUrl, risk);
  }

  countRisks(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/count`);
  }
}