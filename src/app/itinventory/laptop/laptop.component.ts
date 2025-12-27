import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LaptopService } from '../laptop.service';
import { Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { MaintenanceService, Maintenance, MaintenanceType, MaintenanceStatus, MaintenancePriority } from '../maintenance.service';
import { Laptop, LaptopList, LaptopModel } from '../../interface/laptop.interface';
import { catchError, throwError } from 'rxjs';
import { Antivirus } from '../../interface/antivirus.interface';
import { AntivirusService } from '../../service/antivirus.service';
import { LicenceService } from '../../service/licence.service';
import { environment } from 'src/environments/environment';
import { PendingAcknowledgementService } from '../pending-acknowledgement/pending-acknowledgement.service';
import { UserService } from '../../service/user.service';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-laptop',
  templateUrl: './laptop.component.html',
  styleUrls: ['./laptop.component.css']
})
export class LaptopComponent implements OnInit {
closeAntivirusForm() {
this.showAddAntivirusForm =false;
this.antiVirusForm.reset()}
addAntivirus() {
  if (this.antiVirusForm.valid) {
      let val = this.antiVirusForm.value;
      this.antivirusService.createAntivirus(val, this.selectedLaptopId)
        .subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Successful',
              detail: 'Antivirus Added Successfully!',
              life: 3000,
            });
            this.closeAntivirusForm();
            this.getAllLaptops();
          },
          error: (error: HttpErrorResponse) => {
            console.error('Error adding antivirus:', error);
            
            // Extract error message from backend response
            let errorMessage = 'Failed to add antivirus.';
            
            if (error.status === 400) {
              // Bad Request - validation error from backend
              errorMessage = error.error?.message || 
                           error.error?.error || 
                           'Invalid data. Please check your input.';
            } else if (error.status === 401) {
              errorMessage = 'Authentication required. Please log in again.';
            } else if (error.status === 403) {
              errorMessage = 'You do not have permission to add antivirus.';
            } else if (error.status === 404) {
              errorMessage = 'Laptop not found.';
            } else if (error.status === 409) {
              errorMessage = error.error?.message || 'Conflict: This antivirus already exists.';
            } else if (error.error?.message) {
              errorMessage = error.error.message;
            } else if (error.message) {
              errorMessage = error.message;
            } else if (typeof error === 'string') {
              errorMessage = error;
            }
            
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: errorMessage,
              life: 5000,
            });
          },
        });
    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'Validation Error',
        detail: 'Please fill in all required fields.',
        life: 3000,
      });
    }
}

  laptops: Laptop[] = [];
  filteredLaptops: Laptop[] = [];
  searchTerm: string = '';
  selectedStationId: number | null = null;
  laptopModels: LaptopModel[] = [];
  showLaptopListModal = false;
  laptopForm!: FormGroup;
  roles: any;
  showLaptopModal = false;

  statusList: string[] = ['AVAILABLE', 'ISSUE', 'MAINTENANCE', 'RETIRED', 'ACTIVE', 'INACTIVE'];

  assertTypeList: { label: string; value: string }[] = [
    { label: 'Server', value: 'SERVER' },
    { label: 'Laptop', value: 'LAPTOP' },
    { label: 'Desktop', value: 'DESKTOP' },
    { label: 'Cellphone', value: 'CELLPHONE' },
    { label: 'FIREWALL', value: 'FIREWALL' },
    { label: 'Printer', value: 'PRINTER' },
    { label: 'FIRE WALL', value: 'FIRE WALL' }
  ];

  department: { label: string; value: string }[] = [
    { label: 'IT', value: 'IT' },
    { label: 'HR', value: 'HR' },
    { label: 'Finance', value: 'FINANCE' },
    { label: 'Legal', value: 'LEGAL' },
    { label: 'Operations', value: 'OPERATIONS' },
    { label: 'IT', value: 'IT' },
  ];

  laptopshowModal = false;
  laptopListForm: FormGroup;

  showModal: boolean;
  loading: boolean = true;
  error: string = '';
  showModal3: true;
  displayLaptopListModal: boolean = false;
  displayLaptopModal: boolean = false;
  manufacturer: { label: string; value: string }[] = [];
  width: any;
  dropdownOptions: any;
  cdr: any;

  expandedRows: { [key: number]: boolean } = {};
  showMaintenanceForm: boolean = false;
  selectedLaptopId: number | null = null;
  maintenanceForm: FormGroup;
  maintenanceMap: { [key: number]: Maintenance[] } = {};

  // Maintenance enums for dropdowns
  maintenanceTypes = Object.values(MaintenanceType);
  maintenanceStatuses = Object.values(MaintenanceStatus);
  maintenancePriorities = Object.values(MaintenancePriority);

  displayAntivirusModal = false;
  selectedAntivirus: Antivirus | null = null;
  manufacturerList: LaptopModel[];
  selectedManufacturer: LaptopModel | undefined;
  selectedLaptop: Laptop | null = null;
  isEditMode: boolean = false;
  showAddAntivirusForm: boolean =false;
  antiVirusForm: any;
  stations: { label: string; value: number }[] = [];

  showAcknowledgementModal: boolean = false;
  issuedLaptop: Laptop | null = null;
  currentStationId: number | null = null;
  pendingAcknowledgments: any[] = [];
  acknowledgmentHistory: any[] = [];
  totalAntivirus: number = 0;
  issuedLaptopsCount: number = 0;
  availableLaptopsCount: number = 0;

  // License modal properties
  showAddLicenseModal = false;
  licenseForm: FormGroup;
  selectedLaptopForLicense: Laptop | null = null;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private laptopService: LaptopService,
    private router: Router,
    private messageService: MessageService,
    private confimationService: ConfirmationService,
    private maintenanceService: MaintenanceService,
    private antivirusService: AntivirusService,
    private licenceService: LicenceService,
    private pendingAcknowledgementService: PendingAcknowledgementService,
    private userService: UserService
  ) {

    this.laptopForm = this.fb.group({
      assertType: [''],
      manufacturerModel: [''],
      serialNumber: [''],
      purchaseDate: [''],
      replacementDate:[''],
      ram: [''],
      processor: [''],
      issueDate: [''],
      status: [''],
      issuedTo: [''],
      email: [''],
      station:[''],
      department: [''],
      designation: [''],
   
    });

    this.laptopListForm = this.fb.group({
      manufacturer: [''],
      model: ['']
    });

    this.maintenanceForm = this.fb.group({
      maintenanceType: ['', Validators.required],
      description: ['', Validators.required],
      scheduledDate: ['', Validators.required],
      completedDate: [''],
      technicianName: [''],
      status: ['', Validators.required],
      priority: [''],
      notes: ['']
    });
   
    this.antiVirusForm = this.fb.group({
      name: ['', Validators.required],
      key: ['', Validators.required],
      renewTimeInterval: ['', Validators.required],
      vendor: [''],
      version: [''],
      status: ['', Validators.required],
      isInstalled: ['',Validators.required],
      licenseExpirationDate: ['',Validators.required]
    });

    this.licenseForm = this.fb.group({
      licenseName: ['', Validators.required],
      description: [''],
      licenseKey: ['', Validators.required],
      purchaseDate: ['', Validators.required],
      expiryDate: ['', Validators.required],
      status: ['ACTIVE', Validators.required],
      assignedTo: [''],
      laptopSerialNumber: [''],
      licenseType: ['SUBSCRIPTION', Validators.required],
      supplier: [''],
      vendor: [''],
      numberOfSeats: [1],
      price: [0],
      currency: ['USD'],
      version: [''],
      installationPath: [''],
      filePath: [''],
      assignedEmail: [''],
      department: [''],
      station: [''],
      notes: ['']
    });
  }

  loadLaptops() {
    // TODO: Implement loading laptops from service
  }

  toggleRow(laptopId: number | undefined) {
    if (laptopId === undefined) return;
    this.expandedRows[laptopId] = !this.expandedRows[laptopId];
    if (this.expandedRows[laptopId]) {
      this.loadMaintenanceData(laptopId);
    }
  }

  openAddMaintenanceForm(laptopId: number | undefined) {
    if (laptopId === undefined) return;
    this.selectedLaptopId = laptopId;
    this.showMaintenanceForm = true;
    this.maintenanceForm.reset();
  }

  closeMaintenanceForm() {
    this.showMaintenanceForm = false;
    this.selectedLaptopId = null;
    this.maintenanceForm.reset();
  }

  addMaintenance() {
    if (this.maintenanceForm.valid && this.selectedLaptopId !== null) {
      const newMaintenance: Maintenance = {
        laptopId: this.selectedLaptopId,
        maintenanceType: this.maintenanceForm.get('maintenanceType')?.value,
        description: this.maintenanceForm.get('description')?.value || '',
        scheduledDate: this.maintenanceForm.get('scheduledDate')?.value || '',
        completedDate: this.maintenanceForm.get('completedDate')?.value || undefined,
        technicianName: this.maintenanceForm.get('technicianName')?.value || undefined,
        status: this.maintenanceForm.get('status')?.value,
        priority: this.maintenanceForm.get('priority')?.value || undefined,
        notes: this.maintenanceForm.get('notes')?.value || undefined
      };

      this.maintenanceService.addMaintenance(newMaintenance,this.selectedLaptopId).subscribe({
        next: (response) => {
          if (this.selectedLaptopId !== null) {
            this.loadMaintenanceData(this.selectedLaptopId);
          }
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Maintenance record added successfully'
          });
          this.closeMaintenanceForm();
        },
        error: (error) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to add maintenance record'
          });
          console.error('Failed to add maintenance record:', error);
        }
      });
    }
  }

  deleteMaintenance(maintenanceId: number | undefined, laptopId: number | undefined) {
    if (maintenanceId === undefined || laptopId === undefined) return;
    
    this.maintenanceService.deleteMaintenance(maintenanceId).subscribe({
      next: () => {
        this.loadMaintenanceData(laptopId);
        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Maintenance record deleted successfully'
        });
      },
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to delete maintenance record'
        });
        console.error('Failed to delete maintenance record:', error);
      }
    });
  }

  getSeverity(status: string) {
    switch (status.toLowerCase()) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'danger';
      case 'pending':
        return 'warning';
      default:
        return null;
    }
  }

  getStatusSeverity(status: string) {
    switch (status.toLowerCase()) {
      case 'available':
        return 'success';
      case 'issued':
        return 'info';
      case 'maintenance':
        return 'warning';
      case 'retired':
        return 'danger';
      case 'active':
        return 'success';
      case 'inactive':
        return 'secondary'; // or another color as needed
      default:
        return null;
    }
  }

  getMaintenanceStatusSeverity(status: MaintenanceStatus) {
    switch (status) {
      case MaintenanceStatus.COMPLETED:
        return 'success';
      case MaintenanceStatus.IN_PROGRESS:
        return 'info';
      case MaintenanceStatus.SCHEDULED:
        return 'warning';
      case MaintenanceStatus.CANCELLED:
        return 'danger';
      default:
        return null;
    }
  }

  getMaintenancePrioritySeverity(priority: MaintenancePriority) {
    switch (priority) {
      case MaintenancePriority.CRITICAL:
        return 'danger';
      case MaintenancePriority.HIGH:
        return 'warning';
      case MaintenancePriority.MEDIUM:
        return 'info';
      case MaintenancePriority.LOW:
        return 'success';
      default:
        return null;
    }
  }

  // Save laptop
  saveLaptop(): void {
    console.log('saveLaptop called');
    console.log('Form valid?', this.laptopForm.valid);
    console.log('Form value:', this.laptopForm.value);

    // Build manufacturer string if needed
    const manufacturer = this.selectedManufacturer
      ? this.selectedManufacturer.manufacturer + '-' + this.selectedManufacturer.model
      : this.laptopForm.value.manufacturer;

    // Format the form data
    let formData = {
      ...this.laptopForm.value,
      purchaseDate: this.laptopForm.value.purchaseDate ? new Date(this.laptopForm.value.purchaseDate).toISOString() : null,
      issueDate: this.laptopForm.value.issueDate ? new Date(this.laptopForm.value.issueDate).toISOString() : null,
      replacementDate: this.laptopForm.value.replacementDate ? new Date(this.laptopForm.value.replacementDate).toISOString() : null,
      manufacturer: manufacturer
    };
    delete formData.manufacturerModel;

    console.log('Submitting laptop data:', formData);

    if (this.isEditMode && this.selectedLaptop?.id) {
      // Update existing laptop
      const updateData = { ...this.selectedLaptop, ...formData };
      console.log('Update data being sent:', updateData);
      this.laptopService.updateLaptop(updateData).subscribe({
        next: (response) => {
          this.displayLaptopModal = false;
          this.laptopForm.reset();
          this.isEditMode = false;
          this.selectedLaptop = null;
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Laptop updated successfully',
            life: 3000
          });
          this.getAllLaptops();
        },
        error: (error) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to update laptop',
            life: 3000
          });
          console.error('Error updating laptop:', error);
        }
      });
    } else {
            // Create new laptop
      this.laptopService.addLaptop(formData).subscribe({
        next: (response) => {
          this.laptops.unshift(response.data);
          this.displayLaptopModal = false;
          this.laptopForm.reset();
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Laptop added successfully',
            life: 3000
          });

          // If the laptop is created with "ISSUE" status, change to PENDING_ACKNOWLEDGMENT
          if (response.data && response.data.status === 'ISSUE') {
            // Change status to PENDING_ACKNOWLEDGMENT so it appears in pending acknowledgements
            this.laptopService.changeLaptopStatus(response.data.id, 'PENDING_ACKNOWLEDGMENT').subscribe({
              next: () => {
                this.messageService.add({
                  severity: 'success',
                  summary: 'Laptop Created',
                  detail: 'Laptop created with ISSUE status and moved to Pending Acknowledgement. It will appear in the pending acknowledgment table.',
                  life: 5000
                });
                
                // Refresh pending acknowledgements if we're on the current station
                if (this.currentStationId) {
                  this.fetchPendingAcknowledgmentsForStation();
                }
              },
              error: (error) => {
                console.error('Error changing laptop status to PENDING_ACKNOWLEDGMENT:', error);
                this.messageService.add({
                  severity: 'warn',
                  summary: 'Partial Success',
                  detail: 'Laptop created but failed to set pending acknowledgment status.',
                  life: 3000
                });
              }
            });
          }

          // Show acknowledgement modal if needed
          if (response.data && response.data.status === 'PENDING_ACKNOWLEDGEMENT') {
            this.issuedLaptop = response.data;
            this.showAcknowledgementModal = true;
          }
        }
      });
    }
  }

  ngOnInit(): void {
    // Fetch stations first, then laptops after stations are loaded
    this.fetchStations();
    this.getManufacturers();
    this.fetchTotalAntivirus();
    
    const userId = this.userService.getCurrentUserId();
    if (userId) {
      this.userService.getAllStationsOfuser(userId).subscribe(stations => {
        if (stations && stations.length > 0) {
          this.currentStationId = stations[0].id;
        }
      });
    }
    
    // Subscribe to status changes in the form
    this.laptopForm.get('status')?.valueChanges.subscribe((status) => {
      if (status === 'ISSUE') {
        const laptop = this.laptopForm.value;
        if (laptop.id) {
          this.issueLaptop(laptop);
        }
      }
    });
  }
  getManufacturers(){
    this.laptopService.getLaptoplist().subscribe((res)=>{
      console.log(res)
      this.manufacturerList = res;
    })
  }

  getNanufacturer(eve:any){
  if(eve.target.value){
    const selectedValue = eve.target.value;
   this.selectedManufacturer =  this.manufacturerList.find((item)=>item.id == selectedValue);
 
  }
    
  }

  fetchStations(): void {
    this.http.get<any[]>(`${environment.apiUrl}/station/getAll`).subscribe({
      next: (stations) => {
        console.log('Raw stations data:', stations);
        if (Array.isArray(stations)) {
          this.stations = stations.map((station: any) => ({
            label: station.name,
            value: station.id
          }));
          console.log('Processed stations:', this.stations);
          
          // If we have a selected station but it's not in the new stations array, reset it to null
          if (this.selectedStationId && !this.stations.find(s => s.value === this.selectedStationId)) {
            console.log('Selected station not found in new stations array, resetting to null');
            this.selectedStationId = null;
          }
          
          // Now that stations are loaded, fetch laptops
          this.getAllLaptops();
        } else {
          console.error('Stations data is not an array:', stations);
        }
      },
      error: (error) => {
        console.error('Error fetching stations:', error);
      }
    });
  }



  getAllLaptops(): void {
    this.loading = true;
    console.log('Fetching laptops...');
    this.laptopService.getAllLaptops().subscribe({
      next: (response) => {
        console.log('API response:', response);
        // Sort laptops by ID in descending order to show newest first
        this.laptops = response.sort((a, b) => (b.id || 0) - (a.id || 0));
        // Apply current filters after loading laptops
        this.filterLaptops();
        console.log('Laptops array:', this.laptops);
        // Load maintenance data for each laptop
        this.laptops.forEach(laptop => {
          if (laptop.id !== undefined) {
            this.loadMaintenanceData(laptop.id);
          }
        });
        this.loading = false;
        // Debug the loaded data
        setTimeout(() => this.debugCurrentState(), 100);
      },
      error: (error: HttpErrorResponse) => {
        this.error = 'Error loading laptops. Please try again later.';
        this.loading = false;
        console.error('Failed to fetch laptops:', error);
      }
    });
  }

  updateLaptopCounts(): void {
    // Update counts based on filtered laptops to show accurate counts for current filter
    this.issuedLaptopsCount = this.filteredLaptops.filter(l => l.status === 'ISSUE').length;
    this.availableLaptopsCount = this.filteredLaptops.filter(l => l.status === 'AVAILABLE').length;
  }

  loadMaintenanceData(laptopId: number): void {
    this.maintenanceService.getMaintenanceByLaptopId(laptopId).subscribe({
      next: (maintenanceList) => {
        this.maintenanceMap[laptopId] = maintenanceList;
      },
      error: (error) => {
        console.error(`Failed to load maintenance data for laptop ${laptopId}:`, error);
      }
    });
  }

  getMaintenanceForLaptop(laptopId: number | undefined){
    if (laptopId === undefined) return [];
    console.log(this.maintenanceMap[laptopId],"main")
    const mainList = this.maintenanceMap[laptopId];
    return mainList || [];
  }

  openLaptopModal() {
    this.laptopForm.reset();
    this.showLaptopModal = true;
  }

  closeLaptopModal() {
    this.showLaptopModal = false;
  }

  editLaptop(laptop: Laptop) {
    this.selectedLaptop = laptop;
    this.isEditMode = true;
    this.laptopForm.patchValue({
      manufacturerModel: laptop.manufacturer,
      serialNumber: laptop.serialNumber,
      purchaseDate: laptop.purchaseDate ? new Date(laptop.purchaseDate) : '',
      replacementDate: laptop.replacementDate ? new Date(laptop.replacementDate) : '',
      ram: laptop.ram,
      processor: laptop.processor,
      issueDate: laptop.issueDate ? new Date(laptop.issueDate) : '',
      status: laptop.status,
      issuedTo: laptop.issuedTo,
      email: laptop.email,
      station: laptop.station,
      department: laptop.department,
      designation: laptop.designation,
      assertType: laptop.assertType
    });
    this.displayLaptopModal = true;
  }

  deleteLaptop(laptop: Laptop) {
    this.confimationService.confirm({
      message: `Are you sure you want to delete laptop ${laptop.serialNumber}?`,
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.laptopService.deleteLaptop(laptop.id!).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Laptop deleted successfully'
            });
            this.getAllLaptops();
          },
          error: (error) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Failed to delete laptop'
            });
            console.error('Error deleting laptop:', error);
          }
        });
      }
    });
  }

  addMaintenanceToLaptop(laptopId: number): void {
    console.log('addMaintenanceToLaptop called');
    this.maintenanceService.addMaintenanceToLaptop(laptopId, this.maintenanceForm.value).subscribe({
      next: (response) => {
        console.log('Maintenance added:', response);
      },
      error: (error) => {
        console.error('Error adding maintenance:', error);
      }
    });
  }

  getAllMaintenance(): void {
    console.log('getAllMaintenance called');
    this.maintenanceService.getAllMaintenance().subscribe({
      next: (response) => {
        console.log('Maintenance list:', response);
      },
    });
  }

  goback() {
    this.router.navigateByUrl('/Dashboard');
  }

  LaptopModal() {
    this.isEditMode = false;
    this.selectedLaptop = null;
    this.laptopForm.reset();
    this.displayLaptopModal = true;
  }

  LaptopListModal() {
    this.laptopListForm.reset();
    this.displayLaptopListModal = true;
  }

  addLaptopList() {
    if (this.laptopListForm.valid) {
      let val = this.laptopListForm.value;
      this.laptopService.addLaptopList(val)
        .pipe(
          catchError((error) => {
            let errorMessage = error.error && error.error.message
              ? error.error.message
              : 'Something went wrong';
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: errorMessage,
              life: 3000,
            });
            return throwError(error);
          })
        )
        .subscribe({
          next: () => {
            this.laptopListForm.reset();
            this.messageService.add({
              severity: 'success',
              summary: 'Successful',
              detail: 'LaptopList Added Successfully!',
              life: 3000,
            });
            this.showModal = false;
            this.getAllLaptops();
            this.closeLaptopListModal();
          },
          error: (error) => {
            console.error('An unexpected error occurred:', error);
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: error,
              life: 3000,
            });
          },
        });
    }
  }

  cancelModal() {
    this.showLaptopListModal = false;
    this.showLaptopModal = false;
    this.showModal = false;
    this.displayLaptopListModal = false;
    this.displayLaptopModal = false;
  }

  closeLaptopListModal() {
    this.displayLaptopListModal = false;
    this.laptopListForm.reset();
  }

  openAddAntivirusModal(id:any){
    this.showAddAntivirusForm = true;
   this.selectedLaptopId =id;
  }

  openAddLicenseModal(laptopId: any) {
    // Find the laptop by ID
    const laptop = this.laptops.find(l => l.id === laptopId);
    if (laptop) {
      this.selectedLaptopForLicense = laptop;
      this.licenseForm.reset();
      this.licenseForm.patchValue({
        status: 'ACTIVE',
        licenseType: 'SUBSCRIPTION',
        currency: 'USD',
        numberOfSeats: 1,
        price: 0,
        assignedTo: laptop.issuedTo || '',
        laptopSerialNumber: laptop.serialNumber || '',
        assignedEmail: laptop.email || '',
        department: laptop.department || '',
        station: this.getStationName(laptop.station) || ''
      });
      this.showAddLicenseModal = true;
    }
  }

  openAntivirusModal(laptop: Laptop) {
    if (!laptop.id) return;
    this.antivirusService.getAntivirusByLaptopId(laptop.id).subscribe({
      next: (res: any) => {
        console.log('Antivirus response:', res);
        
        // Handle different response structures
        if (Array.isArray(res)) {
          // If response is an array, take the first item
          this.selectedAntivirus = res.length > 0 ? res[0] : null;
        } else if (res?.antivirusList && Array.isArray(res.antivirusList)) {
          // If response has antivirusList property
          this.selectedAntivirus = res.antivirusList.length > 0 ? res.antivirusList[0] : null;
        } else if (res && typeof res === 'object') {
          // If response is a single antivirus object
          this.selectedAntivirus = res;
        } else {
          this.selectedAntivirus = null;
        }
        
        this.displayAntivirusModal = true;
        
        // Show toast if expired
        if (this.selectedAntivirus && this.selectedAntivirus.status === 'EXPIRED') {
          this.messageService.add({
            severity: 'warn',
            summary: 'Antivirus Expired',
            detail: 'The antivirus for this laptop is expired!',
            life: 5000
          });
        }
      },
      error: (error: HttpErrorResponse) => {
        console.error('Error fetching antivirus:', error);
        this.selectedAntivirus = null;
        this.displayAntivirusModal = true;
      }
    });
  }

  closeAntivirusModal() {
    this.displayAntivirusModal = false;
    this.selectedAntivirus = null;
  }

  // Call this function when a laptop is issued
  issueLaptop(laptop: Laptop) {
    if (laptop.id === undefined) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Laptop ID is missing',
        life: 3000
      });
      return;
    }
    this.laptopService.changeLaptopStatus(laptop.id, 'ISSUE').subscribe({
      next: (response) => {
        laptop.status = 'ISSUE';
        this.issuedLaptop = laptop;
        this.showAcknowledgementModal = true;
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to issue laptop',
          life: 3000
        });
      }
    });
  }

  acknowledgeLaptop() {
    if (this.issuedLaptop && this.issuedLaptop.id) {
      this.laptopService.changeLaptopStatus(this.issuedLaptop.id, 'Issued').subscribe(() => {
        this.showAcknowledgementModal = false;
        this.issuedLaptop = null;
        this.messageService.add({
          severity: 'success',
          summary: 'Acknowledged',
          detail: 'Laptop acknowledged successfully. Status changed to Issued.',
          life: 3000
        });
        // Optionally refresh the list or update the status in the table
        this.getAllLaptops();
      });
    } else {
      this.showAcknowledgementModal = false;
      this.issuedLaptop = null;
    }
  }

  // Issue laptop (status change)
  issueLaptopStatus(laptopId: number, newStatus: string): void {
    this.http.put(`/api/laptop/${laptopId}/status`, { status: newStatus }).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Status Updated',
          detail: 'Laptop status updated and pending acknowledgment created.',
          life: 3000
        });
        this.fetchPendingAcknowledgmentsForStation();
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to update status.',
          life: 3000
        });
      }
    });
  }

  // Assignment update
  updateLaptopAssignment(laptopId: number, assignmentData: any): void {
    this.http.put(`/api/laptop/${laptopId}/assignment`, assignmentData).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Assignment Updated',
          detail: 'Laptop assignment updated and pending acknowledgment created.',
          life: 3000
        });
        this.fetchPendingAcknowledgmentsForStation();
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to update assignment.',
          life: 3000
        });
      }
    });
  }

  // Manual acknowledgment
  manualAcknowledge(laptopId: number, remarks: string): void {
    this.http.post(`/api/laptop/${laptopId}/manual-acknowledge`, { remarks }).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Acknowledged',
          detail: 'Laptop manually acknowledged.',
          life: 3000
        });
        this.fetchPendingAcknowledgmentsForStation();
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to acknowledge laptop.',
          life: 3000
        });
      }
    });
  }

  // Fetch pending acknowledgments for a station
  fetchPendingAcknowledgmentsForStation(): void {
    const stationId = this.currentStationId; // Set this from user/session context
    this.http.get(`/api/laptop/pending-acknowledgment/${stationId}`).subscribe({
      next: (pending: any) => {
        this.pendingAcknowledgments = pending;
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to fetch pending acknowledgments.',
          life: 3000
        });
      }
    });
  }

  // Fetch acknowledgment history for a laptop
  fetchAcknowledgmentHistory(laptopId: number): void {
    this.http.get(`/api/laptop/${laptopId}/acknowledgment`).subscribe({
      next: (history: any) => {
        this.acknowledgmentHistory = history;
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to fetch acknowledgment history.',
          life: 3000
        });
      }
    });
  }

  // Search functionality
  filterLaptops(): void {
    let filtered = [...this.laptops];

    // Filter by station first
    if (this.selectedStationId && this.selectedStationId !== null) {
      console.log('Filtering by station ID:', this.selectedStationId);
      // Filter by station ID - convert both to strings for comparison
      filtered = filtered.filter(laptop => {
        const laptopStationId = laptop.station?.toString() || '';
        const selectedStationIdStr = this.selectedStationId?.toString() || '';
        const matches = laptopStationId === selectedStationIdStr;
        console.log(`Laptop ${laptop.serialNumber}: station=${laptopStationId}, selected=${selectedStationIdStr}, matches=${matches}`);
        return matches;
      });
      console.log(`After station filtering: ${filtered.length} laptops`);
    }

    // Then filter by search term
    if (this.searchTerm.trim()) {
      const searchLower = this.searchTerm.toLowerCase();
      filtered = filtered.filter(laptop => 
        laptop.serialNumber?.toLowerCase().includes(searchLower) ||
        laptop.manufacturer?.toLowerCase().includes(searchLower) ||
        laptop.model?.toLowerCase().includes(searchLower) ||
        laptop.issuedTo?.toLowerCase().includes(searchLower) ||
        laptop.email?.toLowerCase().includes(searchLower) ||
        laptop.department?.toLowerCase().includes(searchLower) ||
        laptop.station?.toLowerCase().includes(searchLower) ||
        laptop.designation?.toLowerCase().includes(searchLower) ||
        laptop.status?.toLowerCase().includes(searchLower) ||
        laptop.assertType?.toLowerCase().includes(searchLower)
      );
    }

    this.filteredLaptops = filtered;
    this.updateLaptopCounts();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.selectedStationId = null; // Reset station filter to show all laptops
    this.filterLaptops();
  }

  onStationChange(): void {
    // Apply station filtering
    this.filterLaptops();
    
    // Debug the current state
    setTimeout(() => this.debugCurrentState(), 100);
  }

  onSearchInput(): void {
    // Apply search filtering while preserving station filter
    this.filterLaptops();
  }

  // Debug method to check current state
  debugCurrentState(): void {
    console.log('Current state:');
    console.log('Selected station ID:', this.selectedStationId);
    console.log('Selected station name:', this.getSelectedStationName());
    console.log('Search term:', this.searchTerm);
    console.log('Total laptops:', this.laptops.length);
    console.log('Filtered laptops:', this.filteredLaptops.length);
    console.log('Available stations:', this.stations);
    
    // Log first few laptops with their station info
    this.laptops.slice(0, 3).forEach((laptop, index) => {
      console.log(`Laptop ${index + 1}:`, {
        serial: laptop.serialNumber,
        station: laptop.station,
        stationName: this.getStationName(laptop.station)
      });
    });
  }

  // Method to refresh station data and ensure synchronization
  refreshStationData(): void {
    console.log('Refreshing station data...');
    this.fetchStations();
    // Re-apply current filters after stations are loaded
    setTimeout(() => {
      this.filterLaptops();
      this.debugCurrentState();
    }, 500);
  }

  fetchLaptopsByStation(stationId: number): void {
    this.loading = true;
    // Try to get laptops by station from API
    this.http.get<any[]>(`${environment.apiUrl}/laptop/getByStation?stationId=${stationId}`).subscribe({
      next: (response) => {
        console.log('Laptops for station', stationId, ':', response);
        this.laptops = response.sort((a, b) => (b.id || 0) - (a.id || 0));
        this.filteredLaptops = [...this.laptops];
        this.loading = false;
      },
      error: (error) => {
        console.log('No specific endpoint for station filtering, using client-side filtering');
        // Fallback to client-side filtering if API endpoint doesn't exist
        this.filterLaptops();
        this.loading = false;
      }
    });
  }

  getSelectedStationName(): string {
    if (this.selectedStationId) {
      const selectedStation = this.stations.find(s => s.value === this.selectedStationId);
      if (selectedStation) {
        return selectedStation.label;
      } else {
        // If station not found in array, try to find it by ID
        console.log('Station not found in array, searching by ID:', this.selectedStationId);
        console.log('Available stations:', this.stations);
        return `Station ID: ${this.selectedStationId}`;
      }
    }
    return 'All Stations';
  }

  getStationName(stationId: string | number | undefined): string {
    if (!stationId) return 'N/A';
    const station = this.stations.find(s => s.value.toString() === stationId.toString());
    return station ? station.label : stationId.toString();
  }

  // Export functionality
  exportToPDF(): void {
    try {
      const doc = new jsPDF();

      const logoImg = new Image();
      logoImg.src = 'assets/img/logo.png';
      logoImg.onload = () => {
        const logoWidth = 20;
        const logoHeight = 20;
        const logoX = 10;
        const logoY = 8;
        doc.addImage(logoImg, 'PNG', logoX, logoY, logoWidth, logoHeight);

        const title = 'Judicial Service Commission';
        let subtitle = 'ICT Inventory Report';
        
        // Add station info if filtered
        if (this.selectedStationId) {
          const selectedStation = this.stations.find(s => s.value === this.selectedStationId);
          if (selectedStation) {
            subtitle += ` - ${selectedStation.label}`;
          }
        }

        doc.setFontSize(16);
        const pageWidth = doc.internal.pageSize.width;
        const titleX = (pageWidth - doc.getTextWidth(title)) / 2;
        doc.text(title, titleX, 20);

        doc.setFontSize(14);
        const subtitleX = (pageWidth - doc.getTextWidth(subtitle)) / 2;
        doc.text(subtitle, subtitleX, 30);

        // Add generation info
        doc.setFontSize(10);
        const dateText = `Generated on: ${new Date().toLocaleDateString()}`;
        const totalText = `Total Records: ${this.filteredLaptops.length}`;
        doc.text(dateText, 10, 40);
        doc.text(totalText, 10, 45);

        // Footer
        const footerText = 'World class justice system @ 2024';
        doc.setFontSize(10);
        const footerTextX = (pageWidth - doc.getTextWidth(footerText)) / 2;
        const footerTextY = doc.internal.pageSize.height - 10;
        doc.text(footerText, footerTextX, footerTextY);

        const columns = [
          'Serial Number',
          'Manufacturer/Model',
          'Asset Type',
          'Purchase Date',
          'RAM (GB)',
          'Processor',
          'Issue Date',
          'Replacement Date',
          'Status',
          'Issued To',
          'Email',
          'Department',
          'Station',
          'Designation'
        ];

        const rows: any[][] = [];
        this.filteredLaptops.forEach((laptop) => {
          const manufacturerModel = (laptop.manufacturer || 'N/A') + (laptop.model ? '/' + laptop.model : '');
          const row = [
            laptop.serialNumber || 'N/A',
            manufacturerModel,
            laptop.assertType || 'N/A',
            laptop.purchaseDate ? new Date(laptop.purchaseDate).toLocaleDateString() : 'N/A',
            laptop.ram || 'N/A',
            laptop.processor || 'N/A',
            laptop.issueDate ? new Date(laptop.issueDate).toLocaleDateString() : 'N/A',
            laptop.replacementDate ? new Date(laptop.replacementDate).toLocaleDateString() : 'N/A',
            laptop.status || 'N/A',
            laptop.issuedTo || 'N/A',
            laptop.email || 'N/A',
            laptop.department || 'N/A',
            this.getStationName(laptop.station),
            laptop.designation || 'N/A'
          ];
          rows.push(row);
        });

        autoTable(doc, {
          startY: 50,
          head: [columns],
          body: rows,
          theme: 'grid',
          styles: {
            fontSize: 6,
            cellPadding: 3,
          },
          headStyles: {
            fillColor: [22, 160, 133],
            fontStyle: 'bold',
          },
          alternateRowStyles: {
            fillColor: [240, 240, 240],
          },
          bodyStyles: {
            fontStyle: 'bold',
          },
          columnStyles: {
            0: { minCellWidth: 40 }, // Serial Number
            1: { minCellWidth: 40 }, // Manufacturer/Model
            2: { minCellWidth: 30 }, // Asset Type
            3: { minCellWidth: 30 }, // Purchase Date
            4: { minCellWidth: 25 }, // RAM (GB)
            5: { minCellWidth: 25 }, // Processor
            6: { minCellWidth: 30 }, // Issue Date
            7: { minCellWidth: 30 }, // Replacement Date
            8: { minCellWidth: 30 }, // Status
            9: { minCellWidth: 30 }, // Issued To
            10: { minCellWidth: 35 }, // Email
            11: { minCellWidth: 30 }, // Department
            12: { minCellWidth: 35 }, // Station
            13: { minCellWidth: 30 }, // Designation
          }
        });

        // Generate filename with station info if filtered
        let filename = 'ICT_Inventory.pdf';
        if (this.selectedStationId) {
          const selectedStation = this.stations.find(s => s.value === this.selectedStationId);
          if (selectedStation) {
            filename = `Laptop_Inventory_${selectedStation.label.replace(/\s+/g, '_')}.pdf`;
          }
        }
        
        doc.save(filename);
      };

      this.messageService.add({
        severity: 'success',
        summary: 'Export Successful',
        detail: 'Laptop inventory exported to PDF successfully.',
        life: 3000
      });
    } catch (error) {
      console.error('PDF export error:', error);
      this.messageService.add({
        severity: 'error',
        summary: 'Export Failed',
        detail: 'Failed to export PDF. Please try again.',
        life: 3000
      });
    }
  }

  exportToExcel(): void {
    try {
      // Prepare data for Excel
      const excelData = this.filteredLaptops.map(laptop => ({
        'Serial Number': laptop.serialNumber || 'N/A',
        'Manufacturer': laptop.manufacturer || 'N/A',
        'Model': laptop.model || 'N/A',
        'Asset Type': laptop.assertType || 'N/A',
        'Purchase Date': laptop.purchaseDate ? new Date(laptop.purchaseDate).toLocaleDateString() : 'N/A',
        'RAM (GB)': laptop.ram || 'N/A',
        'Processor': laptop.processor || 'N/A',
        'Issue Date': laptop.issueDate ? new Date(laptop.issueDate).toLocaleDateString() : 'N/A',
        'Replacement Date': laptop.replacementDate ? new Date(laptop.replacementDate).toLocaleDateString() : 'N/A',
        'Status': laptop.status || 'N/A',
        'Issued To': laptop.issuedTo || 'N/A',
        'Email': laptop.email || 'N/A',
        'Department': laptop.department || 'N/A',
        'Station': this.getStationName(laptop.station),
        'Designation': laptop.designation || 'N/A'
      }));
      
      // Create worksheet
      const worksheet = XLSX.utils.json_to_sheet(excelData);
      
      // Create workbook
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Laptop Inventory');
      
      // Generate Excel file
      const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
      const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      
      // Generate filename with station info if filtered
      let filename = 'laptop-inventory.xlsx';
      if (this.selectedStationId) {
        const selectedStation = this.stations.find(s => s.value === this.selectedStationId);
        if (selectedStation) {
          filename = `laptop-inventory-${selectedStation.label.replace(/\s+/g, '-')}.xlsx`;
        }
      }
      
      // Save the file
      saveAs(blob, filename);
      
      this.messageService.add({
        severity: 'success',
        summary: 'Export Successful',
        detail: 'Laptop inventory exported to Excel successfully.',
        life: 3000
      });
    } catch (error) {
      console.error('Excel export error:', error);
      this.messageService.add({
        severity: 'error',
        summary: 'Export Failed',
        detail: 'Failed to export Excel. Please try again.',
        life: 3000
      });
    }
  }

  onAssetTypeChange(event: any): void {
    // This method is called when asset type changes
    // You can add additional logic here if needed
    console.log('Asset type changed to:', event.value);
  }

  isLaptopOrCellphone(): boolean {
    const selectedAssetType = this.laptopForm.get('assertType')?.value;
    return selectedAssetType === 'LAPTOP' || selectedAssetType === 'CELLPHONE';
  }

  /**
   * Returns true if the current status in the form is 'AVAILABLE'.
   */
  isStatusAvailable(): boolean {
    return this.laptopForm.get('status')?.value === 'AVAILABLE';
  }

  get filteredStatusList() {
    const assetType = this.laptopForm.get('assertType')?.value;
    const allStatuses = [
      { label: 'AVAILABLE', value: 'AVAILABLE' },
      { label: 'ISSUE', value: 'ISSUE' },
      { label: 'MAINTENANCE', value: 'MAINTENANCE' },
      { label: 'RETIRED', value: 'RETIRED' },
      { label: 'ACTIVE', value: 'ACTIVE' },
      { label: 'INACTIVE', value: 'INACTIVE' }
    ];
    if (assetType === 'FIREWALL' || assetType === 'FIRE WALL') {
      return allStatuses.filter(s => s.value === 'ACTIVE' || s.value === 'INACTIVE');
    }
    return allStatuses;
  }

  fetchTotalAntivirus(): void {
    this.antivirusService.getAllAntivirus().subscribe((antivirusList: any[]) => {
      this.totalAntivirus = antivirusList.length;
    }, error => {
      this.totalAntivirus = 0;
    });
  }

  // License modal methods
  closeLicenseModal(): void {
    this.showAddLicenseModal = false;
    this.selectedLaptopForLicense = null;
    this.licenseForm.reset();
  }

    saveLicense(): void {
    if (this.licenseForm.valid && this.selectedLaptopForLicense) {
      const licenseData = {
        ...this.licenseForm.value,
        purchaseDate: this.licenseForm.value.purchaseDate ? new Date(this.licenseForm.value.purchaseDate).toISOString() : null,
        expiryDate: this.licenseForm.value.expiryDate ? new Date(this.licenseForm.value.expiryDate).toISOString() : null,
        laptopId: this.selectedLaptopForLicense.id
      };

      // Create the license first
      this.licenceService.createLicense(licenseData).subscribe({
        next: (response) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'License created and assigned successfully'
          });
          this.closeLicenseModal();
        },
        error: (error) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to create license'
          });
          console.error('Error creating license:', error);
        }
      });
    }
  }

}
