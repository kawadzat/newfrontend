import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

export interface PendingAcknowledgement {
  id?: number;
  assetId: number;
  assetType: string;
  assetName: string;
  issuedTo: string;
  issuedDate: Date;
  acknowledgementStatus: string;
  acknowledgementDate?: Date;
  remarks?: string;
  department: string;
  station: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class PendingAcknowledgementService {
  private _baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // Get all pending acknowledgements
  getAllPendingAcknowledgements(): Observable<PendingAcknowledgement[]> {
    return this.http.get<PendingAcknowledgement[]>(`${this._baseUrl}/api/pending-acknowledgements`)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Update acknowledgement status
  updateAcknowledgement(id: number, acknowledgement: PendingAcknowledgement): Observable<PendingAcknowledgement> {
    return this.http.put<PendingAcknowledgement>(`${this._baseUrl}/api/pending-acknowledgements/${id}`, acknowledgement)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Get acknowledgements by status
  getAcknowledgementsByStatus(status: string): Observable<PendingAcknowledgement[]> {
    return this.http.get<PendingAcknowledgement[]>(`${this._baseUrl}/api/pending-acknowledgements/status/${status}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  getStations(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/station/getAll`);
  }

  getPendingAcknowledgementsByStation(stationId: number): Observable<PendingAcknowledgement[]> {
    return this.http.get<PendingAcknowledgement[]>(`${this._baseUrl}/api/pending-acknowledgements/station/${stationId}`)
      .pipe(
        catchError(this.handleError)
      );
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