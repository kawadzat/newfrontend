import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LicenceService } from 'src/app/service/licence.service';
import { License } from 'src/app/interface/license.interface';
import { MessageService, ConfirmationService } from 'primeng/api';
import { Router } from '@angular/router';
@Component({
  selector: 'app-license',
  templateUrl: './license.component.html',
  styleUrls: ['./license.component.css']
})
export class LicenseComponent implements OnInit {
  licenses: License[] = [];
  filteredLicenses: License[] = [];
  searchTerm: string = '';
  selectedStatus: string = '';
  showAddLicenseModal = false;
  licenseForm: FormGroup;
  isEditMode = false;
  selectedLicense: License | null = null;
  public laptopSerialNumber: string = '';
  public assetType: string = '';
  constructor(
    private licenceService: LicenceService,
    private fb: FormBuilder,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private router: Router
  ) {
    this.licenseForm = this.fb.group({
      licenseName: ['', Validators.required],
      description: [''],
      licenseKey: ['', Validators.required],
      purchaseDate: ['', Validators.required],
      expiryDate: ['', Validators.required],
      status: ['ACTIVE', Validators.required],
      assignedTo: [''],
      laptopSerialNumber: ['']
    });
  }
  ngOnInit(): void {
    this.getAllLicenses();
  }

  assignLicense(licenseId: number, laptopId: number): void {
    this.licenceService.assignLicenseToLaptop(licenseId, laptopId).subscribe({
      next: (license) => {
        // Handle success (e.g., show a message or update UI)
        console.log('License assigned:', license);
      },
      error: (err) => {
        // Handle error (e.g., show an error message)
        console.error('Error assigning license:', err);
      }
    });
  }


  getAllLicenses(): void {
    this.licenceService.getAllLicenses().subscribe({
      next: (licenses: License[]) => {
        // Sort licenses by ID in descending order (newest first)
        this.licenses = licenses.sort((a, b) => (b.id || 0) - (a.id || 0));
        this.filteredLicenses = [...this.licenses];
      },
      error: (err) => {
        console.error('Error fetching licenses:', err);
      }
    });
  }

  filterLicenses(): void {
    let filtered = [...this.licenses];

    // Filter by status
    if (this.selectedStatus) {
      filtered = filtered.filter(license => license.status === this.selectedStatus);
    }

    // Filter by search term
    if (this.searchTerm.trim()) {
      const searchLower = this.searchTerm.toLowerCase();
      filtered = filtered.filter(license => 
        license.licenseName?.toLowerCase().includes(searchLower) ||
        license.laptopSerialNumber?.toLowerCase().includes(searchLower) ||
        license.laptopManufacturer?.toLowerCase().includes(searchLower) ||
        license.laptopAssertType?.toLowerCase().includes(searchLower) ||
        license.assignedTo?.toLowerCase().includes(searchLower) ||
        license.licenseKey?.toLowerCase().includes(searchLower)
      );
    }

    this.filteredLicenses = filtered;
  }

  onSearchInput(): void {
    this.filterLicenses();
  }

  onStatusChange(): void {
    this.filterLicenses();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.selectedStatus = '';
    this.filterLicenses();
  }

  exportToExcel(): void {
    // Implementation for Excel export
    console.log('Exporting to Excel...');
    // You can implement actual Excel export logic here
  }


  openAddLicenseModal(): void {
    this.isEditMode = false;
    this.selectedLicense = null;
    this.licenseForm.reset();
    this.licenseForm.patchValue({
      status: 'ACTIVE'
    });
    this.showAddLicenseModal = true;
  }

  openEditLicenseModal(license: License): void {
    this.isEditMode = true;
    this.selectedLicense = license;
    this.licenseForm.patchValue({
      licenseName: license.licenseName,
      description: license.description,
      licenseKey: license.licenseKey,
      purchaseDate: license.purchaseDate ? new Date(license.purchaseDate) : '',
      expiryDate: license.expiryDate ? new Date(license.expiryDate) : '',
      status: license.status,
      assignedTo: license.assignedTo,
      laptopSerialNumber: license.laptopSerialNumber
    });
    this.showAddLicenseModal = true;
  }

  closeModal(): void {
    this.showAddLicenseModal = false;
    this.isEditMode = false;
    this.selectedLicense = null;
    this.licenseForm.reset();
  }

  saveLicense(): void {
    if (this.licenseForm.valid) {
      const licenseData = {
        ...this.licenseForm.value,
        purchaseDate: this.licenseForm.value.purchaseDate ? new Date(this.licenseForm.value.purchaseDate).toISOString() : null,
        expiryDate: this.licenseForm.value.expiryDate ? new Date(this.licenseForm.value.expiryDate).toISOString() : null
      };

      if (this.isEditMode && this.selectedLicense && this.selectedLicense.id) {
        // Update existing license
        this.licenceService.updateLicense(this.selectedLicense.id, licenseData).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'License updated successfully'
            });
            this.closeModal();
            this.getAllLicenses();
          },
          error: (error: any) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Failed to update license'
            });
            console.error('Error updating license:', error);
          }
        });
      } else {
        // Create new license
        this.licenceService.createLicense(licenseData).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'License added successfully'
            });
            this.closeModal();
            this.getAllLicenses();
          },
          error: (error: any) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Failed to add license'
            });
            console.error('Error adding license:', error);
          }
        });
      }
    }
  }

  deleteLicense(license: License): void {
    this.confirmationService.confirm({
      message: `Are you sure you want to delete license "${license.licenseName}"?`,
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        if (license.id) {
          this.licenceService.deleteLicense(license.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'License deleted successfully'
            });
            this.getAllLicenses();
          },
          error: (error: any) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Failed to delete license'
            });
            console.error('Error deleting license:', error);
          }
        });
        }
      }
    });
  }

  goback(): void {
    this.router.navigate(['/itinventory']);
  }
}



