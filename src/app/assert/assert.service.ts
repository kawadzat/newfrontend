import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class AssertService {
  
  private _baseUrl: string = environment.apiUrl;
  
  constructor(private http: HttpClient) { }


  //getByStation
  getAssert(stationId:number): Observable<Response> {
    return this.http.get<Response>(`${environment.apiUrl}/assert/getByStation?stationId=${stationId}`);
  }

  getAssertMin(stationId:number): Observable<Response> {
    return this.http.get<Response>(`${environment.apiUrl}/assert/getByStationMin?stationId=${stationId}`);
  }
  
}
