import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ChecksService {

  private _baseUrl: string = environment.apiUrl;

  constructor(private http: HttpClient) { }




  getStations(): Observable<any> {
    return this.http.get<any[]>(`${environment.apiUrl}/station/getAll`);
  }

  getStationsChecks(selectedStationId: number): Observable<any> {
    return this.http.get<any[]>(`${environment.apiUrl}/assert/checks?stationId=${selectedStationId}`);
  }

  addCheck(assertId: number): Observable<any> {
    return this.http.post<any[]>(`${environment.apiUrl}/assert/checks/create?assetId=${assertId}`,"");
  }
}
