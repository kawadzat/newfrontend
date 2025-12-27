import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { PendingAcknowledgementService, PendingAcknowledgement } from '../pending-acknowledgement.service';

import { HttpClient } from '@angular/common/http';
import { AuthenticationService } from 'src/app/service/authentication.service';

@Component({
  selector: 'app-pending-acknowledgement',
  templateUrl: './pending-acknowledgement.component.html',
  styleUrls: ['./pending-acknowledgement.component.css']
})
export class PendingAcknowledgementComponent implements OnInit {
  
  pendingAcknowledgements: PendingAcknowledgement[] = [];
  acknowledgementForm!: FormGroup;
  showAcknowledgementModal = false;
  selectedAcknowledgement: PendingAcknowledgement | null = null;
  loading = false;
  error = '';
  stations: any[] = [];
  selectedStationId: number | null = null;
  dropdownOptions: { label: any; value: any; }[];
  searchTerm: string = '';

  // Modal state and logic for Acknowledge
  showAcknowledgeModal = false;
  acknowledgeRemarks = '';
  acknowledgeDate: string = '';
  acknowledgingItem: PendingAcknowledgement | null = null;

  constructor(
    private fb: FormBuilder,
    private pendingAcknowledgementService: PendingAcknowledgementService,
    private router: Router,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private authenticationService: AuthenticationService,
    private cdr: ChangeDetectorRef,
    
    private http: HttpClient
  ) {
    this.acknowledgementForm = this.fb.group({
      remarks: ['', Validators.required],
      acknowledgementDate: [new Date(), Validators.required]
    });
  }
  ngOnInit(): void {
   this.fetchStations();
  }


  fetchPendingAcknowledgmentsForStation(stationId: number | null): void {
    if (stationId == null) return;
    this.pendingAcknowledgementService.getPendingAcknowledgementsByStation(stationId)
      .subscribe((acks) => {
        this.pendingAcknowledgements = acks;
      });
  }

  onStationChange(): void {
    this.fetchPendingAcknowledgmentsForStation(this.selectedStationId);
  }

  get filteredAcknowledgements(): PendingAcknowledgement[] {
    if (!this.searchTerm) {
      return this.pendingAcknowledgements;
    }
    
    const term = this.searchTerm.toLowerCase();
    return this.pendingAcknowledgements.filter(item => 
      item.assetName.toLowerCase().includes(term) ||
      item.issuedTo.toLowerCase().includes(term) ||
      item.assetId.toString().includes(term) ||
      item.email.toLowerCase().includes(term) ||
      item.department.toLowerCase().includes(term) ||
      item.station.toLowerCase().includes(term)
    );
  }

  clearSearch(): void {
    this.searchTerm = '';
  }

 


  fetchStations(): void {
    this.pendingAcknowledgementService.getStations().subscribe((stations) => {
      console.log(stations);
      if (Array.isArray(stations)) {
        // Check if stations is an array
        this.dropdownOptions = stations.map((station: any) => ({
          label: station.name,
          value: station.id,
        }));
      } else {
        console.error('Stations data is not an array:', stations);
      }
      this.selectedStationId = stations.length > 0 ? stations[0].id : null;
      this.fetchPendingAcknowledgmentsForStation(this.selectedStationId);
     
      console.log(this.dropdownOptions);
      this.cdr.detectChanges(); // Manually trigger change detection
    });
  }


 

  

  
  getStatusSeverity(status: string): string {
    switch (status?.toUpperCase()) {
      case 'PENDING':
        return 'warning';
      case 'ACKNOWLEDGED':
        return 'success';
      case 'OVERDUE':
        return 'danger';
      default:
        return 'info';
    }
  }

  goBack(): void {
    this.router.navigate(['/itinventory']);
  }

  openAcknowledgeModal(item: PendingAcknowledgement) {
    this.acknowledgingItem = item;
    this.acknowledgeRemarks = '';
    this.acknowledgeDate = new Date().toISOString().substring(0, 10); // Default to today
    this.showAcknowledgeModal = true;
  }

  cancelAcknowledge() {
    this.showAcknowledgeModal = false;
    this.acknowledgingItem = null;
    this.acknowledgeRemarks = '';
  }

  submitAcknowledge() {
    if (!this.acknowledgeRemarks.trim()) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Remarks Required',
        detail: 'Please enter remarks before acknowledging.',
        life: 3000
      });
      return;
    }
    if (!this.acknowledgeDate) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Date Required',
        detail: 'Please select a date of acknowledgement.',
        life: 3000
      });
      return;
    }
    if (!this.acknowledgingItem) return;

    const updated: PendingAcknowledgement = {
      ...this.acknowledgingItem,
      acknowledgementStatus: 'ACKNOWLEDGED',
      acknowledgementDate: new Date(this.acknowledgeDate),
      remarks: this.acknowledgeRemarks
    };

    this.pendingAcknowledgementService.updateAcknowledgement(
      this.acknowledgingItem.id!,
      updated
    ).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Acknowledged',
          detail: 'Laptop manually acknowledged.',
          life: 3000
        });
        this.showAcknowledgeModal = false;
        this.acknowledgingItem = null;
        this.fetchPendingAcknowledgmentsForStation(this.selectedStationId);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to manually acknowledge laptop.',
          life: 3000
        });
      }
    });
  }
  
} 