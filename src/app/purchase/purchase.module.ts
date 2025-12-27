import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PurchaseRoutingModule } from './purchase-routing.module';
import { PurchaseComponent } from './purchase.component';
import { TabViewModule } from 'primeng/tabview';
import { CustomerService } from '../service/customer.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextareaModule } from 'primeng/inputtextarea';

import { CardModule } from 'primeng/card';
import { TimelineModule } from 'primeng/timeline';
import { DropdownModule } from 'primeng/dropdown';
import { DialogModule } from 'primeng/dialog';
import { CalendarModule } from 'primeng/calendar';
import { MessageService } from 'primeng/api';
import { SignaturePadModule } from 'angular2-signaturepad';
import { SharedModule } from '../shared/shared.module';
import { ToastModule } from 'primeng/toast';
import { PurchaseListComponent } from './purchase-list/purchase-list.component';


@NgModule({
  declarations: [PurchaseComponent, PurchaseListComponent],
  providers: [CustomerService, MessageService],
  imports: [
    CommonModule,
    SignaturePadModule,
    DialogModule,
    CalendarModule,
    TabViewModule,
    ToastModule,
    PurchaseRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    TableModule,
    ButtonModule,
    FormsModule,
    ReactiveFormsModule,
    ProgressBarModule,
    InputNumberModule,
    InputTextModule,
    InputTextareaModule,
    TimelineModule,
    CardModule,
    DropdownModule,
    SharedModule,
  ],
})
export class PurchaseModule {}
