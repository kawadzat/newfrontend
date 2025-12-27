import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Masterregister } from './masterregister';
import { Assert } from './assert';

@Injectable({
  providedIn: 'root'
})
export class MasterregisterService {

  private _baseUrl: string = environment.apiUrl;

  constructor(private http: HttpClient) { }


  
  getMaster(): Observable<Masterregister[]> {
    return this.http.get<Masterregister[]>(`${environment.apiUrl}/api/v1/masterAssert/report`);
  }


  
  getAllBydescript(): Observable<Assert> {
    return this.http.get<Assert>(`${environment.apiUrl}/assert/getAllBydescript`);
  }




}
