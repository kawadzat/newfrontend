import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

export interface LaptopPendingAcknowledgement {
  id: number;
  serialNumber: string;
  manufacturer: string;
  model: string;
  issuedTo: string;
  issuedDate: Date;
  department: string;
  station: string;
  email: string;
  status: string;
  acknowledgementStatus: string;
  remarks?: string;
  signature?: string;
  acknowledgedBy?: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    roleName?: string;
  };
}

export interface AcknowledgementRequest {
  acknowledgementDate: Date;
  remarks: string;
}

@Injectable({
  providedIn: 'root'
})
export class LaptopPendingAcknowledgementService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // Get all laptops pending acknowledgment using the correct endpoint
  getPendingLaptops(): Observable<LaptopPendingAcknowledgement[]> {
    console.log('Fetching pending laptops from:', `${this.apiUrl}/laptop/acknowledgment-state`);
    return this.http.get<LaptopPendingAcknowledgement[]>(`${this.apiUrl}/laptop/acknowledgment-state`)
      .pipe(catchError(this.handleError));
  }

  // Get all laptops pending acknowledgment for a specific station by station name
  getPendingLaptopsByStation(stationName: string): Observable<LaptopPendingAcknowledgement[]> {
    console.log('Fetching pending laptops for station:', stationName, 'from:', `${this.apiUrl}/laptop/pending-acknowledgment/${stationName}`);
    return this.http.get<LaptopPendingAcknowledgement[]>(`${this.apiUrl}/laptop/pending-acknowledgment/${stationName}`)
      .pipe(catchError(this.handleError));
  }

  // Manual acknowledge a specific laptop
  manualAcknowledgeLaptop(laptopId: number, remarks: string, acknowledgementDate: Date, signature: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/laptop/id/${laptopId}/manual-acknowledge`, { remarks, acknowledgementDate, signature })
      .pipe(catchError(this.handleError));
  }

  // Get stations for dropdown
  getStations(): Observable<any[]> {
    console.log('Fetching stations from:', `${this.apiUrl}/station/getAll`);
    return this.http.get<any[]>(`${this.apiUrl}/station/getAll`)
      .pipe(catchError(this.handleError));
  }

  // Get laptop details by ID
  getLaptopById(laptopId: number): Observable<LaptopPendingAcknowledgement> {
    return this.http.get<LaptopPendingAcknowledgement>(`${this.apiUrl}/api/laptops/${laptopId}`)
      .pipe(catchError(this.handleError));
  }

  // Update laptop status
  updateLaptopStatus(laptopId: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/api/laptops/${laptopId}/status`, { status })
      .pipe(catchError(this.handleError));
  }

  // Get acknowledgment history for a laptop
  getAcknowledgmentHistory(laptopId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/api/laptops/${laptopId}/acknowledgment-history`)
      .pipe(catchError(this.handleError));
  }

  // Get all acknowledged laptops
  getAcknowledgedLaptops(): Observable<LaptopPendingAcknowledgement[]> {
    return this.http.get<LaptopPendingAcknowledgement[]>(`${this.apiUrl}/laptop/issued`)
      .pipe(catchError(this.handleError));
  }

  // Handle errors
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = error.error.message;
    } else {
      // Server-side error
      errorMessage = error.error?.message || `Server returned code ${error.status}, error message is: ${error.message}`;
    }
    
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
} 