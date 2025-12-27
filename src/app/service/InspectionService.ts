import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
;
import { environment } from 'src/environments/environment';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Inspection } from '../interface/Inspection';

@Injectable({
  providedIn: 'root'
})
export class InspectionService {
  delete$(item: any) {
    throw new Error('Method not implemented.');
  }
  private _baseUrl: string = environment.apiUrl;


  constructor(private http:HttpClient) { }


  public createAssertInspection(formData: FormData): Observable< Inspection  |HttpErrorResponse>{
    return this.http.post<Inspection>(`${this._baseUrl}/AssertInspection/create`,formData);

   }

   

   public getAssertInspection(): Observable<Inspection[] | HttpErrorResponse> {

    return this.http.get<Inspection[]>(`${this._baseUrl}/api/AssertInspection/get`);

  }


  public deleteAssertInspection(userId: number): Observable<any|HttpErrorResponse>{
    return this.http.delete<Inspection>(`${this._baseUrl}/AssertInspection/delete/${userId}`);

   }



 
}
