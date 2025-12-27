import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AssertRoutingModule } from './assert-routing.module';
import { AssertComponent } from './assert.component';
import { HttpClientModule } from '@angular/common/http';

import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ButtonModule } from 'primeng/button';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { SharedModule } from '../shared/shared.module';
import { DropdownModule } from 'primeng/dropdown';

import { ToastModule } from 'primeng/toast';
import { MessagesModule } from 'primeng/messages';
import { InspectionComponent } from './inspection/inspection.component';
import { ConfirmationService, MessageService } from 'primeng/api';

import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

import { PaginatorModule } from 'primeng/paginator';
import { AssettransferComponent } from './assettransfer/assettransfer.component';
import { AssertdepressionComponent } from './assertdepression/assertdepression.component';
import { ToolbarModule } from 'primeng/toolbar';

import { ExternaltransferComponent } from './externaltransfer/externaltransfer.component';
import { ConfirmComponent } from './confirm/confirm.component';
import { OfficebComponent } from './officeb/officeb.component';
import { MasterregisterComponent } from './masterregister/masterregister.component';
import { AsserthistoryComponent } from './asserthistory/asserthistory.component';
import { AssetsRegisterComponent } from './assets-register/assets-register.component';
import { FixedAssertsComponent } from './fixed-asserts/fixed-asserts.component';

@NgModule({
  declarations: [
    AssertComponent,
    AssettransferComponent,
    InspectionComponent,
    AssettransferComponent,
    AssertdepressionComponent,

    ExternaltransferComponent,
    ConfirmComponent,
    OfficebComponent,
    MasterregisterComponent,
    AsserthistoryComponent,

    AssetsRegisterComponent,
     FixedAssertsComponent,
  ],

  imports: [
    ButtonModule,
    PaginatorModule,
    InputTextModule,
    ToastModule,
    DropdownModule,
    TableModule,
    CommonModule,
    DialogModule,
    FormsModule,
    HttpClientModule,
    AssertRoutingModule,
    ReactiveFormsModule,
    SharedModule,
    ConfirmPopupModule,
    ConfirmDialogModule,
    ToolbarModule,
  ],

  providers: [MessageService, ConfirmationService],
})
export class AssertModule {}
