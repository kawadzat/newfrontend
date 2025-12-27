import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Antivirus } from '../../interface/antivirus.interface';
import { AntivirusService } from '../../service/antivirus.service';
import { Laptop } from '../../interface/laptop.interface';
import { LaptopService } from '../laptop.service';

@Component({
  selector: 'app-antivirus',
  templateUrl: './antivirus.component.html',
  styleUrls: ['./antivirus.component.css']
})
export class AntivirusComponent implements OnInit {

  goback() {
    this.router.navigate(['/itinventory']);
  }

  antivirusList: Antivirus[] = [];
  laptops: Laptop[] = [];
  showAntivirusModal = false;
  antivirusForm!: FormGroup;
  loading: boolean = true;
  error: string = '';
  selectedAntivirus: Antivirus | null = null;
  isEditMode: boolean = false;
  searchTerm: string = '';

  statusList: string[] = ['ACTIVE', 'INACTIVE', 'EXPIRED', 'PENDING_RENEWAL'];
  vendorList: string[] = ['McAfee', 'Norton', 'Kaspersky', 'Avast', 'AVG', 'Bitdefender', 'Trend Micro', 'ESET', 'Other'];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private antivirusService: AntivirusService,
    private laptopService: LaptopService,
    private router: Router,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {

    this.antivirusForm = this.fb.group({
      name: ['', Validators.required],
      key: ['', Validators.required],
      version: [''],
      vendor: [''],
      status: ['ACTIVE', Validators.required],
      isInstalled: [false],
      licenseExpirationDate: [''],
      renewTimeInterval: [12],
      laptopId: ['']
    });
  }

  ngOnInit(): void {
    this.loadAntivirusList();
    this.loadLaptops();
  }

