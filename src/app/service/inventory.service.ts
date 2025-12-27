import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Centralinventorystationerypens } from '../interface/centralinventorystationerypens';
import { environment } from 'src/environments/environment';
import { Centralinventorystationeryict } from '../interface/centralinventorystationerypensict';
import { Centralinventorydt } from '../interface/centralinventorydt';
import { Centralinventoryconsumables } from '../interface/Centralinventoryconsumables';




@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  //central stores pens get all
  private _baseUrl: string = environment.apiUrl;

  constructor(private http: HttpClient) {}


  getcentralinventorystationerypens(): Observable<
    Centralinventorystationerypens[]
  > {
    return this.http.get<Centralinventorystationerypens[]>(
      `${environment.apiUrl}/ctspens/all`
    );
  }


  //add method
  public addcentralinventorystationerypen(
    formData: FormData
  ): Observable<Centralinventorystationerypens | HttpErrorResponse> {
    return this.http.post<Centralinventorystationerypens>(
      `${this._baseUrl}/ctspens/create`,
      formData
    );
  }

  getcentralinventorystationerypen(): Observable<
    Centralinventorystationerypens[]
  > {
    return this.http.get<Centralinventorystationerypens[]>('');
    //getall pens table display
  }

  deletecentralinventorystationerypen(id: number): Observable<any> {
    const url = `wkwkek/wew/${id}`;
    return this.http.delete(url);
  }

  updatecentralinventorystationerypen(
    id: number,
    updatedItem: Centralinventorystationerypens
  ): Observable<Centralinventorystationerypens> {
    const url = `wkwkek/wew/${id}`;
    return this.http.put<Centralinventorystationerypens>(url, updatedItem);
  }



  //central stores ict

    //add methods 
    public addcentralinventorydt(
      formData: FormData
    ): Observable<Centralinventorydt | HttpErrorResponse> {
      return this.http.post<Centralinventorydt>(
        `${this._baseUrl}/ctsdt/create`,
        formData
      );
    }


    
    //add method
    public addcentralinventorystationeryict(
      formData: FormData
    ): Observable<Centralinventorystationeryict | HttpErrorResponse> {
      return this.http.post<Centralinventorystationeryict>(
        `${this._baseUrl}/ctsict/create`,
        formData
      );
    }


    
    
    //add method
    public addcentralinventoryconsumables(
      formData: FormData
    ): Observable<Centralinventoryconsumables | HttpErrorResponse> {
      return this.http.post<Centralinventoryconsumables>(
        `${this._baseUrl}/ctsict/create`,
        formData
      );
    }




//get methods
    













  getcentralinventoryict(): Observable<Centralinventorystationerypens[]> {
    return this.http.get<Centralinventorystationerypens[]>('wkwkek/wew');
  }

  deletecentralict(id: number): Observable<any> {
    const url = `wkwkek/wew/${id}`;
    return this.http.delete(url);
  }

  updatecentralict(
    id: number,
    updatedItem: Centralinventorystationerypens
  ): Observable<Centralinventorystationerypens> {
    const url = `wkwkek/wew/${id}`;
    return this.http.put<Centralinventorystationerypens>(url, updatedItem);
  }


}
