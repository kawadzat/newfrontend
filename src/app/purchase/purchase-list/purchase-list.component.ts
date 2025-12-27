import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

import { purchaserequestService } from 'src/app/service/purchaserequest.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from 'src/app/service/authentication.service';

@Component({
  selector: 'app-purchase-list',
  templateUrl: './purchase-list.component.html',
  styleUrls: ['./purchase-list.component.css'],
})
export class PurchaseListComponent implements OnInit {
  closeModal() {
    throw new Error('Method not implemented.');
  }
  roles: any = localStorage.getItem('roles');

  purchaseRequestForm: FormGroup; // Declare the form group
  showForm: boolean = false; // Variable to toggle form visibility
  departments: any[] = []; // Array for departments
  stations: any[] = []; // Array for stations
  purchaseRequests: any[] = []; // Array to hold the list of purchase requests
  totalPages: number = 0; // Total pages for pagination
  pageSize: number = 10; // Page size for pagination
  addRequestItem() {
    throw new Error('Method not implemented.');
  }

  submitpurchaseRequest() {
    throw new Error('Method not implemented.');
  }

  ngOnInit(): void {
    console.log('Component Initialized');
    this.getAllUserPurchaseRequest();

    this.purchaseRequestForm = this.fb.group({
      date: ['', Validators.required],
      code: ['', Validators.required],
      departmentId: ['', Validators.required], // Correct formControlName for department
      stationId: ['', Validators.required], // Correct formControlName for station
      requestItems: this.fb.array([]),
    });
  }
  purchaserequestresponse: any;
  constructor(
    private purchaserequestService: purchaserequestService,
    private fb: FormBuilder,
    private authenticationService: AuthenticationService,
    private router: Router
  ) {}

  showModal() {
    this.showForm = true;
  }

  public onLogOut(): void {
    this.authenticationService.logOut();
    this.router.navigate(['']);
  }

  getAllUserPurchaseRequest() {
    this.purchaserequestService.getAllPurchaseRequests().subscribe({
      next: (data) => {
        console.log('Purchase Requests:', data);

        this.purchaseRequests = data.content;

        this.totalPages = data.totalPages;
      },
      error: (error) => {
        console.error('Error fetching purchase requests', error);
      },
    });
  }

  get requestItems(): FormArray {
    return this.purchaseRequestForm.get('requestItems') as FormArray;
  }

  cancelRequest() {
    this.purchaseRequestForm.reset();
    this.showForm = false;
  }
}
