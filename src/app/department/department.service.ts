import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Department } from './department';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {
  host: any;

  constructor(private http:HttpClient) { }

getAllDepart()


 {
  const url = `${this.host}/de/all`;
  return this.http.get<any[]>(url);
}


addDepartment(
  formData: any
): Observable<Department | HttpErrorResponse> {
  return this.http.post<Department>(`${environment.apiUrl}/Department/create`, formData);
}



}
