import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Centralinventorystationerypens } from 'src/app/interface/centralinventorystationerypens';
import { InventoryService } from 'src/app/service/inventory.service';
import Swal from 'sweetalert2'
interface Product {
  name: string;
  code: string;
}

@Component({
  selector: 'app-centralinventorystationerypens',
  templateUrl: './centralinventorystationerypens.component.html',
  styleUrls: ['./centralinventorystationerypens.component.css'],
  encapsulation:ViewEncapsulation.Emulated
})
export class CentralinventorystationerypensComponent
  implements OnInit, OnDestroy
{
  [x: string]: any;
  showDropdown = false;
  productReceived: Product[] = [];
  selectedProductReceived: any;
  productForm: FormGroup;
  subscription?: Subscription;

  constructor(
    private formBuilder: FormBuilder,

    private inventoryService: InventoryService
  ) {}

  ngOnInit(): void {
    this.productForm = this.formBuilder.group({
      quantityReceived: ['', Validators.required],
      dateReceived: ['', Validators.required],
      fromWhomreceived: ['', Validators.required],
      receiptvoichernumber: ['', Validators.required],
      productId: [''],
    });
    this.productReceived = [
      { name: 'A4 Envelope', code: 'A4' },
      { name: 'Analysis Books', code: 'A5' },
      { name: 'A5 Notebooks', code: 'A6' },
      { name: 'Bench paper', code: 'A7' },
      { name: 'Block pens', code: 'A8' },
      { name: 'Box files', code: 'A9' },
      { name: 'Bind paper Note books', code: 'A10' },
      { name: 'Counter Books', code: 'A11' },
      { name: 'Flat files', code: 'A9' },
      { name: 'Glue', code: 'A10' },
      { name: 'Heavy Duty', code: 'A11' },
      { name: 'Highlighters', code: 'A12' },
      { name: 'Pop up Index', code: 'A12' },
      { name: 'Pens Blue/ Black', code: 'A13' },
      { name: 'PENCILS', code: 'A14' },
      { name: 'Paper Clips', code: 'A15' },
      { name: 'Rubber Bonds', code: 'A16' },
      { name: 'Rulers', code: 'A17' },
      { name: 'Sticky Notes', code: 'A18' },
      { name: 'Stapler', code: 'A19' },
    ];
  }

  selectOption(): void {
    this.showDropdown = true;
  }

  onSubmit() {      
    this.Addentralinventorystationerypen(this.productForm.value);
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

  get f() {
    return this.productForm.controls;
  }

  public Addentralinventorystationerypen(productForm: any): void {
    this.subscription = this.inventoryService
      .addcentralinventorystationerypen(productForm)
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
