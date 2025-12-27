import { Component, OnInit } from '@angular/core';
import { MaintenanceService, Maintenance, MaintenanceType, MaintenanceStatus, MaintenancePriority } from '../maintenance.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-maintenance',
  templateUrl: './maintenance.component.html',
  styleUrls: ['./maintenance.component.css']
})
export class MaintenanceComponent implements OnInit {
  goback() {
    this.location.back();
  }
  maintenanceList: Maintenance[] = [];
  filteredMaintenanceList: Maintenance[] = [];
  searchTerm: string = '';
  selectedStatus: string = '';
  selectedPriority: string = '';
  loading = true;
  displayModalName: string | null = null; // Variable to track which modal is displayed

  // Form model and enums for select options
  formModel: Maintenance = {
    maintenanceType: MaintenanceType.PREVENTIVE,
    description: '',
    scheduledDate: '',
    completedDate: '',
    technicianName: '',
    status: MaintenanceStatus.SCHEDULED,
    priority: MaintenancePriority.LOW,
    notes: '',
    laptopId: 0
  };
  maintenanceTypes = Object.values(MaintenanceType);
  maintenanceStatuses = Object.values(MaintenanceStatus);
  maintenancePriorities = Object.values(MaintenancePriority);

  constructor(private maintenanceService: MaintenanceService, private location: Location,




  ) {}

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.maintenanceService.getAllMaintenance().subscribe({
      next: (data) => {
        this.maintenanceList = data;
        this.filteredMaintenanceList = [...this.maintenanceList];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  filterMaintenance(): void {
    let filtered = [...this.maintenanceList];

    // Filter by status
    if (this.selectedStatus) {
      filtered = filtered.filter(maintenance => maintenance.status === this.selectedStatus);
    }

    // Filter by priority
    if (this.selectedPriority) {
      filtered = filtered.filter(maintenance => maintenance.priority === this.selectedPriority);
    }

    // Filter by search term
    if (this.searchTerm.trim()) {
      const searchLower = this.searchTerm.toLowerCase();
      filtered = filtered.filter(maintenance => 
        maintenance.description?.toLowerCase().includes(searchLower) ||
        maintenance.technicianName?.toLowerCase().includes(searchLower) ||
        maintenance.maintenanceType?.toLowerCase().includes(searchLower) ||
        maintenance.notes?.toLowerCase().includes(searchLower)
      );
    }

    this.filteredMaintenanceList = filtered;
  }

  onSearchInput(): void {
    this.filterMaintenance();
  }

  onStatusChange(): void {
    this.filterMaintenance();
  }

  onPriorityChange(): void {
    this.filterMaintenance();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.selectedStatus = '';
    this.selectedPriority = '';
    this.filterMaintenance();
  }

  openAddMaintenanceModal(): void {
    this.displayModalName = 'add';
    this.onCancel(); // Reset form
  }

  editMaintenance(maintenance: Maintenance): void {
    this.onEdit(maintenance);
    this.displayModalName = 'edit';
  }

  deleteMaintenance(maintenance: Maintenance): void {
    this.onDelete(maintenance.id);
  }

  onSubmit() {
    if (this.formModel.id) {
      // Update
      this.maintenanceService.updateMaintenance(this.formModel.id, this.formModel).subscribe(() => {
        this.loadAll();
        this.onCancel();
      });
    } else {
      // Add
      this.maintenanceService.addMaintenance(this.formModel, this.formModel.laptopId).subscribe(() => {
        this.loadAll();
        this.onCancel();
      });
    }
  }

  onEdit(m: Maintenance) {
    this.formModel = { ...m };
  }

  onDelete(id?: number) {
    if (!id) return;
    if (confirm('Are you sure you want to delete this maintenance record?')) {
      this.maintenanceService.deleteMaintenance(id).subscribe(() => {
        this.loadAll();
      });
    }
  }

  onCancel() {
    this.formModel = {
      maintenanceType: MaintenanceType.PREVENTIVE,
      description: '',
      scheduledDate: '',
      completedDate: '',
      technicianName: '',
      status: MaintenanceStatus.SCHEDULED,
      priority: MaintenancePriority.LOW,
      notes: '',
      laptopId: 0
    };
    this.displayModalName = null; // Hide modal when canceling
  }

  // Method to show modal
  showModal(modalName: string) {
    this.displayModalName = modalName;
  }

  // Method to hide modal
  hideModal() {
    this.displayModalName = null;
  }

  getTimelineStatus(m: Maintenance): 'GREEN' | 'AMBER' | 'RED' {
    // Expected completion date is the completedDate field renamed in UI context
    // If no expected completion date, treat as GREEN
    const expected = m.completedDate ? new Date(m.completedDate) : null;
    if (!expected || isNaN(expected.getTime())) return 'GREEN';
    const today = new Date();
    // If expected date is in the future => within timeline (GREEN)
    if (expected >= new Date(today.getFullYear(), today.getMonth(), today.getDate())) {
      return 'GREEN';
    }
    // If overdue within 7 days => AMBER, beyond 7 days => RED
    const diffMs = today.getTime() - expected.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    return diffDays <= 7 ? 'AMBER' : 'RED';
  }
} 