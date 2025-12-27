import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface LineItem {
  id?: number;
  fullName: string;
  network: string;
  phoneNumber: string;
  status: 'ACTIVE' | 'INACTIVE';
}

@Injectable({
  providedIn: 'root'
})
export class LinesService {
  private apiUrl = `${environment.apiUrl}/lines`;

  constructor(private http: HttpClient) {}

  getAllLines(): Observable<LineItem[]> {
    return this.http.get<LineItem[]>(`${this.apiUrl}/all`);
  }

  getLineById(id: number): Observable<LineItem> {
    return this.http.get<LineItem>(`${this.apiUrl}/${id}`);
  }

  createLine(line: LineItem): Observable<LineItem> {
    return this.http.post<LineItem>(`${this.apiUrl}/create`, line);
  }

  updateLine(id: number, line: LineItem): Observable<LineItem> {
    return this.http.put<LineItem>(`${this.apiUrl}/${id}`, line);
  }

  deleteLine(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getLinesCount(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/count`);
  }
}

