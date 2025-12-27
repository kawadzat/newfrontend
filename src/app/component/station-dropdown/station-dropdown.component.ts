import { Component, OnInit, Input, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-station-dropdown',
  templateUrl: './station-dropdown.component.html',
  styleUrls: ['./station-dropdown.component.css']
})
export class StationDropdownComponent implements OnInit {
  @Input() label: string = 'Station';
  @Input() placeholder: string = 'Select Station';
  @Input() selectedStationId: number | null = null;
  @Output() stationChange = new EventEmitter<number | null>();

  stations: any[] = [];
  loading: boolean = false;
  error: string | null = null;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadStations();
  }

  loadStations(): void {
    this.loading = true;
    this.error = null;
    
    this.http.get<any[]>(`${environment.apiUrl}/station/getAll`).subscribe({
      next: (data) => {
        if (Array.isArray(data)) {
          this.stations = data.map((station: any) => ({
            id: station.id || station.station_id || station.stationId,
            name: station.name || station.stationName || 'Unknown'
          })).filter(station => station.id != null && station.name != null);
          
          console.log('Stations loaded:', this.stations.length);
        } else {
          this.error = 'Invalid data format received';
          this.stations = [];
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error: HttpErrorResponse | any) => {
        console.error('Error loading stations:', error);
        this.loading = false;
        
        if (error instanceof HttpErrorResponse) {
          if (error.status === 401) {
            this.error = 'Authentication required. Please log in.';
          } else {
            this.error = `Failed to load stations (Status: ${error.status})`;
          }
        } else {
          this.error = 'Failed to load stations. Please try again.';
        }
        this.stations = [];
        this.cdr.detectChanges();
      }
    });
  }

  onStationChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const stationId = target.value ? parseInt(target.value, 10) : null;
    this.selectedStationId = stationId;
    this.stationChange.emit(stationId);
  }
}
