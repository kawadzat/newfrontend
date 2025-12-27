import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Fleet } from './fleet';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FleetService {
  private _baseUrl: string = environment.apiUrl;
  host: any;

  constructor(private http: HttpClient) { }


  
  addVehicle(
    formData: any
  ): Observable<Fleet | HttpErrorResponse> {
    return this.http.post<Fleet>(`${environment.apiUrl}/vehicle/create`, formData);
  }


  getAllVehicles() {
    const url = `${this.host}/purchase-requisition/all`;
    return this.http.get<any[]>(url);
  }





}