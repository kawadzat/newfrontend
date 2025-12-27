import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ICTAssert } from '../interface/ictassert';

@Injectable({
  providedIn: 'root'
})
export class ICTAssertService {
  private _baseUrl: string = environment.apiUrl;


  constructor(private http:HttpClient) { }



  public getAllICTAsserts(): Observable<ICTAssert[]> {
    return this.http.get<ICTAssert[]>(`${this._baseUrl}/ictassets/all`);
  }

  public addICTAssert(ictAssert: ICTAssert): Observable<ICTAssert> {
    // return this.http.post<ICTAssert>(`${this._baseUrl}/ictassets/create`, ictAssert);
    return this.http.post<ICTAssert>(`${this._baseUrl}/ictassets/create`, ictAssert);

  }



} 