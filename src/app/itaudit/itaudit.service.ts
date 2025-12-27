import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ItauditService {
  [x: string]: any;

  private _baseUrl: string = environment.apiUrl;
  
  constructor(private http: HttpClient) { }
  

  
  getLogs(): Observable<any[]> {
    return this['http'].get<any[]>(`${environment.apiUrl}/api/v1/admin/logs/list`);
  }



//pull from this end point
  

}
