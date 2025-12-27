import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { License, LicenseStatus } from '../interface/license.interface';

@Injectable({
  providedIn: 'root'
})
export class LicenceService {

  private baseUrl = `${environment.apiUrl}/licence`;


  constructor(private http: HttpClient) { }
  assignLicenseToLaptop(licenseId: number, laptopId: number): Observable<License> {
    return this.http.post<License>(`${this.baseUrl}/create/assign/laptop/${laptopId}`, {})
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    // You can customize this as needed
    return throwError(() => error);
  }







  getAllLicenses(): Observable<License[]> {
    return this.http.get<License[]>(`${this.baseUrl}/all-with-detailed-laptop-info`)
      .pipe(
        catchError(this.handleError)
      );
  }

  createLicense(licenseData: any): Observable<License> {
    const laptopId = licenseData.laptopId;
    return this.http.post<License>(`${this.baseUrl}/create/assign/laptop/${laptopId}`, licenseData)
      .pipe(
        catchError(this.handleError)
      );
  }

  updateLicense(licenseId: number, licenseData: any): Observable<License> {
    return this.http.put<License>(`${this.baseUrl}/${licenseId}`, licenseData)
      .pipe(
        catchError(this.handleError)
      );
  }

  deleteLicense(licenseId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${licenseId}`)
      .pipe(
        catchError(this.handleError)
      );
  }










}


