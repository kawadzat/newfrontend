import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { SslCertificate } from '../interface/sslcertificate.interface';

@Injectable({ providedIn: 'root' })
export class SslCertificateService {
  private baseUrl = `${environment.apiUrl}/sslcertificate`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<SslCertificate[]> {
    return this.http
      .get<SslCertificate[]>(`${this.baseUrl}/all`)
      .pipe(catchError(this.handleError));
  }

  create(certificate: Partial<SslCertificate>): Observable<SslCertificate> {
    return this.http
      .post<SslCertificate>(`${this.baseUrl}/create`, certificate)
      .pipe(catchError(this.handleError));
  }

  update(id: number, certificate: Partial<SslCertificate>): Observable<SslCertificate> {
    return this.http
      .put<SslCertificate>(`${this.baseUrl}/${id}`, certificate)
      .pipe(catchError(this.handleError));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.baseUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    return throwError(() => error);
  }
}



