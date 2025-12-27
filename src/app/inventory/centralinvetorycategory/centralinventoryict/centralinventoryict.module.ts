import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CentralinventoryictRoutingModule } from './centralinventoryict-routing.module';
import { CentralinventoryictComponent } from './centralinventoryict.component';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToolbarModule } from 'primeng/toolbar';
import { DropdownModule } from 'primeng/dropdown';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { CentralinventoryictissueComponent } from './Centralinventoryictissue/centralinventoryictissue.component';
import { CentralinvemtoryictbalancesComponent } from '../centralinvemtoryictbalances/centralinvemtoryictbalances.component';
import { SharedModule } from 'src/app/shared/shared.module';


@NgModule({
  declarations: [
    CentralinventoryictComponent,
    // CentralinventoryictissueComponent,
    CentralinvemtoryictbalancesComponent
  ],
  imports: [
    CommonModule,
    CentralinventoryictRoutingModule,
    ConfirmDialogModule,
    ToolbarModule,
    DropdownModule,
    TableModule,
    DialogModule,
    ReactiveFormsModule,
    FormsModule,
    SharedModule
  ]
})
export class CentralinventoryictModule { }
