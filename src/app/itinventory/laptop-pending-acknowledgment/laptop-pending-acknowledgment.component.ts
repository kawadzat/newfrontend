import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { LaptopPendingAcknowledgementService, LaptopPendingAcknowledgement, AcknowledgementRequest } from './laptop-pending-acknowledgment.service';
import { SignaturePad } from 'angular2-signaturepad';
import { LaptopService } from '../laptop.service';

@Component({
  selector: 'app-laptop-pending-acknowledgment',
  templateUrl: './laptop-pending-acknowledgment.component.html',
  styleUrls: ['./laptop-pending-acknowledgment.component.css']
})
export class LaptopPendingAcknowledgementComponent implements OnInit {
  
  pendingLaptops: LaptopPendingAcknowledgement[] = [];
  loading = false;
  error = '';
  searchTerm: string = '';
  selectedStationName: string | null = null;
  stations: any[] = [];
  dropdownOptions: { label: string; value: string }[] = [];
  showAllStations = false;

  // Modal state
  showAcknowledgeModal = false;
  acknowledgeRemarks = '';
  acknowledgingLaptop: LaptopPendingAcknowledgement | null = null;
  acknowledgeDate: Date = new Date();

  @ViewChild('signaturePad') signaturePad: SignaturePad;
  signaturePadOptions: Object = {
    'minWidth': 1,
    'canvasWidth': 400,
    'canvasHeight': 150
  };
  signatureData: string = '';


  constructor(
    private laptopPendingAcknowledgementService: LaptopPendingAcknowledgementService,
    private laptopService: LaptopService,
    private router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.fetchStations();
  }

  fetchStations(): void {
    console.log('Fetching stations...');
    this.laptopPendingAcknowledgementService.getStations().subscribe({
      next: (stations) => {
        console.log('Stations fetched successfully:', stations);
        this.stations = stations;
        this.dropdownOptions = stations.map(station => ({
          label: station.name,
          value: station.name
        }));
        if (stations.length > 0) {
          this.selectedStationName = stations[0].name;
          console.log('Selected station name:', this.selectedStationName);
          this.fetchPendingLaptops();
        }
      },
      error: (error) => {
        console.error('Error fetching stations:', error);
        this.error = 'Failed to fetch stations';
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: this.error,
          life: 3000
        });
      }
    });
  }

  fetchPendingLaptops(): void {
    console.log('Fetching pending laptops for station:', this.selectedStationName);
    this.loading = true;
    if (this.selectedStationName) {
      this.laptopPendingAcknowledgementService.getPendingLaptopsByStation(this.selectedStationName).subscribe({
        next: (laptops) => {
          console.log('Laptops fetched successfully:', laptops);
          this.pendingLaptops = laptops.filter(laptop => 
            laptop.acknowledgementStatus === 'PENDING_ACKNOWLEDGMENT' || 
            laptop.status === 'PENDING_ACKNOWLEDGMENT'
          );
          console.log('Filtered pending laptops:', this.pendingLaptops);
          this.loading = false;
        },
        error: (error) => {
          console.error('Error fetching pending laptops:', error);
          this.error = 'Failed to fetch pending laptops';
          this.loading = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: this.error,
            life: 3000
          });
        }
      });
    } else {
      console.log('No station selected, cannot fetch laptops');
      this.loading = false;
    }
  }

  onStationChange(): void {
    this.fetchPendingLaptops();
  }

  drawComplete() {
    this.signatureData = this.signaturePad.toDataURL();
  }

  clearSignature() {
    this.signaturePad.clear();
    this.signatureData = '';
  }

  // Open modal for remarks
  acknowledgeLaptop(laptop: LaptopPendingAcknowledgement): void {
    this.acknowledgingLaptop = laptop;
    this.acknowledgeRemarks = '';
    this.acknowledgeDate = new Date(); // Set to today by default
    this.signatureData = '';
    this.showAcknowledgeModal = true;
  }

  // Submit manual acknowledge
  submitAcknowledge(): void {
    if (!this.acknowledgingLaptop) return;
    const remarks = this.acknowledgeRemarks.trim();
    if (!remarks) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Remarks Required',
        detail: 'Please enter remarks before acknowledging.',
        life: 3000
      });
      return;
    }
    if (this.signaturePad.isEmpty()) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Signature Required',
        detail: 'Please provide your e-signature before acknowledging.',
        life: 3000
      });
      return;
    }
    this.signatureData = this.signaturePad.toDataURL();
    this.laptopPendingAcknowledgementService.manualAcknowledgeLaptop(
      this.acknowledgingLaptop.id,
      remarks,
      this.acknowledgeDate,
      this.signatureData
    ).subscribe({
      next: () => {
        // After successful acknowledgment, change laptop status from PENDING_ACKNOWLEDGMENT to ISSUED
        if (this.acknowledgingLaptop && this.acknowledgingLaptop.id) {
          this.laptopService.changeLaptopStatus(this.acknowledgingLaptop.id, 'ISSUED').subscribe({
            next: () => {
              this.messageService.add({
                severity: 'success',
                summary: 'Acknowledged',
                detail: 'Laptop acknowledged and status updated to ISSUED.',
                life: 3000
              });
              this.showAcknowledgeModal = false;
              this.acknowledgingLaptop = null;
              this.fetchPendingLaptops(); // Refresh the pending laptops list
            },
            error: (statusError) => {
              console.error('Failed to update laptop status:', statusError);
              this.messageService.add({
                severity: 'warn',
                summary: 'Partial Success',
                detail: 'Laptop acknowledged but failed to update status.',
                life: 3000
              });
              this.showAcknowledgeModal = false;
              this.acknowledgingLaptop = null;
              this.fetchPendingLaptops();
            }
          });
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Unable to update laptop status - laptop information missing.',
            life: 3000
          });
        }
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

  cancelAcknowledge(): void {
    this.showAcknowledgeModal = false;
    this.acknowledgingLaptop = null;
    this.acknowledgeRemarks = '';
  }

  get filteredLaptops(): LaptopPendingAcknowledgement[] {
    if (!this.searchTerm) {
      return this.pendingLaptops;
    }
    
    const term = this.searchTerm.toLowerCase();
    return this.pendingLaptops.filter(laptop => 
      laptop.serialNumber.toLowerCase().includes(term) ||
      laptop.manufacturer.toLowerCase().includes(term) ||
      laptop.model.toLowerCase().includes(term) ||
      laptop.issuedTo.toLowerCase().includes(term) ||
      laptop.email.toLowerCase().includes(term) ||
      laptop.department.toLowerCase().includes(term)
    );
  }

  getStatusSeverity(status: string): string {
    switch (status?.toUpperCase()) {
      case 'PENDING_ACKNOWLEDGMENT':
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

  clearSearch(): void {
    this.searchTerm = '';
  }

} 