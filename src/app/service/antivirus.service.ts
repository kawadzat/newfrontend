import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Antivirus } from '../interface/antivirus.interface';

@Injectable({
  providedIn: 'root'
})
export class AntivirusService {
  private _baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // getAllAntivirus(): Observable<Antivirus[]> {
  //   return this.http.get<Antivirus[]>(`${this._baseUrl}/antivirus/all`);
  // }



  getAllAntivirus(): Observable<Antivirus[]> {
    return this.http.get<Antivirus[]>(`${this._baseUrl}/antivirus/all`);
  }









  getAllAntivirusWithLaptopInfo(): Observable<Antivirus[]> {
    return this.http.get<Antivirus[]>(`${this._baseUrl}/antivirus/all-with-laptop-info`);
  }

  getAntivirusById(id: number): Observable<Antivirus> {
    return this.http.get<Antivirus>(`${this._baseUrl}/antivirus/${id}`);
  }

getAntivirusByLaptopId(laptopId: number): Observable<any> {
    return this.http.get<any>(`${this._baseUrl}/antivirus/laptop/${laptopId}`);
  }







  
  createAntivirus(data: Partial<Antivirus>,laptopId:any): Observable<Antivirus | HttpErrorResponse> {
    return this.http.post<Antivirus>(`${this._baseUrl}/antivirus/laptop/${laptopId}`, data);
  }

  updateAntivirus(id: number, data: Partial<Antivirus>): Observable<Antivirus | HttpErrorResponse> {
    return this.http.put<Antivirus>(`${this._baseUrl}/antivirus/update/${id}`, data);
  }

  deleteAntivirus(id: number): Observable<void> {
    return this.http.delete<void>(`${this._baseUrl}/antivirus/delete/${id}`);
  }
} 