  loadAntivirusList(): void {
    this.loading = true;
    this.error = '';
    this.antivirusService.getAllAntivirus().subscribe({
      next: (data: any) => {
        console.log('Antivirus data received:', data);
        console.log('Data type:', typeof data);
        console.log('Is array?', Array.isArray(data));
        
        // Handle different response structures
        let processedList: Antivirus[] = [];
        
        if (!data) {
          console.warn('Received null or undefined data');
          processedList = [];
        } else if (Array.isArray(data)) {
          processedList = data;
        } else if (data.antivirusList && Array.isArray(data.antivirusList)) {
          processedList = data.antivirusList;
        } else if (data.data && Array.isArray(data.data)) {
          processedList = data.data;
        } else if (data.content && Array.isArray(data.content)) {
          processedList = data.content;
        } else if (data.body && Array.isArray(data.body)) {
          processedList = data.body;
        } else if (typeof data === 'object') {
          // If it's a single object, wrap it in an array
          console.warn('Received single object instead of array, wrapping it');
          processedList = [data];
        } else {
          console.warn('Unexpected antivirus data structure:', data);
          processedList = [];
        }
        
        this.antivirusList = processedList;
        console.log('Processed antivirus list:', this.antivirusList);
        console.log('Number of antivirus records:', this.antivirusList.length);
        
        if (this.antivirusList.length === 0) {
          console.log('No antivirus records found in response');
        }
        
        this.loading = false;
        this.error = '';
      },
      error: (error: HttpErrorResponse) => {
        console.error('Error loading antivirus list:', error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
        console.error('Error details:', error.error);
        
        this.error = 'Failed to load antivirus list';
        this.antivirusList = [];
        this.loading = false;
        
        let errorMessage = 'Failed to load antivirus list.';
        if (error.status === 401) {
          errorMessage = 'Authentication required. Please log in again.';
        } else if (error.status === 403) {
          errorMessage = 'You do not have permission to view antivirus list.';
        } else if (error.status === 404) {
          errorMessage = 'Antivirus endpoint not found.';
        } else if (error.error?.message) {
          errorMessage = error.error.message;
        }
        
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: errorMessage,
          life: 5000
        });
      }
    });
  }

  loadLaptops(): void {
    this.laptopService.getAllLaptops().subscribe({
      next: (data) => {
        this.laptops = data;
      },
      error: (error) => {
        console.error('Error loading laptops:', error);
      }
    });
  }

  openAddAntivirusModal(): void {
    this.isEditMode = false;
    this.selectedAntivirus = null;
    this.antivirusForm.reset({
      status: 'ACTIVE',
      isInstalled: false,
      renewTimeInterval: 12
    });
    this.showAntivirusModal = true;
  }

  openEditAntivirusModal(antivirus: Antivirus): void {
    this.isEditMode = true;
    this.selectedAntivirus = antivirus;
    this.antivirusForm.patchValue({
      name: antivirus.antivirusName || antivirus.name,
      key: antivirus.antivirusKey || antivirus.key,
      version: antivirus.version || '',
      vendor: antivirus.vendor || '',
      status: antivirus.status || 'ACTIVE',
      isInstalled: antivirus.isInstalled || false,
      licenseExpirationDate: antivirus.licenseExpirationDate ? new Date(antivirus.licenseExpirationDate) : '',
      renewTimeInterval: antivirus.renewTimeInterval || 12,
      laptopId: antivirus.laptopId || antivirus.laptop?.id || ''
    });
    this.showAntivirusModal = true;
  }

  closeAntivirusModal(): void {
    this.showAntivirusModal = false;
    this.selectedAntivirus = null;
    this.antivirusForm.reset();
  }

  saveAntivirus(): void {
    if (this.antivirusForm.valid) {
      const antivirusData = this.antivirusForm.value;
      
      if (this.isEditMode && this.selectedAntivirus?.id) {
        // Update existing antivirus
        this.antivirusService.updateAntivirus(this.selectedAntivirus.id, antivirusData).subscribe({
          next: (response) => {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Antivirus updated successfully'
            });
            this.closeAntivirusModal();
            this.loadAntivirusList();
          },
          error: (error) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Failed to update antivirus'
            });
            console.error('Error updating antivirus:', error);
          }
        });
      } else {
        // Create new antivirus
        this.antivirusService.createAntivirus(antivirusData,0).subscribe({
          next: (response) => {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Antivirus created successfully'
            });
            this.closeAntivirusModal();
            this.loadAntivirusList();
          },
          error: (error) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Failed to create antivirus'
            });
            console.error('Error creating antivirus:', error);
          }
        });
      }
    }
  }

  deleteAntivirus(antivirus: Antivirus): void {
    const antivirusId = antivirus.antivirusId || antivirus.id;
    if (!antivirusId) return;

    this.confirmationService.confirm({
      message: `Are you sure you want to delete ${antivirus.antivirusName || antivirus.name}?`,
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.antivirusService.deleteAntivirus(antivirusId).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Antivirus deleted successfully'
            });
            this.loadAntivirusList();
          },
          error: (error) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Failed to delete antivirus'
            });
            console.error('Error deleting antivirus:', error);
          }
        });
      }
    });
  }

  getStatusSeverity(status: string): string {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'warning';
      case 'expired':
        return 'danger';
      case 'pending_renewal':
        return 'info';
      default:
        return 'secondary';
    }
  }

  getLaptopName(laptopId: number | undefined): string {
    if (!laptopId) return 'Not Assigned';
    const laptop = this.laptops.find(l => l.id === laptopId);
    return laptop ? `${laptop.manufacturer} ${laptop.model} (${laptop.serialNumber})` : 'Unknown';
  }

  isLicenseExpired(expirationDate: string | undefined): boolean {
    if (!expirationDate) return false;
    return new Date(expirationDate) < new Date();
  }

  getDaysUntilExpiration(expirationDate: string | undefined): number {
    if (!expirationDate) return 0;
    const today = new Date();
    const expiration = new Date(expirationDate);
    const diffTime = expiration.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  getLaptopInfo(antivirus: Antivirus): any {
    // Return laptop information from flat structure
    return {
      id: antivirus.laptopId,
      serialNumber: antivirus.laptopSerialNumber,
      manufacturer: antivirus.laptopManufacturer,
      model: antivirus.laptopAssertType,
      status: antivirus.laptopStatus,
      issuedTo: antivirus.laptopIssuedTo,
      email: antivirus.laptopEmail,
      department: antivirus.laptopDepartment,
      station: antivirus.laptopStation,
      designation: antivirus.laptopDesignation,
      purchaseDate: antivirus.laptopPurchaseDate,
      issueDate: antivirus.laptopIssueDate,
      replacementDate: antivirus.laptopReplacementDate,
      ram: antivirus.laptopRam,
      processor: antivirus.laptopProcessor
    };
  }

  viewLaptopDetails(antivirus: Antivirus): void {
    const laptopInfo = this.getLaptopInfo(antivirus);
    if (!laptopInfo.serialNumber) {
      this.messageService.add({
        severity: 'warn',
        summary: 'No Laptop Assigned',
        detail: 'This antivirus is not assigned to any laptop',
        life: 3000
      });
      return;
    }

    this.messageService.add({
      severity: 'info',
      summary: 'Asset Details',
      detail: `Viewing details for ${laptopInfo.manufacturer} ${laptopInfo.model} (${laptopInfo.serialNumber})`,
      life: 3000
    });
    
    // TODO: Implement navigation to laptop details page
    // this.router.navigate(['/laptop', laptopInfo.id]);
  }

  clearSearch(): void {
    this.searchTerm = '';
  }

  get filteredAntivirusList(): Antivirus[] {
    // Ensure we always return an array
    if (!this.antivirusList || !Array.isArray(this.antivirusList)) {
      return [];
    }
    
    if (!this.searchTerm || !this.searchTerm.trim()) {
      return this.antivirusList;
    }
    
    const term = this.searchTerm.toLowerCase().trim();
    return this.antivirusList.filter(antivirus => {
      if (!antivirus) return false;
      const laptopInfo = this.getLaptopInfo(antivirus);
      return (
        (antivirus.antivirusName || antivirus.name || '').toLowerCase().includes(term) ||
        (antivirus.vendor || '').toLowerCase().includes(term) ||
        (antivirus.version || '').toLowerCase().includes(term) ||
        (antivirus.antivirusKey || antivirus.key || '').toLowerCase().includes(term) ||
        (laptopInfo.serialNumber || '').toLowerCase().includes(term) ||
        (laptopInfo.manufacturer || '').toLowerCase().includes(term) ||
        (laptopInfo.issuedTo || '').toLowerCase().includes(term) ||
        (laptopInfo.email || '').toLowerCase().includes(term) ||
        (laptopInfo.department || '').toLowerCase().includes(term) ||
        (laptopInfo.station || '').toLowerCase().includes(term)
      );
    });
  }
} 