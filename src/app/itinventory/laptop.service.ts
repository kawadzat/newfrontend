import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Laptop, LaptopModel } from '../interface/laptop.interface';


@Injectable({
  providedIn: 'root'
})
export class LaptopService {
  private _baseUrl: string = environment.apiUrl;  

  constructor(private http: HttpClient, private messageService: MessageService) { }

  public getAllLaptops(): Observable<Laptop[]> {
    return this.http.get<Laptop[]>(`${this._baseUrl}/laptop/getAll`);
  }

public addLaptop(formData: any): Observable<any | HttpErrorResponse> {
  return this.http.post<any>(`${environment.apiUrl}/laptop/create`, formData);
}

  addAssetList(formData: any): Observable<any | HttpErrorResponse> {
    return this.http.post<any>(`${environment.apiUrl}/api/v1/laptoplist/create`, formData);
  }

  public updateLaptop(laptop: Laptop): Observable<Laptop> {
    return this.http.put<Laptop>(`${this._baseUrl}/laptop/update/${laptop.id}`, laptop);
  }

  public deleteLaptop(id: number): Observable<void> {
    return this.http.delete<void>(`${this._baseUrl}/laptop/delete/${id}`);
  }

  public getAllLaptop(id: number): Observable<Laptop> {
    return this.http.get<Laptop>(`${this._baseUrl}/laptop/getById/${id}`);
  }

  getLaptoplist(): Observable<LaptopModel[]> {
    return this.http.get<LaptopModel[]>(`${environment.apiUrl}/laptoplist/all`);  }

  addLaptopList(formData: Partial<LaptopModel>): Observable<LaptopModel | HttpErrorResponse> {
    return this.http.post<LaptopModel>(`${environment.apiUrl}/laptoplist/create`, formData);
  }


getAllLaptopWithRETIRED(): Observable<Laptop[]> {
  return this.http.get<Laptop[]>(`${this._baseUrl}/laptop/all-retired`);}

getAllLaptopWithISSUED(): Observable<Laptop[]> {
  return this.http.get<Laptop[]>(`${this._baseUrl}/laptop/issued`);
}

getAllLaptopWithMaintenance(): Observable<Laptop[]> {
  return this.http.get<Laptop[]>(`${this._baseUrl}/laptop/all-maintenance`);}

  // Get total count of laptops
  public getLaptopCount(): Observable<number> {
    return this.http.get<number>(`${this._baseUrl}/laptop/count`);
  }

  // Issue a laptop (set status to ISSUED)
  public issueLaptop(laptop: Laptop): Observable<Laptop> {
    // This assumes the backend updates the status to ISSUED
    return this.updateLaptop(laptop);
  }

  // Change the status of a laptop using the new endpoint
  public changeLaptopStatus(laptopId: number, status: string) {
    return this.http.put<any>(`${this._baseUrl}/laptop/${laptopId}/status`, { status });
  }




}
