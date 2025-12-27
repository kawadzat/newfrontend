import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Checks } from '../interface/checks';

@Injectable({
  providedIn: 'root'
})
export class ChecksService {
  private _baseUrl: string = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getStations(): Observable<any> {
    return this.http.get<any[]>(`${environment.apiUrl}/station/getAll`);
  }



  
  getChecks(): Observable<Checks[]> {
    return this.http.get<Checks[]>(`${environment.apiUrl}/assert/checks/list?stationId=1`);
  }



}


  
