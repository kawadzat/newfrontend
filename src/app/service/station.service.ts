import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Station } from '../interface/Station';

@Injectable({
  providedIn: 'root',
})
export class StationService {
  constructor(private http: HttpClient) {}

  getStationsList() {
    return this.http.get<any>('/api/stations');
  }

  public createStation(
    formData: FormData
  ): Observable<Station | HttpErrorResponse> {
    return this.http.post<Station>('${this.host}/Station/create', formData);
  }






}
