import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast/toast';
import { PaginatorModule } from 'primeng/paginator';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { SharedModule } from 'primeng/api';
import { CheckesRoutingModule } from '../checks/checks-routing.module';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ButtonModule,
    PaginatorModule,
    InputTextModule,
    ToastModule,
    DropdownModule,
    TableModule,
    CommonModule,
    DialogModule,
    SharedModule,
    CheckesRoutingModule


  ]
})
export class AssettransferModule { }
