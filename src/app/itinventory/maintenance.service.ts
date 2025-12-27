import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export enum MaintenanceType {
  PREVENTIVE = 'PREVENTIVE',
  CORRECTIVE = 'CORRECTIVE',
  EMERGENCY = 'EMERGENCY',
  UPGRADE = 'UPGRADE'
}

export enum MaintenanceStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum MaintenancePriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface Maintenance {
  id?: number;
  maintenanceType: MaintenanceType;
  description: string;
  scheduledDate: string;
  completedDate?: string;
  technicianName?: string;
  status: MaintenanceStatus;
  priority?: MaintenancePriority;
  notes?: string;
  laptopId: number;
}

@Injectable({
  providedIn: 'root'
})
export class MaintenanceService {

  private _baseUrl: string = environment.apiUrl;  
  constructor(private http: HttpClient) { }

  // Get all maintenance entries for a laptop
  getMaintenanceByLaptopId(laptopId: number): Observable<Maintenance[]> {
    return this.http.get<Maintenance[]>(`${this._baseUrl}/laptop/${laptopId}`);
  }

  // Add new maintenance entry to a specific laptop
  addMaintenanceToLaptop(laptopId: number, maintenance: Maintenance): Observable<Maintenance> {
    return this.http.post<Maintenance>(`${this._baseUrl}/laptop/${laptopId}`, maintenance);
  }

  // Add new maintenance entry
  addMaintenance(maintenance: Maintenance,laptopId:number): Observable<Maintenance> {
    return this.http.post<Maintenance>(`${this._baseUrl}/maintenance/laptop/${laptopId}`, maintenance);
  }

  // Update maintenance entry
  updateMaintenance(id: number, maintenance: Maintenance): Observable<Maintenance> {
    return this.http.put<Maintenance>(`${this._baseUrl}/${id}`, maintenance);
  }

  // Delete maintenance entry
  deleteMaintenance(id: number): Observable<void> {
    return this.http.delete<void>(`${this._baseUrl}/${id}`);
  }

  // Get all maintenance entries
  getAllMaintenance(): Observable<Maintenance[]> {
    return this.http.get<Maintenance[]>(`${this._baseUrl}/maintenance/all`);
  }

  // Get maintenance by ID
  getMaintenanceById(id: number): Observable<Maintenance> {
    return this.http.get<Maintenance>(`${this._baseUrl}/${id}`);
  }
} 