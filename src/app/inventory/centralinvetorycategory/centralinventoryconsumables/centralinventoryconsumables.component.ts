import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { InventoryService } from 'src/app/service/inventory.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-centralinventoryconsumables',
  templateUrl: './centralinventoryconsumables.component.html',
  styleUrls: ['./centralinventoryconsumables.component.css']
})
export class CentralinventoryconsumablesComponent implements OnInit {
  showDropdown = false;
  productReceived: any;
 selectedProductReceived: any;
 productForm: FormGroup;
 private inventoryService: InventoryService;
 subscription?: Subscription

 constructor(private formBuilder: FormBuilder,) { }

 ngOnInit(): void {
   this.productForm = this.formBuilder.group({
     quantityReceived: ['', Validators.required],
     dateReceived: ['', Validators.required],
     fromWhomreceived: ['', Validators.required],
     receiptvoichernumber: ['', Validators.required,],
     productId: ['', Validators.required,],
    

 });
   this.productReceived = [
     { name: '51A. Catridge ', code: 'A4' },
     { name: '5270: Black Blue Pink Yellow Catridge', code: 'A5' },
     { name: '508A: Black Cyan Mangenta Yellow Catridge', code: 'A6' },
     { name: '130A: 350 , 351 ,352 ,353  Catridge', code: 'A7' },
     { name: '64A Catridge', code: 'A8' },
     { name: '05A Catridge', code: 'A9' },
     { name: '30A  Catridge', code: 'A10' },
     { name: 'Tk1170', code: 'A11' },
     { name: 'Tk3100', code: 'A12' },
     { name: '7035 Drum', code: 'A13' },
     { name: '7035 Tonner', code: 'A14' },
     { name: 'B8090 Toner and Drum', code: 'A15' },
     { name: '5335 Toner amd Drum', code: 'A16' },
     { name: 'Flash', code: 'A17' },
     { name: '3pin adaptors ', code: 'A18' },
     { name: 'Surgery protector', code: 'A19' }
    


     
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

 public Addentralinventoryconsumables(productForm: any): void {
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