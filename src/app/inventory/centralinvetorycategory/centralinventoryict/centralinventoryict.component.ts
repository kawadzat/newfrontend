import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { InventoryService } from 'src/app/service/inventory.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-centralinventoryict',
  templateUrl: './centralinventoryict.component.html',
  styleUrls: ['./centralinventoryict.component.css'],
})
export class CentralinventoryictComponent    implements OnInit, OnDestroy{
  showDropdown = false;
   productReceived: any;
  selectedProductReceived: any;
  productForm: FormGroup;
  subscription?: Subscription;
 
  constructor(private formBuilder: FormBuilder,  
      private inventoryService: InventoryService) { }

  ngOnInit(): void {
    this.productForm = this.formBuilder.group({
      quantityReceived: ['', Validators.required],
      dateReceived: ['', Validators.required],
      fromWhomreceived: ['', Validators.required],
      receiptvoichernumber: ['', Validators.required,],
      productId: ['', Validators.required,],
     

  });
    this.productReceived = [
      { name: 'Cellphones ', code: 'A4' },
      { name: 'Computer', code: 'A5' },
      { name: 'Ipads', code: 'A6' },
      { name: 'Laptops', code: 'A7' },
      { name: 'Printers', code: 'A8' }
     


      
    ];

  }

  selectOption(): void {
    this.showDropdown = true;
  }

  onSubmit() {
    throw new Error('Method not implemented.');
  }

  productDialog = false;
  addProductForm: FormGroup;

  editProduct(product: any) {
    throw new Error('Method not implemented.');
  }

  products: any[];

  logout() {
    throw new Error('Method not implemented.');
  }

  openNew() {
    this.productDialog = true;
  }

  getPcode(arg0: any) {
    throw new Error('Method not implemented.');
  }

  selectedProducts: any;
  pcodeList: any[];
  selectedCode: any;

  deleteSelectedProducts() {
    throw new Error('Method not implemented.');
  }

  hideDialog() {
    // Add your implementation here
  }


  submitted: any;

  gotoPage(urlRoute: string): void {
    // Add your implementation here
  }


  get f() { return this.productForm.controls; }


  public Addentralinventorystationeryict(productForm: any): void {
    this.subscription = this.inventoryService
      .addcentralinventorystationeryict(productForm)
      .subscribe({
        next: (response) => {
          // there for success 
          productForm.reset;
          this.productDialog = false;
          Swal.fire({            
            title: "You created successfully!",
            text: "You clicked the button!",
            icon: "success"
          });

        },
        error: (err) => {
          // there for error done sir
        },
      });
  }


  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}