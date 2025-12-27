import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private _baseUrl: string = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getTask(Task: any): Observable<Response> {
    return this.http.get<Response>(`${environment.apiUrl}/task/taskId}`);
  }

  // getCompletedTasks(id: number): Observable<Response> {
  //   return this.http.get<Response>(
  //     `${environment.apiUrl}/completed-count/${id}`
  //   );
  // }
  // getPendingTasks(id: number): Observable<Response> {
  //   return this.http.get<Response>(`${environment.apiUrl}/pending-count/${id}`);
  // }
  getTaskStatusReport(userId: number) {
    return this.http.get<Response>(
      `${environment.apiUrl}/task/status/report?userId=` + userId
    );
  }
  getUserTaskReport() {
    return this.http.get<Response>(
      `${environment.apiUrl}/task/user-wise-status/report`
    );
    // {{URL}}/task/user-wise-status/report?dateFrom=2024-04-01&dateTo=2026-04-06&userId=1&departmentId=2&stationId=3
  }
  getAllTasks(
    type: string,
    stationId: any,
    deptId: any,
    status?: string
  ): Observable<Response> {
    let params = new HttpParams();
    if (status) {
      params = params.set('status', status);
    }
    if (type == 'assigned') {
      params = params.set('assignedToMe', true);
    }

    if (type == 'owned') {
      params = params.set('ownedByMe', true);
    }
    if (
      (stationId !== '' || stationId != null || stationId != 'undefined') &&
      stationId
    ) {
      params = params.set('stationId', stationId);
    }
    if ((deptId !== '' || deptId != null || deptId != 'undefined') && deptId) {
      params = params.set('departmentId', deptId);
    }

    return this.http.get<Response>(
      `${environment.apiUrl}/task?page=0&size=25&`,
      { params }
    );
  }
  getAllDepartments(): Observable<Response> {
    return this.http.get<Response>(`${environment.apiUrl}/department`);
  }
  getFellowStationAndDepartments(): Observable<Response> {
    return this.http.get<Response>(
      `${environment.apiUrl}/api/v1/user/departmentAndStationFellows`
    );
  }
  //   if u want tasks that are assigned to you
  // {{URL}}/task?page=0&size=1&assignedToMe=true

  // If u want to get the tasks owned by you
  // {{URL}}/task?page=0&size=1&ownedByMe=true

  createTask(formData: any): Observable<any> {
    return this.http.post<Response>(`${environment.apiUrl}/task`, formData);
  }

  editTask(formData: any, selectedTaskId: any): Observable<Response> {
    return this.http.put<Response>(
      `${environment.apiUrl}/task/` + selectedTaskId,
      formData
    );
  }

  deleteTask(selectedTaskId: number): Observable<Response> {
    return this.http.delete<Response>(
      `${environment.apiUrl}/task/` + selectedTaskId
    );
  }
}
