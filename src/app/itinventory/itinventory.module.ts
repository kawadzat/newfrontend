import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PaginatorModule } from 'primeng/paginator';
import { RippleModule } from 'primeng/ripple';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToolbarModule } from 'primeng/toolbar';
import { DialogModule } from 'primeng/dialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { CheckboxModule } from 'primeng/checkbox';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

import { ItinventoryRoutingModule } from './itinventory-routing.module';
import { SharedModule } from '../shared/shared.module';
import { LaptopComponent } from './laptop/laptop.component';
import { AntivirusComponent } from './antivirus/antivirus.component';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MaintenanceComponent } from './maintenance/maintenance.component';
import { PendingAcknowledgementComponent } from './pending-acknowledgement/pending-acknowledgement.component';
import { LaptopPendingAcknowledgementComponent } from './laptop-pending-acknowledgment/laptop-pending-acknowledgment.component';
import { SignaturePadModule } from 'angular2-signaturepad';
import { AddAntivirusModalComponent } from './add-antivirus-modal/add-antivirus-modal.component';
import { LicenseComponent } from './license/license.component';
import { SSLCertificateComponent } from './sslcertificate/sslcertificate.component';
import { LinesComponent } from './lines/lines.component';


@NgModule({
  declarations: [
    LaptopComponent,
    LicenseComponent,
    AntivirusComponent,
    MaintenanceComponent,
    PendingAcknowledgementComponent,
    LaptopPendingAcknowledgementComponent,
    AddAntivirusModalComponent,
    SSLCertificateComponent,
    LinesComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ItinventoryRoutingModule,
    SharedModule,
    NgxSpinnerModule,
    PaginatorModule,
    RippleModule,
    InputTextareaModule,
    ConfirmDialogModule,
    ToolbarModule,
    DialogModule,
    CheckboxModule,
    InputNumberModule,
    InputTextModule,
    DropdownModule,
    ButtonModule,
    TableModule,
    TagModule,
    ProgressSpinnerModule,
    SignaturePadModule
  ],
  providers: [
    ConfirmationService,MessageService
  ]
})
export class ItinventoryModule { }
