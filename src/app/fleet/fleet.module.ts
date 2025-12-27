import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FleetRoutingModule } from './fleet-routing.module';
import { FleetComponent } from './fleet/fleet.component';
import { TableModule } from 'primeng/table';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { DropdownModule } from 'primeng/dropdown';

import { DialogModule } from 'primeng/dialog';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AssertRoutingModule } from '../assert/assert-routing.module';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { SharedModule } from '../shared/shared.module';
// Old import statement (causing the error)
// import { Table } from 'primeng/table/table';

// Updated import statement
import { Table } from 'primeng/table';




@NgModule({
    declarations: [
        FleetComponent,
      
    ],
    imports: [
        CommonModule,
        FleetRoutingModule,
        SharedModule,
        TableModule
       
       
        
    ]
})
export class FleetModule { }







