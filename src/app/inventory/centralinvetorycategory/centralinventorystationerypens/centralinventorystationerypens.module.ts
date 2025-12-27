import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CentralinventorystationerypensComponent } from './centralinventorystationerypens.component';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToolbarModule } from 'primeng/toolbar';
import { DropdownModule } from 'primeng/dropdown';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CentralinventorystationerypensRoutingModule } from './centralinventorystationerypens-routing.module';

import { CtrlinvrunbalComponent } from './ctrlinvrunbal/ctrlinvrunbal.component';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [CentralinventorystationerypensComponent,

    CtrlinvrunbalComponent
  ],
  imports: [
    CommonModule,
    CentralinventorystationerypensRoutingModule,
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
export class CentralinventorystationerypensModule { }
