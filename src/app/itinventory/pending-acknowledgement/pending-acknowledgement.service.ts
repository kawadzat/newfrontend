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
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getPendingAcknowledgements(): Observable<PendingAcknowledgement[]> {
    return this.http.get<PendingAcknowledgement[]>(`${this.apiUrl}/api/pending-acknowledgements`)
      .pipe(catchError(this.handleError));
  }

  getPendingAcknowledgementById(id: number): Observable<PendingAcknowledgement> {
    return this.http.get<PendingAcknowledgement>(`${this.apiUrl}/api/pending-acknowledgements/${id}`)
      .pipe(catchError(this.handleError));
  }

  updateAcknowledgement(id: number, acknowledgement: PendingAcknowledgement): Observable<PendingAcknowledgement> {
    return this.http.put<PendingAcknowledgement>(`${this.apiUrl}/api/pending-acknowledgements/${id}`, acknowledgement)
      .pipe(catchError(this.handleError));
  }

  createAcknowledgement(acknowledgement: PendingAcknowledgement): Observable<PendingAcknowledgement> {
    return this.http.post<PendingAcknowledgement>(`${this.apiUrl}/api/pending-acknowledgements`, acknowledgement)
      .pipe(catchError(this.handleError));
  }

  deleteAcknowledgement(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/api/pending-acknowledgements/${id}`)
      .pipe(catchError(this.handleError));
  }

  getAcknowledgementsByStatus(status: string): Observable<PendingAcknowledgement[]> {
    return this.http.get<PendingAcknowledgement[]>(`${this.apiUrl}/api/pending-acknowledgements/status/${status}`)
      .pipe(catchError(this.handleError));
  }

  getAcknowledgementsByUser(userId: string): Observable<PendingAcknowledgement[]> {
    return this.http.get<PendingAcknowledgement[]>(`${this.apiUrl}/api/pending-acknowledgements/user/${userId}`)
      .pipe(catchError(this.handleError));
  }

  getPendingAcknowledgementsByStation(stationId: number) {
    return this.http.get<PendingAcknowledgement[]>(`${this.apiUrl}/laptop/pending-acknowledgment/${stationId}`);
  }


  

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';
    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage = error.error?.message || `Server returned code ${error.status}, error message is: ${error.message}`;
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
} 